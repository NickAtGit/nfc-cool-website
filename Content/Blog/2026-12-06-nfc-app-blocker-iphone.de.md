---
id: "nfc-app-blocker-2026-12"
title: "Ich habe meine Social-Media-Apps hinter einem NFC-Tag in der Garage weggesperrt"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "Der NFC-App-Blocker in NFC.cool Tools sperrt die Apps deiner Wahl hinter die Sperrseite von Apples Bildschirmzeit, und nur ein Scan deines NFC-Tags gibt sie wieder frei. Meiner liegt in der Garage. Hier erkläre ich, wie das funktioniert und wie du es auf deinem iPhone einrichtest."
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "Ein iPhone zeigt die Sperrseite einer gesperrten Social-Media-App, daneben ein NFC-Tag auf einem Regal in der Garage"
author: "Nicolo Stanciu"
metaTitle: "NFC-App-Blocker fürs iPhone: Apps mit jedem NFC-Tag sperren"
metaDescription: "Sperre Social-Media-Apps und andere Ablenkungen auf dem iPhone, bis du einen NFC-Tag scannst. Jeder Tag geht, die Einrichtung dauert eine Minute, und NFC.cool sieht deine Apps nie."
ogTitle: "Der einzige Schlüssel zu meinen Social-Media-Apps liegt in der Garage"
ogDescription: "Der NFC-App-Blocker sperrt die Apps, die dich ablenken, bis du einen NFC-Tag scannst. Leg den Tag dorthin, wo du erst hinlaufen musst."
---
Meine Social-Media-Apps sind gerade gesperrt. Wenn ich eine davon öffne, zeigt mein iPhone statt des Feeds eine Sperrseite, und weg bekommt sie nur ein NFC-Tag unten in der Garage.

Jedes Mal, wenn mein Daumen zu einem dieser Symbole wandert, habe ich also die Wahl: runter in die Garage gehen und den Tag scannen oder das Handy weglegen. Meistens lege ich das Handy weg. Und genau darum geht es.

Mir sind immer wieder App-Blocker begegnet, die genau dafür NFC nutzen, und die Idee hat mich nicht mehr losgelassen. Aus einem Tag für ein paar Cent etwas zu machen, das im echten Leben etwas bewirkt, ist das, was mir an NFC.cool am meisten Spaß macht. Also habe ich meine eigene Version gebaut. Sie heißt **NFC-App-Blocker** und steckt in der neuen Version von [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-de&mt=8) fürs iPhone.

---

## Warum ein Tag besser wirkt als ein Zeitlimit

Mit der Bildschirmzeit hat dein iPhone schon App-Limits. Ich habe sie eingerichtet, du wahrscheinlich auch. Das Problem: Die Möglichkeit, das Limit zu ignorieren, wird gleich mitgeliefert, direkt auf dem Bildschirm. Wenn ein einziger Fingertipp reicht, um am Limit vorbeizukommen, verliert es genau in dem Moment, in dem du es brauchst.

Ein Tag ändert, was dich das Entsperren kostet. Es ist kein Fingertipp mehr, sondern ein Fußweg. Und irgendwo auf diesem Weg merkst du meistens, dass du eigentlich gar nicht scrollen wolltest.

Es ist derselbe Trick wie bei der Schokolade, die ganz oben im Schrank liegt. Du kommst immer noch dran. Du musst sie nur wirklich wollen.

