---
id: "nfc-reading-ipad-mac-2026-06"
title: "So liest NFC.cool NFC-Tags auf iPad und Mac"
date: "2026-06-18"
tags: ["announcements", "nfc-tags"]
summary: "iPad und Mac haben keinen NFC-Chip, deshalb habe ich immer gesagt, dort lassen sich keine NFC-Tags lesen. Seit Version 6.15.0 geht es doch, mit einem externen USB-Lesegerät - hier erkläre ich, wie das funktioniert und wie es dazu kam."
image: "/assets/images/Blog/covers/nfc-reading-ipad-mac.webp"
imageAlt: "Ein iPad und ein MacBook mit gespeicherten NFC-Nachrichten, dazwischen ein USB-NFC-Lesegerät"
author: "Nicolo Stanciu"
metaTitle: "So liest NFC.cool NFC-Tags auf iPad und Mac"
metaDescription: "iPad und Mac haben keinen NFC-Chip, NFC-Tags lesen ging dort bisher nicht. Mit NFC.cool 6.15.0 klappt es über ein externes USB-Lesegerät trotzdem. So geht das."
ogTitle: "NFC-Tags lesen jetzt auch auf iPad und Mac"
ogDescription: "Kein NFC-Chip im iPad oder Mac? Mit einem externen USB-Lesegerät liest und beschreibt NFC.cool 6.15.0 Tags trotzdem - und ich sage dir auch, was noch nicht geht."
---
Letztes Jahr war ich in Bologna auf der [PragmaConf 2025](https://pragmaconference.com). Es war mein erstes Mal auf dieser Konferenz, und wie sich herausgestellt hat, auch mein letztes: Die Organisatoren können sie nicht weiterführen, ich war also gleich bei der letzten Ausgabe dabei. Ein bisschen traurig macht mich das immer noch.

Dort kam ich mit [Alexander Manzer](https://www.linkedin.com/in/alexander-manzer) ins Gespräch, der wie ich iOS- und NFC-Entwickler ist. Irgendwann landeten wir bei einem Problem, das ich schon lange unter „unmöglich“ abgehakt hatte: NFC-Tags auf einem iPad lesen. Ein iPad hat keinen NFC-Chip, also habe ich allen immer gesagt, das geht schlicht nicht. Alexander meinte: Doch, geht - mit dem richtigen externen Lesegerät. Und er bot an, mir ein Stück Code zum Einstieg zu schicken. Ein paar Tage später kam es tatsächlich. Dieser Schnipsel ist der Grund, warum NFC.cool heute NFC-Tags auf iPad und Mac lesen kann.

---

## Ich hatte gesagt, das geht nicht

Im Mai, [als NFC.cool auf den Mac kam](/de/blog/nfc-cool-comes-to-mac/), habe ich einen ganzen Abschnitt darüber geschrieben, was der Mac nicht kann, und NFC-Scannen stand ganz oben auf der Liste. Meine Begründung war simpel: Im Mac steckt kein NFC-Funkmodul, im iPad auch nicht, und an so einer Hardware-Grenze ändert kein Software-Update von mir etwas.

Das stimmt auch weiterhin, zumindest für den Chip, der im Gerät verbaut ist. Was ich übersehen hatte: Auf den eingebauten Chip bist du gar nicht angewiesen. Du kannst einfach einen anstecken.

---

## So funktioniert das Lesen ohne NFC-Chip

Der Trick ist ein externes USB-NFC-Lesegerät. Du steckst es an dein iPad oder deinen Mac, und NFC.cool redet direkt mit ihm. Treiber musst du keine installieren: Das Ganze läuft über die Smartcard-Unterstützung, die Apple ohnehin in iPadOS und macOS eingebaut hat. Sobald das Lesegerät im USB-C-Anschluss steckt, merkt die App das und schaltet von selbst um.

Ist ein externes Lesegerät angesteckt, hat es Vorrang. Auf iPad und Mac ist es ohnehin die einzige NFC-Hardware, da gibt es nichts zu entscheiden. Auf dem iPhone nimmt dir die App die Entscheidung ab: Steckst du ein Lesegerät an, benutzt NFC.cool es. Ziehst du es ab, greift das iPhone wieder auf sein eingebautes NFC zurück. Du musst keine Einstellung umlegen und keinen Modus wählen. Die App schaut, welche Hardware da ist, und richtet sich danach.

Entwickelt habe ich das Ganze mit dem HID OMNIKEY 5022 CL, und er ist auch das einzige Lesegerät, das ich wirklich getestet habe. Andere USB-Lesegeräte laufen aber ebenfalls. Ein paar davon stehen in der Liste weiter unten, gemeldet von Nutzern, die sie ausprobiert haben.

<figure class="phone-figure" data-layout="stage" data-device="ipad">
<figcaption>Ein iPad mit USB-Lesegerät</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-1-place-tag-600w.webp" alt="NFC.cool auf einem iPad mit angeschlossenem externem USB-NFC-Lesegerät: Place tag on reader"><p><strong>Lesegerät anschließen.</strong> NFC.cool erkennt es von selbst und wartet auf einen Tag.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-2-tag-read-600w.webp" alt="NFC.cool auf dem iPad nach dem Lesen: ein grünes Häkchen und Tag read"><p><strong>Tag auflegen.</strong> Das Lesegerät übernimmt den Funk, das iPad den Rest.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-3-record-600w.webp" alt="Der vollständige Eintrag auf dem iPad: eine Visitenkarte für Anna Miller, darunter die rohe vCard"><p><strong>Alles wie auf dem iPhone.</strong> Dieselben Einträge, dieselben Werkzeuge.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-4-sonicare-600w.webp" alt="Sonicare Reset auf dem iPad: ein Bürstenkopf zu 80 % verbraucht, mit Reset Timer"><p><strong>Sogar der schwierige Fall.</strong> Einen Sonicare-Kopf lesen und seinen passwortgeschützten Zähler zurückschreiben klappt auch.</p></li>
</ol>
</figure>

---

## Die Lesegeräte, die funktionieren

Das sind alle Lesegeräte, von denen ich bisher weiß, dass sie mit NFC.cool laufen:

- **HID OMNIKEY 5022 CL** - das Lesegerät, mit dem ich entwickelt und alles durchgetestet habe ([Amazon](https://amzn.to/3SNPi46))
- **HID OMNIKEY 5422** - von einem Nutzer als funktionierend gemeldet
- **ACS ACR1552U-M1** - von einem Nutzer als funktionierend gemeldet
- **ACS ACR1255U-J1** - von einem Nutzer als funktionierend gemeldet

Zum Preisvergleich für die anderen Lesegeräte gibt es hier eine [Amazon-Suche nach externen NFC-Lesegeräten](https://amzn.to/4xZVEwe).

Danke an alle, die mir geschrieben haben. Ich kann nicht jedes Lesegerät auf dem Markt kaufen, jedes Modell nach dem ersten steht also nur deshalb hier, weil jemand es gekauft, ausprobiert und sich die Zeit genommen hat, mir Bescheid zu sagen. Wenn du ein Lesegerät benutzt, das hier fehlt: [Schreib mir](/de/contact/), ob es funktioniert hat oder wo es gehakt hat, und ich nehme es in diesen Beitrag auf.

Das sind Amazon-Affiliate-Links: Kaufst du darüber, bekomme ich unter Umständen eine kleine Provision, für dich ändert sich am Preis nichts.

---

## Was du damit machen kannst

<figure class="phone-figure" data-layout="float" data-device="mac">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/mac-1-my-messages-1280w.webp" alt="Ein MacBook mit einem externen USB-NFC-Lesegerät daneben, auf dem Bildschirm My NFC Messages von NFC.cool"><p><strong>Auch auf dem Mac.</strong> Schließ das Lesegerät an deinen Mac an, und jeder gelesene Tag landet in My NFC Messages.</p></li>
</ol>
</figure>

Fast alles, was du auch auf dem iPhone machen würdest. Tags lesen und den kompletten Speicher auslesen, NDEF-Nachrichten schreiben, Batch-Jobs, die einen ganzen Stapel Tags nacheinander lesen oder beschreiben. Tags mit Passwort schützen geht. [OpenPrintTag](/de/blog/openprinttag-read-write-nfc-spools-phone/), das Format für Filamentspulen im 3D-Druck, geht in beide Richtungen. Und ja, auch der [Reset von Philips-Sonicare-Bürstenköpfen](/de/blog/reset-sonicare-brush-head-nfc/) läuft.

Der Sonicare-Reset war der schwierigste Brocken. Beim Zurücksetzen eines Bürstenkopfs liest man einen Zähler vom Tag und schreibt anschließend auf eine passwortgeschützte Seite zurück. Diesen Schreibvorgang lässt der Tag aber nur zu, wenn du für den Tag vom Moment davor noch als authentifiziert giltst. Mit einem externen Lesegerät heißt das: Die Verbindung zum Lesegerät muss über beide Schritte hinweg als eine einzige Sitzung offen bleiben, statt zwischendurch geschlossen zu werden. Als das stand, verhielten sich auf einmal alle Operationen, die darauf aufbauen, genau wie auf dem iPhone: geschützte Schreibvorgänge und eben der Bürstenkopf-Reset.

---

## Was noch nicht geht

Ein paar Sachen fehlen noch, und ich sage dir das lieber vorher, als dass du es selbst herausfindest.

- Der OMNIKEY 5022 CL ist das einzige Lesegerät, das ich selbst getestet habe. Die anderen aus der Liste oben stammen aus Nutzerberichten, und alles darüber hinaus ist ungetestetes Terrain.
- MIFARE-Classic-Tags sind über das Lesegerät nur lesbar. Auslesen klappt, Beschreiben nicht.

Für die meisten Anwendungsfälle spielt beides keine Rolle, aber es sind echte Einschränkungen, und ich selbst wüsste so etwas gern, bevor ich ein Lesegerät kaufe.

---

## Danke, Alexander

Eins will ich klarstellen: Ich habe mir das nicht selbst ausgedacht. Alexander hat mir den Faden in die Hand gedrückt, ich habe daran gezogen. Er hätte den Code nicht teilen müssen, und ich bin dankbar, dass er es getan hat. Ein Grund, warum ich danach so hartnäckig drangeblieben bin, ist ganz einfach: Ich wollte, dass NFC.cool die erste iPad-App ist, die tatsächlich einen NFC-Tag lesen kann. Ob sie am Ende wirklich die allererste ist oder nicht, der Weg dorthin war die Arbeit wert.

Ab NFC.cool 6.15.0 kannst du NFC-Tags auch auf iPad und Mac lesen. Wenn du ein iPad oder einen Mac hast, ein unterstütztes Lesegerät und einen Tag, den du bisher nie vom Schreibtisch aus scannen konntest: Es funktioniert einfach.

Du brauchst noch das Lesegerät? Den HID OMNIKEY 5022 CL gibt es bei [Amazon](https://amzn.to/3SNPi46) - der Link leitet dich in den Amazon-Shop deines Landes weiter. Das ist ein Affiliate-Link: Kaufst du darüber, bekomme ich unter Umständen eine kleine Provision, für dich ändert sich am Preis nichts, und es hilft mir, die Arbeit an NFC.cool zu finanzieren.

[NFC.cool Tools für iPhone, iPad und Mac laden](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-reading-ipad-mac-de&mt=8)

Und falls du auch auf dieser letzten PragmaConf in Bologna warst: Danke für die schöne Zeit. Ich wünschte, es gäbe eine nächste.
