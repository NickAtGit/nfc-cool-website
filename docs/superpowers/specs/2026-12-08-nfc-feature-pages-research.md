# Research for the NFC feature pages and /vs/nfc-tools/ (2026-12-08)

F = Free, P = Platinum. Paths: iOS app `~/Developer/nfcreader/nfcing/Workspace`, iOS package
`~/Developer/NFCService/Sources/NFCService`, Android app
`~/Developer/NFC-Android/app/src/main/java/com/nfccool`, Android package
`~/Developer/NFCService-Android/nfcservice/src/main/java/cool/nfc/service`. Main branches.

## NFC.cool Tools

### Reading
- Read NDEF, with an optional tag-details sheet. Both, F.
- Compatibility read (plain CoreNFC NDEF session). iOS, F.
- Memory dump: NTAG/Ultralight, MIFARE Classic, DESFire, ISO 15693, FeliCa. Both, F.
- Chip detection (NTAG2xx, NTAG I2C, Ultralight, MIFARE Plus, DESFire, ICODE, NTAG 5, FeliCa) and maker. Both.
- Batch read. Both, P.
- MIFARE Classic: Android reads with default keys and formats to NDEF; iPad/Mac with an external reader read-only; not on iPhone.
- Universal-link background reading (iOS). Scan Map (opt-in anonymous map, iOS 17+).

### Writing
- iOS 26 types. F: Web link, Text, Contact, Phone, Email, SMS, Location, Shortcut, Bluetooth. P: Google Review, FaceTime, Instagram, LinkedIn, Reddit, Snapchat, Spotify, Telegram, TikTok, Twitch, WhatsApp, X, YouTube, Cash App, PayPal, Venmo, Wi-Fi. (`ScanMessageType.availableTypesForNfc`, gating `MessageCreationListView.swift:138`)
- Android: Web link, Google Review (P), Text, vCard, Phone, Email, SMS, Location, Wi-Fi, Bluetooth, App Launch, Crypto (Bitcoin, Ethereum, Litecoin), social builder with 18 platforms. No FaceTime, Shortcut, Cash App, PayPal, Venmo.
- Multi-record writing with reorder and byte count. Both, F.
- Batch write, CSV batch write (write is P). Both.
- Google Maps share → Google Review link. Both.
- Smart Poster: not written on any platform.

### Tag management (both, P unless noted)
- Copy/clone, batch copy; format, format as NDEF, batch; lock, batch lock.
- History with favourites, titles, photos, edit, share, write again (F). Apple Intelligence name suggestions, Spotlight (iOS).

### Security
- Password protection NTAG21x (SHA-256/MD5 passphrase, optional attempt limit, saved passwords via iCloud Keychain). Both, P.
- NFC Safe (`urn:nfc:ext:crypto`, open format, cross-platform). Both, P.
- NXP originality: NTAG 424 DNA and ICODE.

### Automation
- On read: open link (F), Shortcut (F, iOS), play audio (P), speak aloud (P or one-time, iOS), webhook with UID/content/type/structured data and Basic auth (P or one-time). Android: link, audio, webhook.
- Shortcuts / App Intents: write, scan, scan-and-return, last tag, open tool, Amiibo, travel document, alarm, App Blocker; Siri App Shortcuts. iOS.
- x-callback-url read-uid (HTTPS callbacks). iOS.
- Widgets: home/lock-screen Scan NFC, Control Center control (iOS 18), App Blocker widget/control/Live Activity. Android: Read NFC launcher shortcut.
- NFC Alarm: stops only on scanning the tag. iOS 26+ (AlarmKit), Android. F.
- NFC App Blocker: Screen Time shield, unlocked by tag, schedules, breaks, emergency unlock, Live Activity, widget, Focus filter. iOS only, not Mac. P (unlocking stays free).

### Advanced
- Tap Counter: NTAG213/215/216 UID/counter mirror into URL, email, SMS, Shortcut; batch, disable. Both, P.
- NTAG 424 DNA: F deep read + originality; P SUN/SDM verify (AES, LRP), tamper, counter, write URL, SUN on/off, keys, access rights, PICC config, encrypted File 03 vault. Keys via iCloud Keychain / Google Block Store. Both.
- ICODE (3/SLIX 3, SLIX2, SLIX, SLIX-S, SLIX-L, SLI, DNA) and NTAG 5: F read/verify; P password, protection, privacy mode, destroy, counter, mirror, EAS/AFI/DSFID, AES auth, custom signature, NTAG 5 config/SRAM/I2C. Both.
- CSV chip provisioning for NTAG 424 and ICODE with run log. P.
- Raw command builder with saved scripts: iOS NFC-A transceive (P); Android several technologies and a catalogue.

### Special tags and formats
- OpenPrintTag: read, create, edit, write, .bin import/export. Both, F.
- Digital Product Passport: read F, write P. Both; Android templates.
- Passport/ID (eMRTD): F MRZ + chip photo and data; P genuineness (CSCA), wallet, PDF. Both.
- IC cards: transit/e-money balance and trips (Suica, PASMO, ICOCA, nanaco, WAON, Octopus, T-money, EZ-Link, Clipper, Opal, ORCA, Ventra, Compass, Hop, Leap, Myki, Navigo/Calypso, Lisboa Viva, Rejsekort, HSL, OV-chipkaart, IstanbulKart, Troika, Beijing, Shenzhen, Wuhan Tong and more), EMV card type, DESFire browser, security keys (FIDO, OATH, PIV). iOS; Android has IC card screens on main (home, detail, DESFire, report). Per-feature Android check to do.
- Amiibo: F identify and collect; P backup, restore to blank NTAG215 with user keys. Both.
- Sonicare brush head reset. Both, F.
- E-ink phone cases (DeerPhoneCase, KAZAVA, SpaceInk, AI Cast Assistant): F photo, P other designs. iOS.
- No emulation (HCE) anywhere.

