import Foundation
import SiteKit
import Yams

/// Loads every feature YAML for the build's current locale, in the canonical
/// `FeaturePageRenderer.slugs` order. Slugs with no localized YAML are skipped,
/// so a locale that lacks a feature simply omits its card. Shared by the
/// landing page and the features index.
func loadFeatures(context: BuildContext) throws -> [(slug: String, data: FeatureData)] {
   let locale = context.uiStrings.locale
   let defaultLang = context.config.effectiveDefaultLanguage
   let suffix = locale == defaultLang ? "" : ".\(locale)"
   var result: [(slug: String, data: FeatureData)] = []
   for slug in FeaturePageRenderer.slugs {
      let yamlPath = context.projectDirectory
         .appendingPathComponent(context.config.contentDirectory)
         .appendingPathComponent("Data")
         .appendingPathComponent("Features")
         .appendingPathComponent("\(slug)\(suffix).yaml")
      guard FileManager.default.fileExists(atPath: yamlPath.path) else { continue }
      let yamlData = try Data(contentsOf: yamlPath)
      let feature = try YAMLDecoder().decode(FeatureData.self, from: yamlData)
      result.append((slug: slug, data: feature))
   }
   return result
}

/// Renders the numbered `.landing-feature-card` grid items shared by the
/// landing page and the features index. Returns the joined `<a>` markup only -
/// the caller wraps it in `<div class="landing-features">`. Every card links
/// into its `/features/{slug}/` detail page.
/// The live 3D scene behind each feature card (an NFCcoolScenes scene, exported by
/// `Scripts/scenes/build.sh`) and the frame its still shows. The card rests on that still and
/// plays the scene while it is hovered (`data-scene-play="hover"`, `Scripts/scenes/live-scenes.mjs`).
/// The still is `Content/Assets/images/Features/Scenes/<scene>-v1.webp`, rendered by
/// `Scripts/scenes/render-poster.mjs`; until it exists the card keeps its YAML image.
let featureCardScenes: [String: (scene: String, frame: Int)] = [
   "nfc-reader-writer": ("nfc", 102),
   "passport-reader": ("passport", 188),
   "nfc-alarm": ("alarm", 146),
   "ic-card-reader": ("iccard", 160),
   "ntag-424-dna": ("ntag424", 128),
   "nfc-app-blocker": ("appblocker", 120),
   "amiibo": ("amiibo", 179),
   "qr-scanner": ("qrstudio", 108),
   "barcode-scanner": ("barcode", 102),
   "document-scanner": ("document", 99),
   "3d-object-scanner": ("object3d", 137),
   "room-scanner": ("room", 126),
   "webhooks": ("webhook", 158),
]

/// Feature-page sections whose picture is replaced by a live scene, keyed by the section's
/// `imagePath` (the same in every language) and played while the section is hovered.
/// Any other blog cover (`/assets/images/Blog/...`) is left out of feature pages.
let subsectionScenes: [String: (scene: String, frame: Int)] = [
   "/assets/images/Blog/nfc-safe-encrypted-secrets.webp": ("safevault", 76),
   "/assets/images/Blog/count-nfc-tag-scans.webp": ("tapcounter", 209),
   "/assets/images/Blog/openprinttag-read-write-nfc-spools-phone.webp": ("openprinttag", 200),
   "/assets/images/Blog/reset-sonicare-brush-head-nfc.webp": ("sonicare", 90),
   "/assets/images/Features/nfc-reader-writer-csv-batch-write.webp": ("csvbatch", 135),
   "/assets/images/Blog/nfc-cool-comes-to-mac.webp": ("icloudsync", 140),
   "/assets/images/Features/nfc-reader-writer-shortcuts-app-intents.webp": ("siri", 198),
   "/assets/images/Blog/mac-3d-detail.webp": ("room", 126),
]

/// Scenes whose subject runs to the edge of the square frame get a little room: the live
/// player's `data-frame-fill` (below 1 shows more around the subject). Used by card and hero alike,
/// so the still and the live scene frame the same way.
let sceneFrameFill: [String: Double] = [
   "ntag424": 0.86,
]

func sceneFrameFillAttribute(_ scene: String) -> String {
   sceneFrameFill[scene].map { " data-frame-fill=\"\($0)\"" } ?? ""
}

func renderFeatureCards(_ features: [(slug: String, data: FeatureData)], basePath: String, projectDirectory: URL? = nil) -> String {
   features.enumerated().map { index, entry in
      let card = entry.data.card
      let num = String(format: "%02d", index + 1)
      let href = "\(basePath)features/\(entry.slug)/"
      let platformsHTML: String = {
         guard let platforms = card.platforms else { return "" }
         return PlatformBadge.render(platforms: platforms, wrapperClass: "landing-feature-platforms")
      }()
      var image = card.imagePath
      var sceneAttributes = ""
      if let scene = featureCardScenes[entry.slug] {
         let still = "/assets/images/Features/Scenes/\(scene.scene)-v1.webp"
         let stillFile = projectDirectory?.appendingPathComponent("Content\(still.replacingOccurrences(of: "/assets/", with: "/Assets/"))")
         if let stillFile, FileManager.default.fileExists(atPath: stillFile.path) { image = still }
         sceneAttributes = " data-scene=\"\(scene.scene)\" data-poster-frame=\"\(scene.frame)\"\(sceneFrameFillAttribute(scene.scene)) data-scene-play=\"hover\""
      }
      return """
      <a class="landing-feature-card is-linked" href="\(href)">
         <span class="landing-feature-num" aria-hidden="true">\(num)</span>
         <img src="\(image)" alt="\((card.imageAlt ?? card.title).htmlEscaped)" loading="lazy" class="landing-feature-image\(index == 0 ? " is-lead" : "")"\(sceneAttributes)/>
         <div class="landing-feature-card-text">
            <h3 class="landing-feature-title">\(card.title.htmlEscaped)</h3>
            \(platformsHTML)
            <p class="landing-feature-desc">\(card.description.htmlEscaped)</p>
         </div>
      </a>
      """
   }.joined()
}
