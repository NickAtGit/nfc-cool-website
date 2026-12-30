import Foundation
import SiteKit

/// Typed keys for this site's own UI "chrome" strings - the labels, headings,
/// and aria-labels that live in renderers rather than in per-page YAML/Markdown.
///
/// Every case maps to a key in `Strings/Localizable.json`, which SiteKit's
/// `UIStrings` loads and merges per-locale into `context.uiStrings`. Centralising
/// them here (instead of a `switch locale { … default: <English> }` in each
/// renderer) means adding a language is a data edit, not a code edit, and a
/// missing translation is a single thing the `i18n-check` gate can see:
/// `SiteStringKey.allCases` is the contract the checker enumerates against the
/// catalog. The dynamic per-tag keys (`tagName_<slug>` / `tagDesc_<slug>` / `tagProduct_<slug>`) are
/// not enum cases - they vary with the tag vocabulary and are resolved by raw key.
enum SiteStringKey: String, CaseIterable {
   case blogBack, blogBackTo, blogRelated, blogNewerPost, blogOlderPost, blogPostNavigation, blogRssFeed
   case blogCtaBusinessCardTitle
   case blogSubtitleBlog, blogSubtitleChangelog
   case tagsIndexHeading, tagsIndexDescription, tagsBackAll
   case featuresHubTitle, featuresHubSubtitle, featuresLabel, featuresBackAll
   case pricingIncluded, pricingNotIncluded, pricingLimited, pricingNotApplicable, pricingComingSoon
   case navToggle, themeToggle, langFlag, langName
   case trustRatings, trustRatingsWorldwide
   case teamButtonKicker, teamButtonLabel
   case partnerButtonKicker, partnerButtonLabel, demoButtonKicker, demoButtonLabel
   case promoPartnerBadge, promoPartnerText
   case taggyLabel, taggyLine, taggyPick
   case errorPageTitle, errorPageMessage
}

/// `Strings/Localizable.json` for output processors, which run on the built HTML and have no
/// `context.uiStrings`. The language comes from the page's own `<html lang>`.
struct StringCatalog {
   private let entries: [String: [String: String]]

   init?(projectDirectory: URL) {
      let url = projectDirectory.appendingPathComponent("Strings/Localizable.json")
      guard let data = try? Data(contentsOf: url),
            let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
      else { return nil }
      entries = json.compactMapValues { ($0 as? [String: Any])?["localizations"] as? [String: String] }
   }

   /// The value for `lang`, else English, else the key itself.
   func string(_ key: String, _ lang: String) -> String {
      let values = entries[key] ?? [:]
      return values[lang] ?? values["en"] ?? key
   }

   func string(_ key: SiteStringKey, _ lang: String) -> String { string(key.rawValue, lang) }

   /// The two-letter language of a built page, from `<html lang="pt-PT">` and the like.
   static func language(of html: String) -> String {
      guard let range = html.range(of: #"<html[^>]*\slang="([a-zA-Z]+)"#, options: .regularExpression) else { return "en" }
      let tag = String(html[range])
      guard let quote = tag.range(of: "lang=\"") else { return "en" }
      return String(tag[quote.upperBound...]).lowercased()
   }
}

extension BuildContext {
   /// Localised chrome string for the current build locale.
   ///
   /// Falls back to the raw key name if the catalog is missing the key - in
   /// practice that never reaches output because `i18n-check` fails the build
   /// first, but it keeps local authoring non-crashing.
   func s(_ key: SiteStringKey) -> String {
      self.uiStrings.string(forRawKey: key.rawValue) ?? key.rawValue
   }

   /// Localised chrome string with `%@` / `%d` format arguments
   /// (e.g. `blogBackTo` = `"← Back to %@"`).
   func s(_ key: SiteStringKey, _ args: CVarArg...) -> String {
      let format = self.uiStrings.string(forRawKey: key.rawValue) ?? key.rawValue
      return String(format: format, arguments: args)
   }
}
