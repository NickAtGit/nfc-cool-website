---
id: "nfc-app-blocker-2026-12"
title: "J'ai verrouillé mes réseaux sociaux derrière un tag NFC rangé au garage"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "Le Bloqueur d'apps NFC de NFC.cool Tools verrouille les apps de votre choix derrière l'écran de blocage de Temps d'écran, et seul le scan de votre tag NFC les libère. Le mien est au garage. Voici comment il fonctionne et comment le configurer sur votre iPhone."
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "Un iPhone affichant l'écran de blocage d'une app de réseau social verrouillée, à côté d'un tag NFC posé sur une étagère du garage"
author: "Nicolo Stanciu"
metaTitle: "Bloqueur d'apps NFC sur iPhone : verrouillez vos apps avec un tag"
metaDescription: "Verrouillez les réseaux sociaux et les autres apps qui vous distraient sur iPhone jusqu'au scan d'un tag NFC. N'importe quel tag convient, la configuration prend une minute, et NFC.cool ne voit jamais vos apps."
ogTitle: "La seule clé de mes réseaux sociaux est au garage"
ogDescription: "Le Bloqueur d'apps NFC verrouille les apps qui vous distraient jusqu'à ce que vous scanniez un tag NFC. Rangez le tag à un endroit où il faut se déplacer."
---
En ce moment même, mes apps de réseaux sociaux sont verrouillées. Quand j'en ouvre une, mon iPhone affiche un écran de blocage au lieu du fil d'actualité, et la seule chose qui le lève, c'est un tag NFC, en bas, dans le garage.

Alors chaque fois que mon pouce glisse vers l'une de ces icônes, j'ai le choix : descendre au garage scanner le tag, ou poser le téléphone. La plupart du temps, je pose le téléphone. C'est tout l'intérêt.

Je voyais passer de plus en plus d'apps de blocage qui utilisent le NFC exactement pour ça, et l'idée ne m'a plus quitté. Transformer un tag qui coûte quelques centimes en quelque chose d'utile dans la vraie vie, c'est ce que je préfère quand je développe NFC.cool, alors j'en ai fait ma propre version. Elle s'appelle **Bloqueur d'apps NFC**, et vous la trouverez dans la nouvelle version de [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-fr&mt=8) pour iPhone.

---

## Pourquoi un tag vaut mieux qu'une limite de temps

Votre iPhone propose déjà des limites dans Temps d'écran. Je les ai réglées, et vous aussi, sans doute. Le problème, c'est que la limite arrive avec un moyen de l'ignorer, juste là, sur l'écran. Quand il suffit d'une touche pour passer outre, la limite cède pile au moment où vous en avez besoin.

Avec un tag, déverrouiller ne coûte plus la même chose. Il ne suffit plus de toucher l'écran, il faut se lever et marcher. Et quelque part en chemin, on se rend généralement compte qu'on n'avait pas tant envie que ça de scroller.

C'est le même principe que ranger le paquet de biscuits tout en haut du placard. Vous pouvez toujours l'attraper. Il faut juste en avoir vraiment envie.