Manche App-Blocker verlangen, dass du dafür ihren eigenen NFC-Puck kaufst. Der NFC-App-Blocker braucht keine spezielle Hardware: Jeder NFC-Tag funktioniert, ob [Sticker, Schlüsselanhänger oder Karte](/de/blog/ultimate-nfc-tag-guide/#bauformen-und-lesereichweite). Die App erkennt den Tag an seiner [Chip-ID](/de/blog/ultimate-nfc-tag-guide/#die-uid), es muss also nichts darauf geschrieben werden. Falls du noch keine Tags hast: In meinem [Einsteiger-Ratgeber zu NFC-Tags](/de/blog/nfc-tags-beginners-guide/) steht, welche du kaufen solltest.

---

## In einer Minute eingerichtet

Öffne [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-de&mt=8), geh in den NFC-Tab, und unter NFC-Apps findest du den **NFC-App-Blocker**, direkt neben dem [NFC-Wecker](/de/blog/nfc-alarm-clock/).

1. **Zugriff auf Bildschirmzeit erlauben.** Der NFC-App-Blocker baut auf [Apples Bildschirmzeit-API](https://developer.apple.com/documentation/familycontrols) auf. Deshalb fragt iOS dich einmal, und du bestätigst.
2. **Profil anlegen.** Gib ihm einen Namen (meins heißt „Social Media“) und wähle in Apples eigener Auswahl, was es sperren soll: einzelne Apps, ganze Kategorien oder Websites.
3. **Tag koppeln.** Halte dein iPhone an den Tag und gib ihm einen Namen. Meiner heißt Garage. Ein Profil kann bis zu vier Tags haben, und jeder davon entsperrt es, außer du schaltest „Zum Entsperren jedes Tag nötig“ ein.
4. **Sperren.** Scanne den Tag, und die Apps sind gesperrt.

Ein optionales Extra gibt es noch: Die App kann einen Entsperr-Link auf den Tag schreiben. Ab dem iPhone XS [lesen iPhones Tags im Hintergrund](/de/blog/nfc-on-iphones-insider-look/). Steht der Link auf dem Tag, öffnet sich beim Dranhalten also sofort der Entsperrbildschirm, ohne dass du vorher die App aufmachen musst.

<figure class="phone-figure" data-layout="stage">
<figcaption>Ein Profil, ein Tag</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="Der NFC-App-Blocker in NFC.cool Tools mit dem Profil Social media, dem Tag Garage, Off, der Zeile Add profile und This week, in der du noch kein Mal widerstanden hast"><p><strong>Profil anlegen.</strong> Ein Profil für jede Gruppe von Apps, die du sperren willst.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Apples Bildschirmzeit-Auswahl für das Profil Social media, mit 4 ausgewählten Apps in der Kategorie Social"><p><strong>Apps auswählen.</strong> Apples Auswahl zeigt sie an, NFC.cool erfährt nie, welche du genommen hast.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="Die Schlüssel-Tags des neuen Profils mit dem Tag Garage, gekoppelt über seine Chip-ID, den Optionen unter Locks itself und eingeschaltetem Strict mode"><p><strong>Tag koppeln.</strong> Jeder NFC-Tag geht, erkannt wird er an seiner Chip-ID.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media ist gesperrt: Scanne deinen Tag Garage zum Entsperren, über den gesperrten Apps Threads, Instagram, Facebook und TikTok und der Taste Scan tag"><p><strong>Gesperrt.</strong> Ab jetzt gibt nur noch der Tag Garage die Apps wieder frei.</p></li>
</ol>
</figure>

---

## Was passiert, wenn du eine gesperrte App öffnest

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="Die Sperrseite über Instagram: Instagram ist gesperrt, gehört zu Social media und wird von deinem Tag Garage entsperrt, mit Scan tag und More options und dem Sperr-Timer in der Dynamic Island"><p><strong>Die Sperrseite.</strong> Sie nennt Profil und Tag, damit du weißt, wohin du gehen musst.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="Das Menü More options auf der Sperrseite: 5 minute break, Emergency unlock, Not now und Cancel"><p><strong>Weitere Optionen.</strong> Eine Pause oder die Notfall-Entsperrung, bei Profilen, die nicht strikt sind.</p></li>
</ol>
</figure>

Jetzt wird es ernst. Tippst du auf eine gesperrte App, zeigt iOS stattdessen die Sperrseite: den Namen der App, das Profil, zu dem sie gehört, und den Tag, der sie entsperrt. Darauf gibt es drei Tasten.

- **Tag scannen** bringt dich in NFC.cool, wo du sofort scannen kannst. Dann gehst du zum Tag.
- **Nicht jetzt** schließt die App.
- **Weitere Optionen** bietet eine kurze Pause oder die Notfall-Entsperrung an, sofern das Profil nicht strikt ist. Mehr dazu weiter unten.

Jedes Mal, wenn du eine gesperrte App öffnest und sie gesperrt lässt, zählt die App das als **Widerstanden**. Diese Zahl mag ich mehr, als ich gedacht hätte. Es ist die einzige Zahl auf meinem Handy, die steigt, wenn ich mein Handy *weniger* benutze.

---

## Sperren, ohne zu scannen

Den Tag zu scannen ist der naheliegende Weg, ein Profil zu sperren, aber du wirst nicht immer daran denken. Deshalb kann sich ein Profil auch selbst sperren:

- **Nach Zeitplan.** Wähle die Tage und ein Zeitfenster, zum Beispiel werktags von 9:00 bis 17:00 Uhr. Die Sperre endet, wenn das Zeitfenster endet.
- **Mit einem Fokus.** Füge in den iOS-Einstellungen NFC.cool als Fokusfilter hinzu und wähle das Profil. Es bleibt gesperrt, solange dieser Fokus aktiv ist.
- **Über Nacht, bis der NFC-Wecker gestoppt ist.** Das Profil sperrt sich abends zu einer Uhrzeit, die du festlegst, und entsperrt sich, wenn du morgens den letzten Tag deines NFC-Weckers scannst. Das Aufstehen wird zum Schlüssel.
- **Vom Rest deines iPhones aus.** Kontrollzentrum, Aktionstaste, ein Widget, Siri oder die Kurzbefehle-App können ein Profil sperren, und Siri sagt dir, ob es gesperrt ist und seit wann.

Eine Regel hält das alles zusammen: Eine Sperre vorzeitig beenden geht immer nur mit dem Tag. Ein Zeitplan endet mit seinem Zeitfenster und eine Fokus-Sperre, sobald der Fokus aus ist. Willst du aber vorher raus, führt der Weg zum Tag. Solange ein Profil gesperrt ist, zeigt eine Live-Aktivität auf dem Sperrbildschirm, wie lange es schon gesperrt ist.

---

## Der strikte Modus und die Auswege

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock mit dem halb abgetippten Satz I am unlocking Social media without my tag, über der Taste Unlock Social media"><p><strong>Notfall-Entsperrung.</strong> Tipp den Satz ab, um ohne den Tag hineinzukommen, höchstens alle 24 Stunden.</p></li>
</ol>
</figure>

Neue Profile starten im **strikten Modus**, weil das die Variante ist, die wirklich funktioniert. Solange ein striktes Profil gesperrt ist, gibt es keine Pausen und keine Notfall-Entsperrung, und auf dem Handy lässt sich keine App löschen, nicht einmal NFC.cool. Der Tag ist der einzige Schlüssel.

Ist dir ein nachsichtigeres Profil lieber, schalte den strikten Modus aus. Dann hast du zwei Auswege:

- **Pausen** von 5, 10 oder 15 Minuten, eine feste Anzahl täglich. Du startest sie auf der Sperrseite, und wenn die Pause vorbei ist, kommt die Sperre von selbst zurück.
- **Notfall-Entsperrung**, für den Fall, dass der Tag verloren ist oder etwas wirklich nicht warten kann. Du tippst einen Satz wie „Ich entsperre Social Media ohne mein Tag.“ Zeichen für Zeichen ab, und die nächste Notfall-Entsperrung gibt es erst 24 Stunden später.

Dahinter steckt derselbe Gedanke wie beim Not-Aus des NFC-Weckers: Der Ausweg soll ungefähr so viel Mühe kosten wie der Gang zum Tag.

Eine Sperre ganz ohne Ausweg wäre allerdings eine schlechte Idee. Deshalb sagt die App es klar und deutlich, und ich sage es hier auch: In den iOS-Einstellungen lässt sich der Bildschirmzeit-Zugriff von NFC.cool jederzeit ausschalten, und damit endet jede Sperre. Das ist Apples Regel, und ich halte sie für richtig. Der strikte Modus macht die Sperre stark genug, um gegen einen schwachen Moment zu gewinnen, aber nicht stärker als dein eigenes Handy.

---

## Was NFC.cool nie zu sehen bekommt

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="This week im NFC-App-Blocker: 2 Mal widerstanden, ein Diagramm, wie oft du widerstanden und entsperrt hast, und die Bildschirmzeit-Zahlen der gesperrten Apps"><p><strong>Diese Woche.</strong> Wie oft du widerstanden hast, neben den Bildschirmzeit-Zahlen, die iOS für sich behält.</p></li>
</ol>
</figure>

Eine App, die weiß, mit welchen Apps du zu kämpfen hast, weiß eine Menge über dich. Deshalb habe ich diese so gebaut, dass sie so wenig wie möglich weiß. Du wählst die Apps in Apples Auswahl aus, und ihre Namen zeigt iOS an. NFC.cool erfährt nie, welche Apps du ausgewählt hast.

Beim Wochenbericht ist es genauso. Unter **Diese Woche** siehst du, wie viel Zeit in die gesperrten Apps geflossen ist und wie oft du sie geöffnet hast. Diese Zahlen stellt iOS aber privat innerhalb der App dar, und bei NFC.cool kommen sie nie an. Daneben stehen die eigenen Zählungen des NFC-App-Blockers: Sperren, Entsperrungen mit dem Tag, Pausen, Notfall-Entsperrungen und wie oft du widerstanden hast.

---

## Wohin mit dem Tag?

Wie stark die Sperre ist, hängt eigentlich nur davon ab, wie weit dein Tag entfernt ist. Auf dem Schreibtisch direkt neben dir bremst er dich kaum. In der Garage zwingt er dich zu einer Entscheidung. Such dir eine Stelle, die ein bisschen umständlich zu erreichen ist, aber nicht so umständlich, dass du den Tag irgendwann abziehst und in der Hosentasche mit dir herumträgst.

Der NFC-App-Blocker steckt in [NFC.cool Tools im App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-de&mt=8). Meiner liegt in der Garage. Wo kommt deiner hin?
