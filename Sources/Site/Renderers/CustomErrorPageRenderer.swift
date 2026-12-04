import Foundation
import SiteKit

/// Brand-styled 404 page. Replaces SiteKit's default ErrorPageRenderer.
///
/// Emits `404.html` at the locale root (`/404.html`, `/de/404.html`, `/ko/404.html`).
/// Cloudflare Pages and GitHub Pages both pick these up as the catch-all
/// 404 response for the matching locale subtree.
///
/// The title and message are catalog strings (`errorPageTitle`,
/// `errorPageMessage`), so `i18n-check` demands them for every locale; they
/// used to be an inline `switch` with only `de` and `ja`, and every other
/// locale silently got English. The four link labels are the locale's own nav
/// titles for the same URLs, so the 404 always names a page the way the header
/// does, with no second copy to drift.
struct CustomErrorPageRenderer: Renderer {
   func render(context: BuildContext) throws -> [OutputFile] {
      let helper = OutputFileRenderer(context: context)
      let locale = context.uiStrings.locale
      let defaultLang = context.config.effectiveDefaultLanguage

      let basePath = context.router.homePath()
      let nav = context.config.localization?.localeOverrides?[locale]?.navigation ?? context.config.navigation
      func label(_ url: String, _ fallback: String) -> String {
         nav?.items.first { $0.url == url }?.title ?? fallback
      }
      let strings = (
         title: context.s(.errorPageTitle),
         message: context.s(.errorPageMessage),
         linkHome: label("/", "Home"),
         linkFeatures: label("/features/", context.s(.featuresLabel)),
         linkBlog: label("/blog/", "Blog"),
         linkSupport: label("/contact/", "Support")
      )

      let head = helper.buildHead(
         title: "\(strings.title) - \(context.config.name)",
         description: strings.message,
         noindex: true
      )

      let mainContent = """
      <main class="sk-main sk-page-error">
         <section class="error-hero">
            <div class="landing-container">
               <p class="error-eyebrow" aria-hidden="true">404</p>
               <h1 class="error-title">\(strings.title.htmlEscaped)</h1>
               <p class="error-message">\(strings.message.htmlEscaped)</p>
               <div class="error-actions">
                  <a class="error-action-card" href="\(basePath)">
                     <span class="error-action-label">\(strings.linkHome.htmlEscaped)</span>
                     <span class="error-action-arrow" aria-hidden="true">→</span>
                  </a>
                  <a class="error-action-card" href="\(basePath)features/">
                     <span class="error-action-label">\(strings.linkFeatures.htmlEscaped)</span>
                     <span class="error-action-arrow" aria-hidden="true">→</span>
                  </a>
                  <a class="error-action-card" href="\(basePath)blog/">
                     <span class="error-action-label">\(strings.linkBlog.htmlEscaped)</span>
                     <span class="error-action-arrow" aria-hidden="true">→</span>
                  </a>
                  <a class="error-action-card" href="\(basePath)contact/">
                     <span class="error-action-label">\(strings.linkSupport.htmlEscaped)</span>
                     <span class="error-action-arrow" aria-hidden="true">→</span>
                  </a>
               </div>
            </div>
         </section>
      </main>
      """

      let html = helper.renderPageShell(
         head: head,
         bodyClass: "sk-page-error error",
         content: mainContent
      )

      let outputPath: URL
      if locale == defaultLang {
         outputPath = context.outputDirectory.appendingPathComponent("404.html")
      } else {
         outputPath = context.outputDirectory.appendingPathComponent(locale).appendingPathComponent("404.html")
      }
      return [OutputFile(outputPath: outputPath, content: html)]
   }
}
