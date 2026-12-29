import Foundation
import SiteKit

/// A small pill at the top of every page's blue hero, just under the navigation bar, that points
/// at one page we want every visitor to see. Today that is the partner programme.
///
/// The promotion is data: `Promo.current` names the page it links to and the three catalog
/// strings it shows (a badge and one sentence, ending in the partner
/// button's own "Become a partner"). To promote something else, change `current` and the
/// strings; to stop, set it to `nil`. The look lives in one block, `.promo-pill` in
/// `Theme/css/refine.css`.
///
/// - The link is written in English (`/business-card/partners/`); `LocalizedLinksProcessor`,
///   which runs next, moves it into the page's language.
/// - The pill goes inside the first `<section class="page-hero">` of `<main>`, so a page with no
///   hero (the 404) gets none, and neither does the promoted page itself, in any language.
///
/// Runs after `LocaleRegionProcessor` (reads the final `<html lang>`) and before
/// `LocalizedLinksProcessor`.
struct PromoPillProcessor: OutputProcessor {
   struct Promo {
      /// The promoted page's English path.
      let path: String
      let badge: SiteStringKey
      let text: SiteStringKey
      let action: SiteStringKey
   }

   static let current: Promo? = Promo(
      path: "/business-card/partners/",
      badge: .promoPartnerBadge,
      text: .promoPartnerText,
      action: .partnerButtonLabel
   )

   func process(outputDirectory: URL, projectDirectory: URL, themeConfig: ThemeConfig?) throws {
      guard let promo = Self.current,
            let catalog = StringCatalog(projectDirectory: projectDirectory),
            let enumerator = FileManager.default.enumerator(at: outputDirectory, includingPropertiesForKeys: nil)
      else { return }
      let root = outputDirectory.standardizedFileURL.path
      for case let url as URL in enumerator where url.lastPathComponent == "index.html" {
         // The promoted page itself, under any language prefix.
         let pagePath = String(url.deletingLastPathComponent().standardizedFileURL.path.dropFirst(root.count)) + "/"
         let unprefixed = pagePath.replacingOccurrences(of: #"^/[a-z]{2}/"#, with: "/", options: .regularExpression)
         if unprefixed == promo.path { continue }
         // The Tag Log viewer's hero is the item on the tag, not a place for a promotion.
         if unprefixed.hasPrefix("/log/") { continue }
         // Someone with a Wi-Fi tag in hand wants the password, nothing else.
         if unprefixed == "/wifi/" { continue }

         guard let html = try? String(contentsOf: url, encoding: .utf8),
               let main = html.range(of: "<main"),
               let hero = html.range(of: "<section class=\"page-hero", range: main.upperBound ..< html.endIndex),
               let heroOpenEnd = html.range(of: ">", range: hero.upperBound ..< html.endIndex)
         else { continue }

         let lang = StringCatalog.language(of: html)
         func text(_ key: SiteStringKey) -> String { Self.escape(catalog.string(key, lang)) }
         let pill = "<p class=\"promo-pill\"><a href=\"\(promo.path)\">"
            + "<span class=\"promo-pill-badge\">\(text(promo.badge))</span>"
            + "<span class=\"promo-pill-text\">\(text(promo.text)) <strong>\(text(promo.action))</strong></span></a></p>"
         var output = html
         output.insert(contentsOf: pill, at: heroOpenEnd.upperBound)
         try? output.write(to: url, atomically: true, encoding: .utf8)
      }
   }

   private static func escape(_ string: String) -> String {
      string.replacingOccurrences(of: "&", with: "&amp;")
         .replacingOccurrences(of: "<", with: "&lt;")
         .replacingOccurrences(of: ">", with: "&gt;")
   }
}
