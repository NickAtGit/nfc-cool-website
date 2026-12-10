---
id: "nfc-app-blocker-2026-12"
title: "Le mie app social si sbloccano solo con un tag NFC in garage"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "Il Blocco app NFC di NFC.cool Tools mette le app che scegli dietro la schermata di blocco di Tempo di utilizzo di Apple, e a sbloccarle è solo la scansione del tuo tag NFC. Il mio sta in garage. Ecco come funziona e come configurarlo sull'iPhone."
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "Un iPhone che mostra la schermata di blocco di un'app social bloccata, accanto a un tag NFC su uno scaffale del garage"
author: "Nicolo Stanciu"
metaTitle: "Blocco app NFC per iPhone: blocca le app con un tag NFC"
metaDescription: "Blocca i social e le altre app che ti distraggono sull'iPhone finché non scansioni un tag NFC. Va bene qualsiasi tag, si configura in un minuto e NFC.cool non vede mai le tue app."
ogTitle: "L'unica chiave dei miei social sta in garage"
ogDescription: "Il Blocco app NFC blocca le app che ti distraggono finché non scansioni un tag NFC. Metti il tag in un posto che ti costringa ad alzarti."
---
In questo momento le mie app social sono bloccate. Se ne apro una, l'iPhone non mi mostra il feed ma una schermata di blocco, e l'unica cosa che la toglie di mezzo è un tag NFC giù in garage.

Così, ogni volta che il pollice scivola verso una di quelle icone, mi tocca scegliere: scendere in garage a scansionare il tag o mettere via il telefono. Il più delle volte metto via il telefono. Ed è proprio questo il punto.

Continuavo a imbattermi in app che usano l'NFC esattamente per questo, e l'idea mi è rimasta in testa. Trasformare un tag da pochi centesimi in qualcosa di utile nella vita di tutti i giorni è la cosa che mi diverte di più del lavorare a NFC.cool, così ne ho creato la mia versione. Si chiama **Blocco app NFC** ed è nella nuova versione di [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-it&mt=8) per iPhone.

---

## Perché un tag funziona meglio di un limite di tempo

L'iPhone ha già i limiti di Tempo di utilizzo. Li ho impostati anch'io, e probabilmente anche tu. Il guaio è che insieme al limite arriva anche il modo per ignorarlo, lì sullo schermo. Se per superarlo basta un tocco, il limite cede proprio nel momento in cui ti servirebbe.

Con un tag, sbloccare costa qualcosa di diverso. Non è più un tocco, è una camminata. E di solito, a metà strada, ti accorgi che di scorrere il feed non avevi poi tanta voglia.

È lo stesso trucco dei biscotti sul ripiano più alto della dispensa. Arrivarci si può ancora, ma bisogna volerli davvero.

