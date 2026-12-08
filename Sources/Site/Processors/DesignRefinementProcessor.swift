import Foundation
import SiteKit

/// Three page-chrome refinements SiteKit's shell cannot express, applied to the
/// built HTML:
///
/// - **Where am I.** The main-nav link for the section a page belongs to gets
///   `aria-current="page"` (longest matching path prefix wins, so a Teams page
///   marks Teams, not Business Card), which `refine.css` underlines.
/// - **A footer you can scan.** SiteKit emits the footer as one flat list. It
///   is regrouped into Products / Resources / Company / Legal columns by link
///   target, with headings from `Strings/Localizable.json`. A link that matches
///   no group lands in Company, so a new footer entry is never dropped.
/// - **Long posts get a contents list.** A blog post with four or more `##`
///   sections gets an "On this page" list, inserted before its first H2.
///
/// Runs after `LocaleRegionProcessor` (reads the final `<html lang>`) and before
/// `AssetMinifier`.
struct DesignRefinementProcessor: OutputProcessor {
   private static let minimumSectionsForContents = 4

   private enum Group: String, CaseIterable {
      case products = "footerGroupProducts"
      case resources = "footerGroupResources"
      case company = "footerGroupCompany"
      case legal = "footerGroupLegal"
   }

   func process(outputDirectory: URL, projectDirectory: URL, themeConfig: ThemeConfig?) throws {
      guard let catalog = StringCatalog(projectDirectory: projectDirectory) else { return }
      let string = catalog.string as (String, String) -> String

      let root = outputDirectory.standardizedFileURL.path
      guard let enumerator = FileManager.default.enumerator(at: outputDirectory, includingPropertiesForKeys: nil) else { return }
      // Every page with the site nav, the 404s too (they are `404.html`, not `index.html`).
      for case let url as URL in enumerator where url.pathExtension == "html" {
         guard let original = try? String(contentsOf: url, encoding: .utf8),
               original.contains("sk-site-nav")
         else { continue }
         let lang = StringCatalog.language(of: original)
         var pagePath = String(url.deletingLastPathComponent().standardizedFileURL.path.dropFirst(root.count))
         if !pagePath.hasSuffix("/") { pagePath += "/" }
         if !pagePath.hasPrefix("/") { pagePath = "/" + pagePath }

         var html = Self.markCurrentNavLink(in: original, pagePath: pagePath)
         html = Self.groupFooter(in: html) { string($0.rawValue, lang) }
         if html.contains("<article class=\"blog-post-body\">") {
            html = Self.insertContents(in: html, title: string("blogOnThisPage", lang))
         }
         if html != original { try? html.write(to: url, atomically: true, encoding: .utf8) }
      }
   }

   // MARK: - Current nav link

