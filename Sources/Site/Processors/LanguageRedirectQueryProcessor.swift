import Foundation
import SiteKit

/// SiteKit's language redirect (inlined in the <head> of every default-locale page) ends with
/// `location.replace('/' + preferred + location.pathname)`, which drops the query and the hash.
/// A partner's share link (`/business-card/teams/?p=<code>`, `partners/partner-visit.mjs`) opened
/// by a visitor whose browser speaks another language would land on `/<lang>/…` without its `p`
/// and credit no one, as would any campaign or tag query. This keeps both on every page.
/// (`/tap-counter/` drops the redirect altogether, see `MarketingPageRenderer`.)
/// `Scripts/prices/tests/built-pages.test.mjs` fails if SiteKit's snippet changes and this stops matching.
struct LanguageRedirectQueryProcessor: OutputProcessor {
   static let dropsQuery = "location.replace('/' + preferred + location.pathname);"
   static let keepsQuery = "location.replace('/' + preferred + location.pathname + location.search + location.hash);"

   func process(outputDirectory: URL, projectDirectory: URL, themeConfig: ThemeConfig?) throws {
      guard let enumerator = FileManager.default.enumerator(at: outputDirectory, includingPropertiesForKeys: nil) else { return }
      for case let url as URL in enumerator where url.pathExtension == "html" {
         guard let html = try? String(contentsOf: url, encoding: .utf8), html.contains(Self.dropsQuery) else { continue }
         try? html.replacingOccurrences(of: Self.dropsQuery, with: Self.keepsQuery)
            .write(to: url, atomically: true, encoding: .utf8)
      }
   }
}