Alcune app di questo tipo ti chiedono di comprare il loro dischetto NFC. Il Blocco app NFC non ha bisogno di hardware speciale: va bene qualsiasi tag NFC, che sia un [adesivo, un portachiavi o una tessera](/it/blog/ultimate-nfc-tag-guide/#formati-e-distanza-di-lettura). L'app riconosce il tag dall'[ID del chip](/it/blog/ultimate-nfc-tag-guide/#luid), quindi non c'è bisogno di scriverci niente. Se non hai ancora dei tag, nella mia [guida ai tag NFC per principianti](/it/blog/nfc-tags-beginners-guide/) spiego quali comprare.

---

## Pronto in un minuto

Apri [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-it&mt=8), vai nella scheda NFC e trovi il **Blocco app NFC** sotto Applicazioni NFC, proprio accanto alla [Sveglia NFC](/it/blog/nfc-alarm-clock/).

1. **Consenti l'accesso a Tempo di utilizzo.** Il Blocco app NFC si basa sull'[API Tempo di utilizzo di Apple](https://developer.apple.com/documentation/familycontrols), quindi iOS te lo chiede una volta sola e tu confermi.
2. **Crea un profilo.** Dagli un nome (il mio si chiama "Social") e scegli cosa bloccare nel selettore di Apple: singole app, intere categorie o siti web.
3. **Associa un tag.** Avvicina l'iPhone al tag e dagli un nome. Il mio si chiama Garage. Un profilo può avere fino a quattro tag. Ne basta uno qualsiasi per sbloccarlo, a meno che tu non attivi "Servono tutti i tag per sbloccare".
4. **Bloccalo.** Scansiona il tag e le app sono bloccate.

C'è anche un extra facoltativo: l'app può scrivere sul tag un link di sblocco. Dall'iPhone XS in poi l'iPhone [legge i tag in background](/it/blog/nfc-on-iphones-insider-look/), quindi con il link sul tag basta avvicinare il telefono per aprire subito la schermata di sblocco, senza dover prima aprire l'app.

<figure class="phone-figure" data-layout="stage">
<figcaption>Un profilo, un tag</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="NFC App Blocker in NFC.cool Tools con il profilo Social media, il tag Garage, Off, la riga Add profile e This week, senza ancora nessuna volta in cui hai resistito"><p><strong>Crea un profilo.</strong> Uno per ogni gruppo di app che vuoi bloccare.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Il selettore di Tempo di utilizzo di Apple per il profilo Social media, con 4 app scelte nella categoria Social"><p><strong>Scegli le app.</strong> Le mostra il selettore di Apple: NFC.cool non sa mai quali hai scelto.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="I tag chiave del nuovo profilo, con il tag Garage associato tramite l'ID del chip, le opzioni Locks itself e Strict mode attivata"><p><strong>Associa il tag.</strong> Qualsiasi tag NFC, riconosciuto dall'ID del chip.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Il profilo Social media è bloccato: scansiona il tuo tag Garage per sbloccarlo, sopra le app che blocca, Threads, Instagram, Facebook e TikTok, e il pulsante Scan tag"><p><strong>Bloccato.</strong> Da qui in poi, solo il tag Garage riapre le app.</p></li>
</ol>
</figure>

---

## Cosa succede quando apri un'app bloccata

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="La schermata di blocco sopra Instagram: Instagram è bloccata, fa parte di Social media, il tuo tag Garage la sblocca, con Scan tag e More options e il timer del blocco nella Dynamic Island"><p><strong>La schermata di blocco.</strong> Indica il profilo e il tag, così sai dove andare.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="Il menu More options della schermata di blocco: 5 minute break, Emergency unlock, Not now e Cancel"><p><strong>Altre opzioni.</strong> Una pausa o lo sblocco di emergenza, nei profili che non sono rigidi.</p></li>
</ol>
</figure>

Qui si fa sul serio. Tocca un'app bloccata e iOS, al suo posto, mostra la schermata di blocco dell'app: il nome dell'app, il profilo di cui fa parte e il tag che la sblocca. I pulsanti sono tre.

- **Scansiona il tag** ti porta in NFC.cool, già pronto per la scansione. A quel punto non resta che andare fino al tag.
- **Non ora** chiude l'app.
- **Altre opzioni** offre una breve pausa o lo sblocco di emergenza, a meno che il profilo non sia rigido. Ne parlo più avanti.

Ogni volta che apri un'app bloccata e la lasci com'è, l'app conta una volta in cui hai **resistito**. Quel numero mi piace più di quanto mi aspettassi. È l'unico dato sul mio telefono che sale quando il telefono lo uso *meno*.

---

## Bloccare senza scansionare

Scansionare il tag è il modo più ovvio per bloccare un profilo, ma non sempre ti ricorderai di farlo. Per questo un profilo sa anche bloccarsi da solo:

- **Con una programmazione.** Scegli i giorni e una fascia oraria, per esempio nei giorni feriali dalle 9:00 alle 17:00. Il blocco finisce insieme alla fascia oraria.
- **Con una full immersion.** Nelle Impostazioni di iOS aggiungi NFC.cool come filtro full immersion e scegli il profilo. Resta bloccato finché quella full immersion è attiva.
- **Di notte, finché la Sveglia NFC non viene fermata.** Il profilo si blocca la sera all'ora che imposti e si sblocca la mattina, quando scansioni l'ultimo tag della Sveglia NFC. La chiave diventa alzarsi dal letto.
- **Dal resto dell'iPhone.** Centro di Controllo, il tasto Azione, un widget, Siri o l'app Comandi Rapidi possono tutti bloccare un profilo, e Siri sa dirti se è bloccato e da quanto tempo.

A tenere insieme tutto questo c'è una regola sola: per chiudere un blocco in anticipo serve sempre il tag. Una programmazione finisce con la sua fascia oraria e un blocco legato a una full immersion finisce quando la full immersion si disattiva, ma se vuoi uscirne prima devi andare fino al tag. Finché un profilo è bloccato, un'Attività in tempo reale sulla schermata di blocco dell'iPhone mostra da quanto tempo lo è.

---

## La modalità rigida e le vie d'uscita

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock con la frase I am unlocking Social media without my tag scritta a metà, sopra il pulsante Unlock Social media"><p><strong>Sblocco di emergenza.</strong> Scrivi la frase per entrare senza tag, una volta al giorno.</p></li>
</ol>
</figure>

I nuovi profili partono in **modalità rigida**, perché è la versione che funziona davvero. Finché un profilo rigido è bloccato non ci sono pause né sblocco di emergenza, e dal telefono non si può eliminare nessuna app, nemmeno NFC.cool. Il tag è l'unica chiave.

Se preferisci un profilo più morbido, disattiva la modalità rigida e avrai due vie d'uscita:

- **Pause** di 5, 10 o 15 minuti, in un numero fisso al giorno. Ne fai partire una dalla schermata di blocco dell'app, e quando la pausa finisce il blocco torna da solo.
- **Sblocco di emergenza**, per quando hai perso il tag o qualcosa proprio non può aspettare. Scrivi lettera per lettera una frase come "Sto sbloccando Social senza il mio tag.", e il prossimo sblocco di emergenza sarà disponibile solo 24 ore dopo.

È lo stesso ragionamento dell'arresto di emergenza della Sveglia NFC: uscirne deve costare più o meno la stessa fatica della camminata.

Un blocco senza nessuna via d'uscita, però, sarebbe una pessima idea, quindi l'app lo dice chiaro e tondo, e lo dico anch'io: dalle Impostazioni di iOS si può sempre disattivare l'accesso di NFC.cool a Tempo di utilizzo, e questo fa cadere ogni blocco. È una regola di Apple, e secondo me è quella giusta. La modalità rigida rende il blocco abbastanza forte da avere la meglio su un momento di pigrizia, non più forte del telefono stesso.

---

## Cosa NFC.cool non vede mai

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="This week in NFC App Blocker: hai resistito 2 volte, un grafico delle volte in cui hai resistito e degli sblocchi, e i dati di Tempo di utilizzo delle app bloccate"><p><strong>Questa settimana.</strong> Le volte in cui hai resistito, accanto ai dati di Tempo di utilizzo che iOS tiene per sé.</p></li>
</ol>
</figure>

Un'app che sa con quali app fai fatica sa molto di te. Per questo l'ho costruita in modo che sappia il meno possibile. Le app le scegli nel selettore di Apple, ed è iOS a mostrarne i nomi. NFC.cool non viene mai a sapere quali hai scelto.

Il resoconto settimanale funziona allo stesso modo. Sotto **Questa settimana** vedi quanto tempo è finito nelle app bloccate e quante volte le hai aperte, ma quei dati li disegna iOS, in privato, dentro l'app, e non arrivano mai a NFC.cool. Accanto ci sono i conteggi del Blocco app NFC: blocchi, sblocchi con il tag, pause, sblocchi di emergenza e le volte in cui hai resistito.

---

## Dove mettere il tag

La forza del blocco, in fondo, è tutta nella distanza dal tag. Sulla scrivania, a portata di mano, è poco più di un dosso. In garage diventa una scelta vera. Cerca un posto un po' scomodo da raggiungere, ma non così scomodo da finire per staccare il tag e portartelo in tasca.

Il Blocco app NFC è in [NFC.cool Tools sull'App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-it&mt=8). Il mio tag sta in garage. E il tuo, dove lo metterai?
