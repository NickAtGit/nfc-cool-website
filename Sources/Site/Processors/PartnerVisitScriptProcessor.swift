import Foundation
import SiteKit

/// Loads `/partners/partner-visit.mjs` on every page with a "Start a team" button (`data-team-start`,
/// written by `TeamButton`): a partner's share link (`/business-card/teams/?p=<code>`) keeps the
/// code for 30 days, and the script sends those buttons through the partner's link on
/// business.nfc.cool. Pages without such a button never load it (`prices.mjs` imports it itself).
struct PartnerVisitScriptProcessor: OutputProcessor {
   private let tag = "<script type=\"module\" src=\"/partners/partner-visit.mjs\"></script>"

   func process(outputDirectory: URL, projectDirectory: URL, themeConfig: ThemeConfig?) throws {
      guard let enumerator = FileManager.default.enumerator(at: outputDirectory, includingPropertiesForKeys: nil) else { return }
      for case let url as URL in enumerator where url.pathExtension == "html" {
         guard var html = try? String(contentsOf: url, encoding: .utf8) else { continue }
         guard html.contains(" data-team-start"), !html.contains("/partners/partner-visit.mjs") else { continue }
         guard let bodyEnd = html.range(of: "</body>", options: .backwards) else { continue }
         html.insert(contentsOf: self.tag, at: bodyEnd.lowerBound)
         try? html.write(to: url, atomically: true, encoding: .utf8)
      }
   }
}