   private static func markCurrentNavLink(in html: String, pagePath: String) -> String {
      guard let listStart = html.range(of: "<ul class=\"sk-nav-list\">"),
            let listEnd = html.range(of: "</ul>", range: listStart.upperBound ..< html.endIndex)
      else { return html }
      let list = String(html[listStart.upperBound ..< listEnd.lowerBound])
      let hrefs = matches(of: #"<a href="([^"]+)">"#, in: list).map { $0[1] }
      // The best match is the longest nav href that prefixes this page; the
      // locale home ("/de/") is not a section, so it never counts.
      let homes = Set(hrefs.filter { $0.split(separator: "/").count <= 1 && $0.count <= 4 })
      let candidates = hrefs.filter { href in !homes.contains(href) && href.hasPrefix("/") && pagePath.hasPrefix(href) }
      guard let best = candidates.max(by: { $0.count < $1.count }) else { return html }
      let marked = list.replacingOccurrences(of: "<a href=\"\(best)\">", with: "<a href=\"\(best)\" aria-current=\"page\">")
      return html.replacingCharacters(in: listStart.upperBound ..< listEnd.lowerBound, with: marked)
   }

   // MARK: - Footer groups

   private static func group(for href: String) -> Group {
      let path = href.replacingOccurrences(of: #"^/[a-z]{2}/"#, with: "/", options: .regularExpression)
      if href.hasPrefix("http") { return .legal } // the complaints book is the one external footer link
      switch path {
      case "/features/", "/online-nfc-reader/", "/tools/", "/business-card/", "/business-card/teams/", "/affiliate-links/", "/apps/":
         return .products
      case "/blog/", "/developers/", "/changelog/", "/reviews/":
         return .resources
      case "/privacy/", "/terms/", "/impressum/", "/business-card/security/":
         return .legal
      default:
         return .company
      }
   }

   private static func groupFooter(in html: String, title: (Group) -> String) -> String {
      guard let start = html.range(of: "<ul class=\"sk-footer-links\">"),
            let end = html.range(of: "</ul>", range: start.upperBound ..< html.endIndex)
      else { return html }
      let items = matches(of: #"<li>(<a href="([^"]+)"[^>]*>.*?</a>)</li>"#, in: String(html[start.upperBound ..< end.lowerBound]))
      guard !items.isEmpty else { return html }
      var columns: [Group: [String]] = [:]
      for item in items { columns[group(for: item[2]), default: []].append(item[1]) }
      let groups = Group.allCases.compactMap { group -> String? in
         guard let links = columns[group], !links.isEmpty else { return nil }
         let lis = links.map { "<li>\($0)</li>" }.joined()
         return "<div class=\"sk-footer-group\"><p class=\"sk-footer-group-title\">\(title(group))</p><ul class=\"sk-footer-links\">\(lis)</ul></div>"
      }.joined()
      return html.replacingCharacters(in: start.lowerBound ..< end.upperBound, with: "<div class=\"sk-footer-groups\">\(groups)</div>")
   }

   // MARK: - Contents list

   private static func insertContents(in html: String, title: String) -> String {
      guard let bodyStart = html.range(of: "<article class=\"blog-post-body\">"),
            let bodyEnd = html.range(of: "</article>", range: bodyStart.upperBound ..< html.endIndex)
      else { return html }
      let body = String(html[bodyStart.upperBound ..< bodyEnd.lowerBound])
      let headings = matches(of: #"<h2 id="([^"]+)"[^>]*>(.*?)</h2>"#, in: body)
      guard headings.count >= minimumSectionsForContents,
            let firstH2 = body.range(of: "<h2 ")
      else { return html }
      let items = headings.map { heading -> String in
         let text = heading[2].replacingOccurrences(of: #"<[^>]+>"#, with: "", options: .regularExpression)
         return "<li><a href=\"#\(heading[1])\">\(text)</a></li>"
      }.joined()
      // The `---` before every H2 renders as an <hr> right before it; the list goes above that rule.
      var insertAt = firstH2.lowerBound
      let before = body[..<insertAt]
      if let hr = before.range(of: "<hr", options: .backwards),
         before[hr.lowerBound...].trimmingCharacters(in: .whitespacesAndNewlines).hasSuffix(">"),
         !before[hr.lowerBound...].contains("<p") {
         insertAt = hr.lowerBound
      }
      let nav = "<nav class=\"post-contents\" aria-label=\"\(title)\"><p class=\"post-contents-title\">\(title)</p><ol>\(items)</ol></nav>\n"
      var newBody = body
      newBody.insert(contentsOf: nav, at: insertAt)
      return html.replacingCharacters(in: bodyStart.upperBound ..< bodyEnd.lowerBound, with: newBody)
   }

   // MARK: - Regex helper

   private static func matches(of pattern: String, in string: String) -> [[String]] {
      guard let regex = try? NSRegularExpression(pattern: pattern, options: [.dotMatchesLineSeparators]) else { return [] }
      return regex.matches(in: string, range: NSRange(string.startIndex..., in: string)).map { match in
         (0 ..< match.numberOfRanges).map { index in
            Range(match.range(at: index), in: string).map { String(string[$0]) } ?? ""
         }
      }
   }
}