Certaines apps de blocage vous demandent d'acheter leur propre boîtier NFC pour ça. Le Bloqueur d'apps NFC n'a besoin d'aucun matériel spécial : n'importe quel tag NFC fait l'affaire, qu'il s'agisse d'un [autocollant, d'un porte-clés ou d'une carte](/fr/blog/ultimate-nfc-tag-guide/#formats-et-distance-de-lecture). L'app reconnaît le tag à son [identifiant de puce](/fr/blog/ultimate-nfc-tag-guide/#luid), si bien que rien n'a besoin d'y être écrit. Si vous n'avez pas encore de tags, mon [guide du débutant sur les tags NFC](/fr/blog/nfc-tags-beginners-guide/) vous explique lesquels acheter.

---

## La configuration en une minute

Ouvrez [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-fr&mt=8), allez dans l'onglet NFC, et vous trouverez le **Bloqueur d'apps NFC** sous Applications NFC, juste à côté d'[Alarme NFC](/fr/blog/nfc-alarm-clock/).

1. **Autorisez l'accès à Temps d'écran.** Le Bloqueur d'apps NFC repose sur [l'API Temps d'écran d'Apple](https://developer.apple.com/documentation/familycontrols) : iOS vous le demande donc une seule fois, et vous confirmez.
2. **Créez un profil.** Donnez-lui un nom (le mien s'appelle « Réseaux sociaux ») et choisissez ce qu'il verrouille dans le sélecteur d'Apple : des apps une par une, des catégories entières ou des sites web.
3. **Associez un tag.** Approchez votre iPhone du tag et donnez-lui un nom. Le mien s'appelle Garage. Un profil peut avoir jusqu'à quatre tags. N'importe lequel d'entre eux le déverrouille, sauf si vous activez « Chaque tag requis pour déverrouiller ».
4. **Verrouillez.** Scannez le tag, et les apps sont verrouillées.

Il y a un petit bonus facultatif : l'app peut écrire un lien de déverrouillage sur le tag. Les iPhone XS et plus récents [lisent les tags en arrière-plan](/fr/blog/nfc-on-iphones-insider-look/) : avec le lien sur le tag, il suffit d'en approcher votre téléphone pour ouvrir directement l'écran de déverrouillage, sans passer d'abord par l'app.

<figure class="phone-figure" data-layout="stage">
<figcaption>Un profil, un tag</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="NFC App Blocker dans NFC.cool Tools avec le profil Social media, le tag Garage, Off, la ligne Add profile et This week, où vous n'avez encore résisté aucune fois"><p><strong>Créez un profil.</strong> Un profil pour chaque groupe d'apps que vous voulez verrouiller.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Le sélecteur Temps d'écran d'Apple pour le profil Social media, avec 4 apps choisies dans la catégorie Social"><p><strong>Choisissez les apps.</strong> C'est le sélecteur d'Apple qui les affiche ; NFC.cool ne sait jamais lesquelles vous avez choisies.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="Les tags clés du nouveau profil, avec le tag Garage associé par son identifiant de puce, les options Locks itself et Strict mode activé"><p><strong>Associez le tag.</strong> N'importe quel tag NFC, reconnu à son identifiant de puce.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media est verrouillé : scannez votre tag Garage pour le déverrouiller, au-dessus des apps qu'il verrouille, Threads, Instagram, Facebook et TikTok, et du bouton Scan tag"><p><strong>Verrouillé.</strong> À partir de là, seul le tag Garage rouvre les apps.</p></li>
</ol>
</figure>

---

## Ce qui se passe quand vous ouvrez une app verrouillée

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="L'écran de blocage par-dessus Instagram : Instagram est verrouillé, il fait partie de Social media, votre tag Garage le déverrouille, avec Scan tag et More options et le minuteur du verrouillage dans la Dynamic Island"><p><strong>L'écran de blocage.</strong> Il indique le profil et le tag, pour que vous sachiez où aller.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="Le menu More options de l'écran de blocage : 5 minute break, Emergency unlock, Not now et Cancel"><p><strong>Plus d'options.</strong> Une pause ou le déverrouillage d'urgence, sur les profils qui ne sont pas stricts.</p></li>
</ol>
</figure>

C'est là que les choses sérieuses commencent. Touchez une app verrouillée, et iOS affiche l'écran de blocage à la place : le nom de l'app, le profil auquel elle appartient et le tag qui la déverrouille. L'écran propose trois boutons.

- **Scanner le tag** vous emmène dans NFC.cool, prêt à scanner. Ensuite, direction le tag.
- **Pas maintenant** ferme l'app.
- **Plus d'options** propose une courte pause ou le déverrouillage d'urgence, sauf si le profil est strict. J'y reviens plus bas.

Chaque fois que vous ouvrez une app verrouillée et que vous la laissez verrouillée, NFC.cool l'ajoute à son compteur **Résisté**. Ce chiffre me plaît plus que je ne l'aurais cru. C'est le seul compteur de mon téléphone qui grimpe quand je me sers *moins* de mon téléphone.

---

## Verrouiller sans scanner

Scanner le tag est la façon la plus évidente de verrouiller un profil, mais vous n'y penserez pas toujours. Un profil peut donc aussi se verrouiller tout seul :

- **Selon un horaire.** Choisissez les jours et une plage horaire, par exemple en semaine de 9 h à 17 h. Le verrou prend fin en même temps que la plage.
- **Avec une Concentration.** Dans les Réglages d'iOS, ajoutez NFC.cool comme filtre de concentration et choisissez le profil. Il reste verrouillé tant que cette Concentration est active.
- **La nuit, jusqu'à l'arrêt d'Alarme NFC.** Le profil se verrouille le soir à l'heure de votre choix, et il se déverrouille quand vous scannez le dernier tag de votre Alarme NFC le matin. Sortir du lit devient la clé.
- **Depuis le reste de votre iPhone.** Le Centre de contrôle, le bouton Action, un widget, Siri ou l'app Raccourcis peuvent tous verrouiller un profil, et Siri peut vous dire s'il est verrouillé et depuis combien de temps.

Une même règle vaut pour tout cela : mettre fin à un verrou plus tôt que prévu demande toujours le tag. Un horaire se termine avec sa plage horaire, et un verrou lié à une Concentration prend fin quand celle-ci se désactive, mais si vous voulez en sortir avant, il faut aller jusqu'au tag. Tant qu'un profil est verrouillé, une Activité en direct sur l'écran verrouillé indique depuis combien de temps il l'est.

---

## Le mode strict et les portes de sortie

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock avec la phrase I am unlocking Social media without my tag à moitié tapée, au-dessus du bouton Unlock Social media"><p><strong>Déverrouillage d'urgence.</strong> Tapez la phrase pour entrer sans le tag, une fois par jour.</p></li>
</ol>
</figure>

Les nouveaux profils démarrent en **mode strict**, parce que c'est la version qui fonctionne vraiment. Tant qu'un profil strict est verrouillé, il n'y a ni pauses ni déverrouillage d'urgence, et aucune app ne peut être supprimée du téléphone, pas même NFC.cool. Le tag est la seule clé.

Si vous préférez un profil plus souple, désactivez le mode strict, et vous obtenez deux portes de sortie :

- **Des pauses** de 5, 10 ou 15 minutes, dans la limite d'un nombre que vous fixez par jour. Vous en lancez une depuis l'écran de blocage, et le verrou revient tout seul à la fin de la pause.
- **Le déverrouillage d'urgence**, pour le jour où le tag est perdu ou quand quelque chose ne peut vraiment pas attendre. Vous tapez lettre par lettre une phrase comme « Je déverrouille Réseaux sociaux sans mon tag. », et le déverrouillage d'urgence suivant n'est disponible que 24 heures plus tard.

C'est la même logique que l'arrêt d'urgence d'Alarme NFC : la porte de sortie doit demander à peu près autant d'effort que le trajet jusqu'au tag.

Cela dit, un verrou sans aucune porte de sortie serait une mauvaise idée. L'app le dit donc clairement, et je le dis aussi : les Réglages d'iOS peuvent toujours couper l'accès de NFC.cool à Temps d'écran, ce qui met fin à tous les verrous. C'est la règle d'Apple, et je pense que c'est la bonne. Le mode strict rend le verrou assez solide pour l'emporter sur un moment de flemme, mais pas plus fort que votre propre téléphone.

---

## Ce que NFC.cool ne voit jamais

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="This week dans NFC App Blocker : vous avez résisté 2 fois, un graphique des fois où vous avez résisté et des déverrouillages, et les chiffres de Temps d'écran des apps verrouillées"><p><strong>Cette semaine.</strong> Le compteur Résisté à côté des chiffres de Temps d'écran qu'iOS garde pour lui.</p></li>
</ol>
</figure>

Une app qui sait à quelles apps vous avez du mal à résister en sait long sur vous. J'ai donc conçu celle-ci pour en savoir le moins possible. Vous choisissez les apps dans le sélecteur d'Apple, et c'est iOS qui affiche leurs noms. NFC.cool ne sait jamais quelles apps vous avez choisies.

Le rapport hebdomadaire fonctionne de la même façon. Sous **Cette semaine**, vous voyez combien de temps vous avez passé dans les apps verrouillées et combien de fois vous les avez ouvertes, mais c'est iOS qui affiche ces chiffres, en privé, à l'intérieur de l'app, et ils n'arrivent jamais jusqu'à NFC.cool. À côté figurent les compteurs du Bloqueur d'apps NFC lui-même : verrouillages, déverrouillages avec le tag, pauses, déverrouillages d'urgence et fois où vous avez résisté.

---

## Où placer votre tag

Au fond, la force du verrou, c'est simplement la distance qui vous sépare de votre tag. Posé sur le bureau à côté de vous, il ne fait que vous ralentir. Au garage, il vous oblige à vous décider. Choisissez un endroit un peu pénible à atteindre, mais pas au point que vous finissiez par décoller le tag pour le garder dans votre poche.

Le Bloqueur d'apps NFC se trouve dans [NFC.cool Tools sur l'App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-fr&mt=8). Mon tag est au garage. Et le vôtre, où allez-vous le mettre ?
