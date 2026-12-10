---
id: "nfc-app-blocker-2026-12"
title: "I Locked My Social Media Apps Behind an NFC Tag in the Garage"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "NFC App Blocker in NFC.cool Tools locks the apps you pick behind Apple's Screen Time block screen, and only scanning your NFC tag unlocks them. Mine lives in the garage. Here's how it works and how to set it up on your iPhone."
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "An iPhone showing a block screen for a locked social media app, next to an NFC tag on a garage shelf"
author: "Nicolo Stanciu"
metaTitle: "NFC App Blocker for iPhone: Lock Apps With Any NFC Tag"
metaDescription: "Lock social media and other distracting apps on your iPhone until you scan an NFC tag. Any tag works, setup takes a minute, and NFC.cool never sees your apps."
ogTitle: "The Only Key to My Social Media Is in the Garage"
ogDescription: "NFC App Blocker locks your distracting apps until you scan an NFC tag. Put the tag somewhere you have to walk to."
---
My social media apps are locked right now. When I open one, my iPhone shows a block screen instead of a feed, and the only thing that lifts it is an NFC tag down in the garage.

So every time my thumb wanders to one of those icons, I get a choice: walk down to the garage and scan the tag, or put the phone away. Most of the time I put the phone away. That's the whole point.

I kept seeing app blockers that use NFC for exactly this, and the idea stuck with me. Turning a tag that costs a few cents into something useful in the real world is what I enjoy most about building NFC.cool, so I built my own take on it. It's called **NFC App Blocker**, and it's in the new version of [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-en&mt=8) for iPhone.

---

## Why a tag works better than a timer

Your iPhone already has Screen Time limits. I've set them, and you probably have too. The trouble is that the limit comes with a way to ignore it, right there on the screen. When getting past the limit takes one tap, the limit loses at exactly the moment you need it.

A tag changes what unlocking costs. It isn't a tap anymore, it's a walk. And somewhere on that walk you usually notice that you didn't really want to scroll in the first place.

It's the same trick as keeping the cookies on the top shelf. You can still get them. You just have to want them.

