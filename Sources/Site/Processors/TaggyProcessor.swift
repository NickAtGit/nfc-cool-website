import Foundation
import SiteKit

/// Puts Taggy, the floating card that shows NFC.cool's social media accounts, on every page:
/// an empty, hidden `<div id="taggy">` with his lines in the page's language, and the module that
/// builds him once the page is idle (`Content/StaticFiles/taggy/`).
///
/// The accounts are not listed here: the module reads them from the page's own footer
/// (`footer.social` in `SiteConfig.yaml`), so a page without that footer gets no Taggy. Pages a tag
/// or another app opens (`<head data-standalone>`) and redirect pages have none and are left alone.
///
/// Runs after `LocaleRegionProcessor` (reads the final `<html lang>`).
struct TaggyProcessor: OutputProcessor {
   func process(outputDirectory: URL, projectDirectory: URL, themeConfig: ThemeConfig?) throws {
      guard let catalog = StringCatalog(projectDirectory: projectDirectory),
            let enumerator = FileManager.default.enumerator(at: outputDirectory, includingPropertiesForKeys: nil)
      else { return }
      for case let url as URL in enumerator where url.pathExtension == "html" {
         guard var html = try? String(contentsOf: url, encoding: .utf8),
               !html.contains("<head data-standalone"), !html.contains("id=\"taggy\""),
               html.contains("class=\"sk-social-links\""),
               let bodyEnd = html.range(of: "</body>", options: .backwards)
         else { continue }
         let lang = StringCatalog.language(of: html)
         func text(_ key: SiteStringKey) -> String {
            catalog.string(key, lang).replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "\"", with: "&quot;")
         }
         let tag = "<div id=\"taggy\" hidden data-label=\"\(text(.taggyLabel))\" data-line=\"\(text(.taggyLine))\" data-pick=\"\(text(.taggyPick))\"></div>"
            + "<script type=\"module\" src=\"/taggy/taggy.mjs\"></script>"
         html.insert(contentsOf: tag, at: bodyEnd.lowerBound)
         try? html.write(to: url, atomically: true, encoding: .utf8)
      }
   }
}
