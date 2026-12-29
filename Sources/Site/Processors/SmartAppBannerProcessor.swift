import Foundation
import SiteKit

/// Inject Apple Smart App Banner meta into every emitted HTML page. iOS Safari
/// (and some third-party iOS browsers) read this tag and render a thin banner
/// at the top of the page prompting installation of the matching app. Tapping
/// the banner opens the app if installed, or the App Store page otherwise.
///
/// Per-page targeting:
/// - `/business-card/` (any locale) advertises the standalone Business Card
///   iOS app (App Store id `6502926572`).
/// - Blog posts carry their own tag, written by `BlogPostRenderer` from the
///   post's CTA apps (`business-cards` tag or `ctaApps` frontmatter), and are
///   skipped here because they already have one.
/// - `/business-card/teams/` (any locale) gets no banner: its goal is a team
///   trial on the web, and an App Store banner would pull iPhone visitors away.
/// - `/wifi/` (any locale) names the Tools app's App Clip too, which joins the
///   network in the page's address without an install.
/// - Every other page advertises the cross-platform NFC.cool Tools iOS app
///   (App Store id `1249686798`).
///
/// We do not emit a `google-play-app` tag - it is honored by very few Android
/// browsers and the in-body app badges already cover Android promotion.
struct SmartAppBannerProcessor: OutputProcessor {
   private let toolsAppID = "1249686798"
   private let businessCardAppID = "6502926572"
   private let wifiClipBundleID = "de.nicolo-stanciu.nfcing.Clip"

   func process(outputDirectory: URL, projectDirectory: URL, themeConfig: ThemeConfig?) throws {
      let fileManager = FileManager.default
      guard let enumerator = fileManager.enumerator(at: outputDirectory, includingPropertiesForKeys: nil) else { return }

      for case let url as URL in enumerator where url.pathExtension == "html" {
         let relativePath = url.path.replacingOccurrences(of: outputDirectory.path, with: "")
         if self.isTeamsPage(relativePath: relativePath) { continue }
         let appID = self.isBusinessCardPage(relativePath: relativePath) ? self.businessCardAppID : self.toolsAppID
         let clip = relativePath.hasSuffix("/wifi/index.html") ? ", app-clip-bundle-id=\(self.wifiClipBundleID)" : ""
         let tag = "<meta name=\"apple-itunes-app\" content=\"app-id=\(appID)\(clip)\"/>"

         guard var html = try? String(contentsOf: url, encoding: .utf8) else { continue }
         guard !html.contains("apple-itunes-app") else { continue }
         guard let headRange = html.range(of: "<head>") else { continue }
         html.insert(contentsOf: tag, at: headRange.upperBound)
         try? html.write(to: url, atomically: true, encoding: .utf8)
      }
   }

   /// Matches `/business-card/index.html`, `/de/business-card/index.html`,
   /// `/ja/business-card/index.html`. Anything containing `business-card/` in
   /// the trailing path segment, regardless of locale prefix. The Web Summit
   /// campaign page sells the Business Card app too.
   /// Matches `/business-card/teams/index.html` in every locale.
   private func isTeamsPage(relativePath: String) -> Bool {
      return relativePath.hasSuffix("/business-card/teams/index.html")
   }

   private func isBusinessCardPage(relativePath: String) -> Bool {
      return relativePath.contains("/business-card/") || relativePath.contains("/websummit26/")
   }
}