Some app blockers ask you to buy their own NFC puck for this. NFC App Blocker doesn't need special hardware: any NFC tag works, whether it's a [sticker, a key fob or a card](/blog/ultimate-nfc-tag-guide/#form-factors-and-read-range). The app recognizes the tag by its [chip ID](/blog/ultimate-nfc-tag-guide/#the-uid), so nothing has to be written to it. If you don't have tags yet, my [beginner's guide to NFC tags](/blog/nfc-tags-beginners-guide/) explains which ones to buy.

---

## Setting it up in a minute

Open [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-en&mt=8), go to the NFC tab and you'll find **NFC App Blocker** under NFC Apps, right next to [NFC Alarm](/blog/nfc-alarm-clock/).

1. **Allow Screen Time access.** NFC App Blocker is built on [Apple's Screen Time API](https://developer.apple.com/documentation/familycontrols), so iOS asks you once, and you confirm it.
2. **Create a profile.** Give it a name (mine is "Social media") and pick what it locks in Apple's own picker: single apps, whole categories or websites.
3. **Pair a tag.** Hold your iPhone near the tag and give it a name. Mine is called Garage. A profile can have up to four tags. Any one of them unlocks it, unless you switch on "Need every tag to unlock".
4. **Lock it.** Scan the tag, and the apps are locked.

There's one optional extra: the app can write an unlock link to the tag. iPhone XS and newer [read tags in the background](/blog/nfc-on-iphones-insider-look/), so with the link on the tag, holding your phone to it opens the unlock screen straight away, without opening the app first.

<figure class="phone-figure" data-layout="stage">
<figcaption>One Profile, One Tag</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="NFC App Blocker in NFC.cool Tools with the Social media profile, Garage tag, Off, the Add profile row and This week with no walk-aways yet"><p><strong>Start a profile.</strong> One profile for each group of apps you want to lock.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Apple's Screen Time picker for the Social media profile, with 4 apps picked in the Social category"><p><strong>Pick the apps.</strong> Apple's picker shows them; NFC.cool never sees which ones you chose.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="The new profile's key tags with the Garage tag paired by its chip ID, the Locks itself options and Strict mode switched on"><p><strong>Pair the tag.</strong> Any NFC tag, recognized by its chip ID.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media is locked: scan your Garage tag to unlock it, above the apps it locks, Threads, Instagram, Facebook and TikTok, and the Scan tag button"><p><strong>Locked.</strong> From here, only the Garage tag opens the apps again.</p></li>
</ol>
</figure>

---

## What happens when you open a locked app

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="The block screen over Instagram: Instagram is locked, part of Social media, your Garage tag unlocks it, with Scan tag and More options and the lock timer in the Dynamic Island"><p><strong>The block screen.</strong> It names the profile and the tag, so you know where to walk.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="The More options menu on the block screen: 5 minute break, Emergency unlock, Not now and Cancel"><p><strong>More options.</strong> A break or the emergency unlock, on profiles that aren't strict.</p></li>
</ol>
</figure>

This is where it gets real. Tap a locked app and iOS shows the block screen instead: the app's name, the profile it belongs to and the tag that unlocks it. It has three buttons.

- **Scan tag** takes you into NFC.cool, ready to scan. Then you walk to the tag.
- **Not now** closes the app.
- **More options** offers a short break or the emergency unlock, unless the profile is strict. More on that below.

Every time you open a locked app and leave it locked, the app counts a **walk-away**. I like that number more than I expected. It's the one figure on my phone that goes up when I use my phone *less*.

---

## Locking without scanning

Scanning the tag is the obvious way to lock a profile, but you won't always remember to do it. So a profile can also lock itself:

- **On a schedule.** Pick the days and a time window, for example weekdays from 9:00 to 17:00. The lock ends when the window does.
- **With a Focus.** In iOS Settings, add NFC.cool as a Focus filter and pick the profile. It stays locked while that Focus is on.
- **Overnight, until NFC Alarm is stopped.** The profile locks at a time you set in the evening, and it unlocks when you scan the last tag of your NFC Alarm in the morning. Getting out of bed becomes the key.
- **From the rest of your iPhone.** Control Center, the Action button, a widget, Siri or the Shortcuts app can all lock a profile, and Siri can tell you whether it's locked and for how long.

One rule holds all of this together: ending a lock early always takes the tag. A schedule ends when its window ends and a Focus lock ends when the Focus turns off, but if you want out before that, you walk. While a profile is locked, a Live Activity on the Lock Screen shows how long it's been locked.

---

## Strict mode and the ways out

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock with the sentence I am unlocking Social media without my tag half typed, above the Unlock Social media button"><p><strong>Emergency unlock.</strong> Type the sentence to get in without the tag, once a day.</p></li>
</ol>
</figure>

New profiles start in **strict mode**, because that's the version that actually works. While a strict profile is locked, there are no breaks and no emergency unlock, and no app can be deleted from the phone, not even NFC.cool. The tag is the only key.

If you'd like a softer profile, switch strict mode off, and you get two ways out:

- **Breaks** of 5, 10 or 15 minutes, a set number per day. You start one from the block screen, and the lock comes back by itself when the break ends.
- **Emergency unlock** for when the tag is lost or something really can't wait. You type a sentence like "I am unlocking Social media without my tag." letter by letter, and the next emergency unlock is available 24 hours later.

That's the same thinking as the emergency stop in NFC Alarm: the way out should take about as much effort as the walk.

A lock with no way out at all would be a bad idea, though, so the app says it plainly, and so will I: iOS Settings can always turn off NFC.cool's Screen Time access, and that ends every lock. That's Apple's rule, and I think it's the right one. Strict mode makes the lock strong enough to win against a lazy moment, not stronger than your own phone.

---

## What NFC.cool never sees

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="This week in NFC App Blocker: you walked away 2 times, a chart of walk-aways and unlocks, and the Screen Time figures for the locked apps"><p><strong>This week.</strong> Walk-aways next to the Screen Time figures that iOS keeps to itself.</p></li>
</ol>
</figure>

An app that knows which apps you struggle with knows a lot about you. So I built this one to know as little as possible. You pick the apps in Apple's picker, and iOS is the one that shows their names. NFC.cool never learns which apps you chose.

The weekly report works the same way. Under **This week** you see how much time went into the locked apps and how often you picked them up, but iOS draws those figures privately inside the app, and they never reach NFC.cool. Next to them are NFC App Blocker's own counts: locks, unlocks with the tag, breaks, emergency unlocks and walk-aways.

---

## Where to put your tag

The strength of the lock is really just the distance to your tag. On the desk next to you, it's a speed bump. In the garage, it's a decision. Pick a spot that's a little annoying to reach, but not so annoying that you'd end up peeling the tag off and carrying it in your pocket.

NFC App Blocker is in [NFC.cool Tools on the App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-en&mt=8). Mine is in the garage. Where will yours go?