### Sync and platforms
- iCloud sync (CloudKit) iPhone, iPad, Mac; keys via iCloud Keychain. Android local Room + Block Store for keys.
- External USB readers on iPad/Mac (CryptoTokenKit) and Android (CCID).
- Mac and visionOS builds of the iOS app. Windows app in the Microsoft Store (PC/SC reader): read, chip ID, memory, passport + PDF, Amiibo, write, CSV, OpenPrintTag, DPP, copy/format/erase/lock/password, NTAG 424 with Windows Hello, tap counter, NFC Safe.

### Not on main (never shown)
- "Require password to read" (toggle commented out), dynamic variables (only a `#warning`), Skylanders (`feature/skylanders`), Chameleon Ultra (`feature/chameleon-ultra`).

## NFC Tools (wakdev), as its own pages state, read 2026-12-08

Sources: https://apps.apple.com/us/app/nfc-tools/id1252962749, https://www.wakdev.com/en/apps/nfc-tools-ios.html,
https://www.wakdev.com/en/apps/nfc-tools-android.html, https://www.wakdev.com/en/apps/nfc-tools-pc-mac.html,
https://www.wakdev.com/en/apps/other-apps/nfc-tools-pro-edition.html, https://www.wakdev.com/en/apps/other-apps/nfc-tasks.html,
https://www.wakdev.com/en/. Google Play pages could not be read.

- iOS: free, IAP "Pro Edition" $3.99 (what it unlocks not stated). 4.6, 15K ratings, v3.6 (Nov 15). iOS 17+. "Data Not Collected".
- Read: UID, maker, type, norm, technology, sizes, writable, NDEF; dump and export memory (.txt, .bin, .hex, Flipper .nfc).
- Write: text, link, email, contact, phone, SMS, address/geo, Wi-Fi, Bluetooth, custom data, payment links, video links, HomeKit, app, social, file.
- Tag operations: copy/clone, erase, format, lock, password (hex), NFC counter, advanced commands, write dump, My NFC Tags groups, CSV import (v3.4), OpenPrintTag/OpenTag3D/OpenSpool (v3.3).
- iOS: no tasks/automation stated. MIFARE Classic via "compatibility" mode (App Store).
- Android: same plus 200+ tasks (run by the free NFC Tasks app). Pro (3.99 USD): profiles, import from tags, run tasks without a tag, NDEF emulation, conditional blocks. NFC Tasks: whitelist, user variables VAR1-VAR5.
- PC/Mac/Linux (free, PC/SC reader): read; write URL, text, contact, address, Wi-Fi, Bluetooth, email, phone, SMS.
- Chips listed: NTAG 203-216, 413/424 DNA, Ultralight/C/EV1, ICODE SLI to SLIX2 and DNA, DESFire EV1-3 (Android also LIGHT), ST25TV/TA, FeliCa; Android also MIFARE Classic, Topaz, EM4x3x, STLRI2K.
- Not stated on its pages: passport/eMRTD reading, transit/IC card balances, NTAG 424 SUN verification or configuration, ICODE configuration, originality checks, encrypted secrets, app blocker, alarm, Amiibo, Sonicare, e-ink cases, DPP, webhooks on read (iOS), Shortcuts actions, widgets, iCloud sync.

### IC cards on Android (checked 2026-12-09, NFC-Android origin/main, NFCService-Android pinned a224c90)
- Same reader set as iOS: FeliCa (Japan, Octopus), CEPAS (EZ-Link), T-money/Cashbee, China purse (Beijing, Shenzhen, Wuhan), DESFire transit (Clipper, ORCA, Opal, Myki and more), HSL, Calypso (Navigo, Lisboa Viva), Ultralight tickets, EMV (network, masked number, expiry), security keys, DESFire browser. Not on Android: Rejsekort. Free on both (no Platinum gating in the IC card screens).

### NFC Tools re-read 2026-12-09 (App Store, wakdev iOS, Android, Pro pages; Play unreadable)
- iOS 3.6 (Nov 15), 4.6 from 15K ratings, IAP Pro $3.99. Recent: 3.2 originality signature for ICODE SLIX2/3/DNA (3.0 also NTAG21x, Ultralight EV1, NTAG424, DESFire), 3.3 OpenPrintTag/OpenTag3D/OpenSpool, 3.4 CSV import, 3.5 tag actions (password, NFC counter, lock, format, erase, memory), 3.6 history.
- Both: dump/export memory, advanced commands, copy/clone, erase/format/lock/password, multiple records.
- Not stated on either: passports, transit, EMV, NTAG 424 SUN or keys, ICODE configuration, encrypted secrets, app blocker, alarm stopped by tag, Amiibo, Sonicare, e-ink, DPP, Shortcuts actions, iCloud. Android: CSV, OpenPrintTag, originality not stated; HTTP request only via tasks (NFC Tasks / Pro).
