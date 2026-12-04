import Foundation

/// Builds outbound App Store and Google Play URLs with consistent campaign
/// attribution so reports in App Store Connect and Play Console can tell us
/// which page on the site converted - not just which locale.
///
/// Format:
///   - campaign id  = "{page}-{locale}"  (e.g. "web-home-en", "blog-namedrop-vs-nfc-business-cards-ja")
///   - App Store    = ?pt=106913804&ct={campaign}&mt=8
///   - Google Play  = ?referrer=utm_source=nfc.cool&utm_medium={channel}&utm_campaign={campaign}
///     where channel is `blog` when the page id starts with "blog-", else `web`.
///
/// Hyphens-only because SEO audits flag underscores even inside query strings.
enum StoreLink {
   enum App {
      /// NFC.cool Tools - full toolkit. iOS id 1249686798, Android `cool.nfc`.
      case tools
      /// NFC.cool Business Card - standalone app on both platforms.
      /// iOS id 6502926572, Android `cool.nfc.businesscard`.
      case businessCard
   }

   /// Provider Token for App Store campaign attribution (constant across the brand).
   private static let appleProviderToken = "106913804"

   /// The app's App Store id (the Smart App Banner's `app-id`).
   static func appStoreID(_ app: App) -> String {
      switch app {
      case .tools: return "1249686798"
      case .businessCard: return "6502926572"
      }
   }

   static func appStore(app: App, page: String, locale: String) -> String {
      let appID = self.appStoreID(app)
      let campaign = "\(page)-\(locale)"
      return "https://apps.apple.com/app/apple-store/id\(appID)?pt=\(appleProviderToken)&ct=\(campaign)&mt=8"
   }

   static func googlePlay(app: App, page: String, locale: String) -> String {
      let packageID: String
      switch app {
      case .tools: packageID = "cool.nfc"
      case .businessCard: packageID = "cool.nfc.businesscard"
      }
      let campaign = "\(page)-\(locale)"
      let channel = page.hasPrefix("blog-") ? "blog" : "web"
      // Encode the inner referrer payload exactly the way the existing site does:
      //   referrer=utm_source%3Dnfc.cool%26utm_medium%3D{channel}%26utm_campaign%3D{campaign}
      let referrer = "utm_source%3Dnfc.cool%26utm_medium%3D\(channel)%26utm_campaign%3D\(campaign)"
      return "https://play.google.com/store/apps/details?id=\(packageID)&referrer=\(referrer)"
   }
}
