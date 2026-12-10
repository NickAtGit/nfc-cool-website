---
id: "nfc-app-blocker-2026-12"
title: "Sosyal medya uygulamalarımı kilitledim: anahtarı garajdaki bir NFC tag"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "NFC.cool Tools'taki NFC Uygulama Engelleyici, seçtiğin uygulamaları Apple'ın Ekran Süresi engelleme ekranının arkasına kilitliyor ve kilidi yalnızca NFC tag'ini okutmak açıyor. Benimki garajda duruyor. Nasıl çalıştığını ve iPhone'unda nasıl kuracağını anlatıyorum."
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "Kilitli bir sosyal medya uygulamasının engelleme ekranını gösteren iPhone ve garaj rafında duran NFC tag"
author: "Nicolo Stanciu"
metaTitle: "iPhone için NFC Uygulama Engelleyici: uygulamaları tag'le kilitle"
metaDescription: "iPhone'undaki sosyal medya ve dikkat dağıtan diğer uygulamaları NFC tag okutana kadar kilitle. Her tag işe yarar, kurulum bir dakika sürer, NFC.cool uygulamalarını hiç görmez."
ogTitle: "Sosyal medyamın tek anahtarı garajda duruyor"
ogDescription: "NFC Uygulama Engelleyici, dikkatini dağıtan uygulamaları NFC tag okutana kadar kilitliyor. Tag'i yürüyerek gitmen gereken bir yere koy."
---
Sosyal medya uygulamalarım şu an kilitli. Birini açtığımda iPhone'um akış yerine engelleme ekranı gösteriyor ve o ekranı kaldırabilen tek şey aşağıda, garajdaki NFC tag.

Yani başparmağım ne zaman o simgelerden birine kaysa önümde iki yol var: ya garaja inip tag'i okutacağım ya da telefonu bırakacağım. Çoğu zaman telefonu bırakıyorum. Bütün mesele de bu.

Tam bu iş için NFC kullanan uygulama engelleyicilere sürekli denk geliyordum ve fikir aklımdan çıkmadı. Birkaç kuruşluk bir tag'i gerçek hayatta işe yarayan bir şeye dönüştürmek, NFC.cool'u geliştirirken en sevdiğim şey. Ben de kendi yorumumu yaptım. Adı **NFC Uygulama Engelleyici** ve iPhone için [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-tr&mt=8) uygulamasının yeni sürümünde seni bekliyor.

---

## Neden süre sınırı yerine tag

iPhone'unda zaten Ekran Süresi sınırları var. Ben de kurdum, büyük ihtimalle sen de kurmuşsundur. Sorun şu ki sınır, kendisini görmezden gelmenin yolunu da yanında getiriyor, hem de tam ekranın ortasında. Sınırı aşmak tek dokunuşa bakıyorsa, sınır tam da ona en çok ihtiyaç duyduğun anda kaybediyor.

Tag, kilidi açmanın bedelini değiştiriyor. Artık iş bir dokunuşla bitmiyor, yürümen gerekiyor. O yürüyüşün bir yerinde de çoğu zaman aslında akışta gezinmeyi pek istemediğini fark ediyorsun.

Çikolatayı dolabın en üst rafına saklamakla aynı numara. Yine de ulaşabilirsin. Yalnız önce gerçekten canının çekmesi lazım.

