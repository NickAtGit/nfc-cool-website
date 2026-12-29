import Foundation
import SiteKit

/// Loads `/partners/partner-visit.mjs` on every page: a partner's share link
/// (`/business-card/teams/?p=<code>`) keeps its code only in the address, so whichever page the
/// visitor goes on to (Teams, Pricing, Features, another language) must pass `p` on to its links
/// and to the "Start a team" and "Log in" links on business.nfc.cool. A module script is deferred,
/// and without a `p` in the address it changes nothing. Standalone pages (`<head data-standalone>`)
/// are left alone, and so is the Wi-Fi page: its `p` is a Wi-Fi password, which must never go on to
/// other pages or to business.nfc.cool.
struct PartnerVisitScriptProcessor: OutputProcessor {
   private let tag = "<script type=\"module\" src=\"/partners/partner-visit.mjs\"></script>"

   func process(outputDirectory: URL, projectDirectory: URL, themeConfig: ThemeConfig?) throws {
      guard let enumerator = FileManager.default.enumerator(at: outputDirectory, includingPropertiesForKeys: nil) else { return }
      for case let url as URL in enumerator where url.pathExtension == "html" {
         guard url.deletingLastPathComponent().lastPathComponent != "wifi" else { continue }
         guard var html = try? String(contentsOf: url, encoding: .utf8) else { continue }
         guard !html.contains("<head data-standalone"), !html.contains("/partners/partner-visit.mjs") else { continue }
         guard let bodyEnd = html.range(of: "</body>", options: .backwards) else { continue }
         html.insert(contentsOf: self.tag, at: bodyEnd.lowerBound)
         try? html.write(to: url, atomically: true, encoding: .utf8)
      }
   }
}