Bazı uygulama engelleyiciler bunun için kendi NFC aparatlarını satın almanı istiyor. NFC Uygulama Engelleyici özel bir donanım istemiyor: [çıkartma, anahtarlık ya da kart](/tr/blog/ultimate-nfc-tag-guide/#form-faktörleri-ve-okuma-mesafesi), hangisi olursa olsun her NFC tag işini görüyor. Uygulama tag'i [çip kimliğinden](/tr/blog/ultimate-nfc-tag-guide/#uid) tanıyor, yani üstüne hiçbir şey yazılması gerekmiyor. Henüz tag'in yoksa [NFC tag'ler için başlangıç rehberimde](/tr/blog/nfc-tags-beginners-guide/) hangilerini alman gerektiğini anlatıyorum.

---

## Kurulum bir dakika sürüyor

[NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-tr&mt=8) uygulamasını aç ve NFC sekmesine geç. **NFC Uygulama Engelleyici** orada, NFC Uygulamaları altında, [NFC Alarmı'nın](/tr/blog/nfc-alarm-clock/) hemen yanında duruyor.

1. **Ekran Süresi erişimine izin ver.** NFC Uygulama Engelleyici [Apple'ın Ekran Süresi API'si](https://developer.apple.com/documentation/familycontrols) üzerine kurulu. Bu yüzden iOS sana bir kez soruyor, sen de onaylıyorsun.
2. **Profil oluştur.** Profile bir ad ver (benimki "Sosyal medya") ve neyi kilitleyeceğini Apple'ın kendi seçicisinde belirle: tek tek uygulamalar, bütün kategoriler ya da web siteleri.
3. **Tag eşle.** iPhone'unu tag'e yaklaştır ve tag'e bir ad ver. Benimkinin adı Garaj. Bir profile en fazla dört tag eşlenebiliyor. "Kilit açmak için her etiket gereksin" seçeneğini açmadıkça kilidi açmaya herhangi biri yetiyor.
4. **Kilitle.** Tag'i okut, uygulamalar kilitlensin.

İsteğe bağlı bir ek daha var: uygulama tag'e kilit açma bağlantısı yazabiliyor. iPhone XS ve sonraki modeller [tag'leri arka planda okuyor](/tr/blog/nfc-on-iphones-insider-look/). Bağlantı tag'deyse telefonu tag'e yaklaştırman yeterli; önce uygulamayı açmana gerek kalmadan kilit açma ekranı doğrudan karşına geliyor.

<figure class="phone-figure" data-layout="stage">
<figcaption>Tek profil, tek tag</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="NFC.cool Tools'ta NFC App Blocker: Social media profili, Garage tag'i ve Off, Add profile satırı ve henüz hiç direnme olmayan This week"><p><strong>Profil oluştur.</strong> Kilitlemek istediğin her uygulama grubuna ayrı bir profil.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Social media profili için Apple'ın Ekran Süresi seçicisi, Social kategorisinde 4 uygulama seçili"><p><strong>Uygulamaları seç.</strong> Onları Apple'ın seçicisi gösteriyor; hangilerini seçtiğini NFC.cool hiçbir zaman görmüyor.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="Yeni profilin anahtar tag'leri: çip kimliğiyle eşlenmiş Garage tag'i, Locks itself seçenekleri ve açık Strict mode"><p><strong>Tag'i eşle.</strong> Her NFC tag olur, çip kimliğinden tanınır.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media kilitli: kilidini açmak için Garage tag'ini okut; altında kilitlediği uygulamalar Threads, Instagram, Facebook ve TikTok ile Scan tag düğmesi"><p><strong>Kilitlendi.</strong> Bundan sonra uygulamaları yalnızca Garaj tag'i yeniden açıyor.</p></li>
</ol>
</figure>

---

## Kilitli bir uygulamayı açınca ne oluyor

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="Instagram'ın üstündeki engelleme ekranı: Instagram kilitli, Social media'nın parçası, kilidini Garage tag'in açar; Scan tag ve More options düğmeleri, Dynamic Island'da kilit sayacı"><p><strong>Engelleme ekranı.</strong> Profili ve tag'i adıyla söylüyor, böylece nereye yürüyeceğini biliyorsun.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="Engelleme ekranındaki More options menüsü: 5 minute break, Emergency unlock, Not now ve Cancel"><p><strong>Diğer seçenekler.</strong> Katı olmayan profillerde mola ya da acil kilit açma.</p></li>
</ol>
</figure>

İş burada ciddileşiyor. Kilitli bir uygulamaya dokunduğunda iOS onun yerine engelleme ekranını gösteriyor: uygulamanın adı, ait olduğu profil ve kilidi açan tag. Ekranda üç düğme var.

- **Etiketi tara** seni okutmaya hazır şekilde NFC.cool'a götürüyor. Sonrası tag'e kadar yürümek.
- **Şimdi değil** uygulamayı kapatıyor.
- **Diğer seçenekler**, profil katı değilse kısa bir mola ya da acil kilit açma sunuyor. Buna aşağıda değineceğim.

Kilitli bir uygulamayı açıp kilitli bıraktığın her seferi uygulama bir **direnme** olarak sayıyor. Bu sayıyı beklediğimden çok sevdim. Telefonumda, telefonu *daha az* kullandıkça artan tek rakam bu.

---

## Tag okutmadan kilitleme

Profili kilitlemenin en bariz yolu tag'i okutmak, ama bunu her zaman hatırlamayacaksın. O yüzden profil kendi kendine de kilitlenebiliyor:

- **Zamanlamaya göre.** Günleri ve saat aralığını seç, örneğin hafta içi 9.00 ile 17.00 arası. Aralık bitince kilit de kalkıyor.
- **Odak ile.** iOS Ayarlar'da NFC.cool'u Odak filtresi olarak ekle ve profili seç. O Odak açık olduğu sürece profil kilitli kalıyor.
- **Gece boyunca, NFC Alarmı durdurulana kadar.** Profil akşam belirlediğin saatte kilitleniyor, sabah NFC Alarmı'nın son tag'ini okuttuğunda da kilidi açılıyor. Yataktan kalkmak, kilidin anahtarı oluyor.
- **iPhone'un başka köşelerinden.** Denetim Merkezi, Eylem düğmesi, bir widget, Siri ya da Kestirmeler uygulaması profili kilitleyebiliyor. Siri ayrıca profilin kilitli olup olmadığını ve ne zamandır kilitli olduğunu da söylüyor.

Bütün bunları bir arada tutan tek bir kural var: kilidi erken bitirmek her zaman tag ister. Zamanlama, aralığı dolunca sona eriyor; Odak kilidi de Odak kapanınca. Ama daha önce çıkmak istiyorsan yürümen gerekiyor. Profil kilitliyken Kilitli Ekran'daki Canlı Etkinlik, ne zamandır kilitli olduğunu gösteriyor.

---

## Katı mod ve çıkış yolları

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock ekranı: yarısı yazılmış I am unlocking Social media without my tag cümlesi, altında Unlock Social media düğmesi"><p><strong>Acil kilit açma.</strong> Cümleyi yaz, tag olmadan gir; günde bir kez.</p></li>
</ol>
</figure>

Yeni profiller **Katı mod** açık olarak başlıyor, çünkü gerçekten işe yarayan sürüm bu. Katı bir profil kilitliyken ne mola var ne acil kilit açma; telefondan hiçbir uygulama da silinemiyor, NFC.cool bile. Tek anahtar tag.

Daha yumuşak bir profil istersen katı modu kapat. O zaman iki çıkış yolun oluyor:

- **Molalar:** 5, 10 ya da 15 dakikalık, günde belirli sayıda. Molayı engelleme ekranından başlatıyorsun, mola bitince kilit kendiliğinden geri geliyor.
- **Acil kilit açma:** tag kaybolduğunda ya da bir şey gerçekten bekleyemediğinde. "Sosyal medya profilinin kilidini etiketim olmadan açıyorum." gibi bir cümleyi harf harf yazıyorsun. Bir sonraki acil kilit açma ancak 24 saat sonra kullanılabiliyor.

NFC Alarmı'ndaki acil durdurmayla aynı mantık bu: çıkış yolu da aşağı yukarı o yürüyüş kadar emek istemeli.

Yine de hiç çıkışı olmayan bir kilit kötü bir fikir olurdu. Uygulama bunu açıkça söylüyor, ben de söyleyeyim: iOS Ayarlar'dan NFC.cool'un Ekran Süresi erişimi her zaman kapatılabilir ve bu, bütün kilitleri kaldırır. Bu Apple'ın kuralı ve bence doğru bir kural. Katı mod, kilidi tembel bir anı yenecek kadar güçlü yapıyor; kendi telefonundan daha güçlü değil.

---

## NFC.cool neleri hiç görmüyor

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="NFC App Blocker'da This week: 2 kez direndin, direnmeler ve kilit açmalar grafiği, kilitli uygulamaların Ekran Süresi rakamları"><p><strong>Bu hafta.</strong> Direnmeler, iOS'un kendine sakladığı Ekran Süresi rakamlarının hemen yanında.</p></li>
</ol>
</figure>

Hangi uygulamalara karşı koyamadığını bilen bir uygulama, senin hakkında çok şey bilir. O yüzden bu özelliği mümkün olduğunca az şey bilecek şekilde yaptım. Uygulamaları Apple'ın seçicisinde seçiyorsun, adlarını gösteren de iOS. NFC.cool hangi uygulamaları seçtiğini hiçbir zaman öğrenmiyor.

Haftalık rapor da aynı şekilde çalışıyor. **Bu hafta** bölümünde kilitli uygulamalarda ne kadar zaman geçirdiğini ve onları ne sıklıkla eline aldığını görüyorsun. Bu rakamları iOS, uygulamanın içinde ama gizli tutarak gösteriyor ve hiçbiri NFC.cool'a ulaşmıyor. Yanlarında da NFC Uygulama Engelleyici'nin kendi sayıları duruyor: kilitlemeler, tag'le açılan kilitler, molalar, acil kilit açmalar ve direnmeler.

---

## Tag'i nereye koymalı

Kilidin gücü aslında tag'e olan mesafeden ibaret. Tag hemen yanındaki masadaysa yoldaki bir kasisten farksız. Garajdaysa artık bir karar. Ulaşması biraz zahmetli bir yer seç, ama tag'i söküp cebinde taşımaya başlayacağın kadar da zahmetli olmasın.

NFC Uygulama Engelleyici, [App Store'daki NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-tr&mt=8) içinde. Benimki garajda. Seninki nerede duracak?
