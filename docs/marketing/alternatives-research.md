# Competitor Alternatives: Research Sheet

Checked 2026-12-13 for the roundups in docs/superpowers/specs/2026-12-13-competitor-alternatives-design.md. Every fact below names its source. Re-read the source before changing a roundup.

Verdicts: NFC Tools build, Blinq build, HiHello build, Popl build, Wave build, Mobilo build, V1CE build. Linq is not listed (pivoted).

## Research A: Blinq, HiHello, Popl alternatives (checked 2026-12-13)

All facts below were read on 2026-12-13 unless a line says otherwise. App Store figures are the US storefront.
"In-app" prices are the App Store's In-App Purchases list, which can differ from the web price.

Pages that refused to load: g2.com (403), capterra.com (403), mobilocard.com/pricing-3 (404; the live page is now mobilocard.com/pricing).
Trustpilot loaded but adds little: Blinq 4.8 / 1,060 reviews with no visible price complaints; Popl 4.2 / 988 with "only one review in the last 12 months"; HiHello 4.7 / 266. Not used as reasons.

---

## Blinq

### Reasons people leave
1. **Team plan has a 5-card minimum, and integrations sit behind it.** blinq.me/pricing: "Business starts at five cards", $4.99/card/month yearly ($6.99 monthly), so the smallest team is $299.40/year. An App Store review (2 stars, 2026-06-18, "Great Card, but Solopreneurs are Blocked from Automation") says connecting Zapier, webhooks or CRM sync "forces you to upgrade to their "Business" tier. The catch? The Business tier requires a 5-card minimum purchase." Source: https://blinq.me/pricing, https://apps.apple.com/us/app/id1324102258 (review via Apple's public review feed).
   - Caveat: the pricing page contradicts itself. The plan descriptions put native CRM under Business/Enterprise and API + MCP under Pro, but the comparison table lists CRM, Zapier, API and "Enforced SSO" under every tier including Free. Write "Blinq's plan descriptions place CRM sync in Business".
2. **Price rise / features moved up to Pro.** 1-star review, 2026-10-24, titled "Premium $$ features now require a Pro Subscription $$$$": "they decided to double the price without offering any real additional value ... including the ability to enrich contact information". Pricing page now shows Pro at $16.58/month yearly ($22.49 monthly); App Store lists "Blinq Pro - Annual $199.00" and even "Blinq Pro - Weekly $6.99". Pricing page: "Advanced AI contact enrichment" is Pro. Source: https://blinq.me/pricing, https://apps.apple.com/us/app/id1324102258.
3. **Blinq branding on free cards.** Pricing page: removing Blinq branding requires Premium or higher. Review 2026-01-22 (1 star): "Adds a Blink link to your contact. Cheesy advertising not appropriate for a professional business card." Review 2026-06-21: "the ads they sneak into your vCard, unless you pay them a subscription." Source: same two URLs.
4. **Recurring billing/trial complaints and slow support** (several 1-star reviews 2025-2026): "They give you 7 days of trial and then just bill your credit card even if you cancel the plan" (2026-05-17); "Worst, most unresponsive support" (2026-09-10); "7--SEVEN! attempts to get help" (2026-07-27). Anecdotal; use softly ("several reviewers report"). Source: App Store review feed for id1324102258.

### Current pricing (blinq.me/pricing, 2026-12-13)
- Free: $0, 2 cards, Blinq branding.
- Premium: $7.33/month yearly ($87.96/yr), $9.99 monthly, up to 5 cards, 7-day trial. In-app: $87.99/yr, $9.99/mo.
- Pro: $16.58/month yearly (~$198.96/yr), $22.49 monthly, 1-5 cards, 7-day trial. In-app: $199.00/yr.
- Business: $4.99/card/month yearly ($59.88/card/yr), $6.99 monthly, min 5 cards ($299.40/yr), 30-day trial. Event Lead Capture add-on $500/event or $4,999 unlimited.
- Enterprise: custom, for 100+ people; SSO and SCIM.
- Change vs repo (2026-12-02): none in the figures the YAML uses. App Store listing still English only; 135K ratings, 4.9.

### Alternatives to list (NFC.cool first)
1. NFC.cool Business Card (your facts).
2. **Wave Connect** - Strength: free plan includes "Lead capture form", wallet passes, unlimited sharing; native HubSpot, Salesforce, Dynamics 365, Zoho, Pipedrive, HighLevel on Pro. Weakness: removing Wave branding is a Pro feature; Teams min 3 users. Platforms: iOS (id6448073850, 4.8, 1.7K ratings), web; Android not verified today. Price: Free; Pro $7/month billed annually; Teams $5/user/month (min 3) billed annually. Source: https://wavecnct.com/pricing.
3. **HiHello** - Strength: Business includes CRM sync (Salesforce, HubSpot, Dynamics) and Google Workspace/Entra ID directory sync; lets you program your own NFC card (Professional+). Weakness: Business also starts at 5 users ($300/yr); webhooks Enterprise-only. Platforms: iOS (id1378114205), Android, web. Price: Free (2 cards); Professional $6/month yearly ($72), $8 monthly. Source: https://www.hihello.com/pricing.
4. **Popl** - Strength: built for event lead capture, badge scanning, "no per-seat charges". Weakness: team prices only after a demo ("we quote pricing over a meeting"). Platforms: iOS (id1503939262), Android, web. Price: free individual plan; Pro $7.99/month or $76.99/yr in-app; teams quote only. Source: https://popl.co/pages/pricing, https://apps.apple.com/us/app/id1503939262.
5. **Mobilo** - Strength: cheapest per-user team price seen, $4/month billed annually, no stated minimum. Weakness: physical-card-centric, pricing page is confusing (two different discounted prices per card, does not say "per user"). Platforms: iOS (id1520791968, 4.6, 740 ratings), Android not verified, web dashboard. Price: digital card "Completely Free"; Pro $3/month; Teams $4/month billed annually; cards from $5-$9.50 once. Source: https://www.mobilocard.com/pricing.
6. **V1CE** (optional) - Strength: premium metal/bamboo cards, software free with a card ("From €74 once, then €0 a month"). Weakness: you pay for hardware up front; no V1CE app found in the App Store search (web-based). Price: card from €74 once; AI plan €59/month; teams up to 30% off. Source: https://v1ce.co/pricing.

### Verdict: **build** (min seats + tier gating + branding, all sourced on their own page and backed by App Store reviews)

---

## HiHello

### Reasons people leave
1. **5-user minimum on the team plan.** hihello.com/pricing: Business "$5 per user/month billed yearly ... or $6 billed monthly", 5 to 100 users (5-user minimum) = $300/yr minimum. Source: https://www.hihello.com/pricing.
2. **Integrations and admin features locked to Business/Enterprise.** Pricing page: CRM integrations (Salesforce, HubSpot, Dynamics) and directory sync are Business+; "Real-time contact webhook", SAML SSO, SCIM, custom fonts, verified cards are Enterprise only (custom price, 100+ users). A solo Professional user gets none of the CRM sync. Source: https://www.hihello.com/pricing.
3. **Free plan is thin; reviewers feel the paywall arrives late.** Free = 2 cards and "5 paper card or badge scans per month". Reviews: "They don't disclose you ultimately need to pay!" (1 star, 2026-12-03); "Unable to create an actual card without paying an annual fee" (1 star, 2026-05-25); "the free version should let you review at least 2-5 people who saved your card" (2 stars, 2026-10-16). Source: https://www.hihello.com/pricing, App Store review feed for id1378114205.
4. **App Store price is higher than the web price.** Web: Professional $72/yr. App Store in-app: "Professional (Annual) $84.00", "Professional (Monthly) $9.00" (web $8). Plus subscription-cancel complaint: "I've tried to go into the app and manage my subscription and cancel. It's impossible to find." (1 star, 2026-11-08). Source: https://apps.apple.com/us/app/id1378114205.
   - Also: a paid Professional user on Trustpilot (2025-03-26) objects to a forced advertisement on recipients' side; https://www.trustpilot.com/review/hihello.com (only paraphrase available, so use carefully or skip).

### Current pricing (hihello.com/pricing, 2026-12-13)
- Personal: free, 2 cards, 5 scans/month.
- Professional: $6/month yearly ($72), $8 monthly, 8 cards, 20 scans + 20 enrichments/month. In-app: $84/yr, $9/mo; "Professional + Cards" $131.99/yr, $14/mo.
- Business: $5/user/month yearly ($60/yr), $6 monthly, 5-100 users, 4 cards per user pooled, 50 scans/user/month pooled, 14-day trial; per-user price drops at 26 and 51 users.
- Enterprise: custom, 100+ users.
- Change vs repo (2026-12-02): none in the YAML figures. Correction for the YAML's "SSO and directory sync: Business": pricing page now says Google and Microsoft SSO (OAuth) is on **all tiers**; directory sync is Business; SAML SSO + SCIM Enterprise. App Store: 46K ratings, 4.9, English, French, Spanish (3).

### Alternatives to list (NFC.cool first)
1. NFC.cool Business Card.
2. **Blinq** - Strength: biggest rating base (135K, 4.9), AI notetaker, Business includes unlimited lead capture and badge scanning, 30-day team trial. Weakness: also a 5-card team minimum ($299.40/yr); free cards carry Blinq branding. Platforms: iOS (id1324102258), Android, web. Price: Free (2 cards); Premium $7.33/month yearly. Source: https://blinq.me/pricing.
3. **Wave Connect** - see Blinq section; key point here: Teams min 3 users ($180/yr) vs HiHello's 5. Source: https://wavecnct.com/pricing.
4. **Popl** - see Blinq section; no per-seat charge but quote-only. Source: https://popl.co/pages/pricing.
5. **Mobilo** - see Blinq section; Teams $4/month billed annually, no stated minimum. Source: https://www.mobilocard.com/pricing.
6. **V1CE** (optional) - see Blinq section.

### Verdict: **build** (5-user minimum + webhooks/SAML/SCIM gated to Enterprise, from its own page; free-plan paywall complaints in reviews)

---

## Popl

### Reasons people leave
1. **No published team price; quote after a demo.** popl.co/pages/pricing FAQ: "we quote pricing over a meeting instead of publishing it on our website"; "book a demo with us for a custom quote"; button "Request Pricing". The 60-day evaluation is "not self-serve". Teams page offers a "25 minute live product demo". Source: https://popl.co/pages/pricing, https://popl.co/pages/popl-teams.
2. **Free plan keeps shrinking / contacts behind the paywall.** Reviews: "They keep taking features away from the free version so now it's almost useless" (1 star, 2026-05-09); "They block access to your own contact database unless you pay for their Pro version. If you don't pay for pro they grey out your contacts" (1 star, 2025-07-04, reviewer says they switched to Dot); "I can only have a small handful of contacts, before paying a price to add more contacts on the so-called free Popl" (2 stars, 2025-07-30); "Don't give me a paywall before showing me what you can do" (1 star, 2026-07-20). Source: App Store review feed for id1503939262.
3. **Pivot to event lead capture and AI.** App Store title is now "Popl: AI Lead Capture"; description: "the #1 event lead capture + digital business card app". Reviews: "I don't want AI in my stuff… Please stop forcing it" (1 star, 2026-11-03); "the AI generated follow-up stopped working ... they're like, oh well, we stopped doing that" (1 star, 2026-10-09). Source: https://apps.apple.com/us/app/id1503939262.
4. **Recipients pushed to download the app** (2 stars, 2026-06-24): "Popl tries to force contacts I am sharing information with to download their app in order to save my contact info". Single review; supporting only.

### Current pricing (2026-12-13)
- Pricing page: no prices at all; "no per-seat charges", "unlimited users", no consumption fees; 60-day non-self-serve evaluation, cancel between days 45 and 60 and owe nothing. **New vs repo:** the pricing page itself lists no free plan (the digital-business-card page still says "Popl offers a free plan for individuals"; keep the YAML's free-plan tick, sourced to https://popl.co/pages/digital-business-card).
- Individual (App Store in-app, US): Popl Pro $7.99/month, $76.99/yr; Pro Plus $14.99/month, $144.99/yr; "Popl Pro Ambassadors $4.99"; "Popl Activation" $9.99/$14.99. **New vs repo:** the blog table says "Pro and Pro+, prices not on the pages I read"; these App Store figures can now be cited (https://apps.apple.com/us/app/id1503939262).
- App Store: 104K ratings, 4.8; languages English, French, German, Japanese, Spanish (5, unchanged); age rating 13+.

### Alternatives to list (NFC.cool first)
1. NFC.cool Business Card.
2. **Blinq** - Strength: published prices, Business includes "Unlimited lead capture & badge scanning", event add-on $500/event or $4,999 unlimited. Weakness: 5-card minimum. Source: https://blinq.me/pricing.
3. **Wave Connect** - Strength: published team price, min 3 users, lead form on free plan. Weakness: badge scans use credits (blog's 2026-11-05 figure: $2.50/credit, 4 per badge; not re-checked today). Source: https://wavecnct.com/pricing.
4. **HiHello** - Strength: published self-serve Business plan, 50 scans/user/month pooled, CRM + directory sync. Weakness: 5-user minimum, webhooks Enterprise-only. Source: https://www.hihello.com/pricing.
5. **Mobilo** - Strength: published, low team price ($4/month billed annually). Weakness: confusing card pricing page. Source: https://www.mobilocard.com/pricing.
6. **V1CE** (optional) - Strength: buy once, no subscription required. Weakness: card from €74 per person. Source: https://v1ce.co/pricing.

### Verdict: **build** (quote-only pricing is on its own page; free-plan shrinkage and paywalled contacts recur in App Store reviews)

---

## Notes for the writer
- Mobilo changed since the blog (2026-11-05): /pricing-3 is gone (404). /pricing shows Pro $3/month, Teams $4/month billed annually, Business $5/month billed annually, does not say "per user"; team cards add "+ $4/month" each; Mobilo-branded card $5 (also shown as $9.50). The blog's "$48 per employee a year, plus $10 CRM add-on" and "$4.99 card" no longer match. No CRM add-on price listed; CRM is in Teams/Business.
- V1CE: AI plan now reads €59/month (blog: €59.10).
- Wave: unchanged ($7 Pro, $5/user Teams min 3; branding removal is Pro).
- Review quotes come from Apple's public customer-review RSS feed for the US store (itunes.apple.com/us/rss/customerreviews/id=<id>/sortby=mostrecent/json), which backs the App Store page's reviews; link the App Store URL when citing.

## Research B: Wave, Mobilo, V1CE alternatives

All facts read on 2026-12-13 unless marked otherwise. Quotes are as the fetch tool returned them (summarised page text, quoted strings verbatim where marked).

## Pages that refused to load (2026-12-13)
- https://www.mobilocard.com/pricing-3 : HTTP 404. The repo post's Mobilo links point at it; Mobilo's live pricing is now https://www.mobilocard.com/pricing-2 (linked from the home page's "Shop now"/"Buy").
- https://apps.apple.com/us/app/v1ce/id1583173793 (also /ie/ and /nl/): HTTP 404 to the fetcher. V1CE App Store reviews NOT read directly; search snippets ("Good products, but crap app", buggy, can't create account) are unverified, do not use.
- https://www.g2.com/products/wave-connect/reviews : HTTP 403.
- Wave on Google Play: no listing URL found (com.wavecnct.app 404). Wave's own site says it has an Android app.
- https://wavecnct.com/faq does not mention a minimum seat count; pricing page does.

## Shared alternative facts (reuse in every section)
- **NFC.cool Business Card**: first in every list, not researched here.
- **Wave Connect** (https://wavecnct.com/pricing): Free $0 (1 card, unlimited sharing, Apple/Google Wallet, lead capture form, two-way exchange); Pro $7/month billed annually (only annual shown; App Store IAP "Yearly $84.00"); Teams $5/user/month billed annually, "starts at 3 users"; Enterprise custom. Strength: most generous free plan (lead form + wallet passes free). Weakness: branding removal, custom look and native CRM sync are Pro-only; teams from 3 users. Platforms: iOS (https://apps.apple.com/app/id6448073850, 4.8, 1.7K ratings), Android per its site.
- **Blinq** (https://blinq.me/pricing): Free 2 cards; Premium $7.33/month yearly or $9.99 monthly (up to 5 cards); Pro $16.58/month yearly or $22.49 monthly; Business $4.99/card/month yearly or $6.99 monthly, minimum 5 cards; Enterprise custom. Strength: monthly billing on every tier, deep CRM list (Salesforce, HubSpot, Dynamics 365). Weakness: "Remove Blinq branding" is a Premium/Pro feature; team plan needs 5 cards. Unchanged vs repo.
- **HiHello** (https://www.hihello.com/pricing): Personal free; Professional $6/month yearly ($72/yr) or $8 monthly; Business $5/user/month yearly or $6 monthly, 5 to 100 users; Enterprise custom 100+. Strength: write your card to any NFC tag you own, no hardware to buy (https://www.hihello.com/features/nfc-business-cards, per repo). Weakness: team plan minimum 5 users. Unchanged vs repo.
- **Popl** (https://popl.co/pages/pricing): no published prices, "we quote pricing over a meeting instead of publishing it on our website"; no per-seat charge; 60-day evaluation, not self-serve. Strength: built for event lead capture. Weakness: no price without a sales call. CHANGE vs repo: the pricing page now lists no free plan (repo's table says "Free plan for individuals", sourced from popl.co/pages/digital-business-card, not re-read today).
- **Mobilo** (https://www.mobilocard.com/pricing-2): Digital card "Completely Free"; Pro $3/month (first 90 days free, 1 member); Teams $4/month billed annually; Business $5/month billed annually ("Talk to Sales"); cards on sale from $5 to $69.50. Strength: cheap physical cards, often 50-75% off. Weakness: Trustpilot 3.3 with repeated renewal-billing complaints. Platforms: iOS (https://apps.apple.com/app/mobilo-card/id1520791968, 4.6, 740 ratings) and Android (com.mobilocard.mobilo_flutter_v3).
- **V1CE** (https://v1ce.co/pricing): card from €74 once, software free with it; Client Capture OS €59/month. Strength: premium physical cards (bamboo €102, metal €135, 24K gold €390). Weakness: free plan takes 5% on services sold; AI plan is a big jump. Platforms: iOS app (V1CE LTD) and web; Android not verified.

## Wave

### Reasons people leave
1. **Branding and CRM sync cost $84 a year.** Pricing page lists "Remove Wave Connect branding", custom colors/fonts/layout and "native CRM sync" as Pro-only; Pro is "$7/month, billed annually" and the page shows no monthly price. App Store IAP: "Yearly $84.00". Sources: https://wavecnct.com/pricing , https://apps.apple.com/app/id6448073850
   - Still contradicts the FAQ: "No. Wave Connect does not add branding or market to your contacts." (https://wavecnct.com/faq)
2. **Teams start at 3 users, yearly only.** "$5/user/month, billed annually", Teams "starts at 3 users" = $180/yr minimum. FAQ phrases it "$60/user/year". Source: https://wavecnct.com/pricing
3. **Event lead capture is extra.** Pricing page: event lead capture is "priced on their own, in credits rather than seats". Source: https://wavecnct.com/pricing (credit price page not read today; repo had $2.50/credit, 4 per badge, as of 2026-11-05).
4. **App Store complaints (minor, few).** "Reduce subscription price" (May 15): "if they reduced the subscription price, it will be more better"; "Can't get past verification" (07/29/2025): "there's no help or feedback or contact us option". Source: https://apps.apple.com/us/app/id6448073850?see-all=reviews . Trustpilot 4.3 on 77 reviews, no clear pattern (https://www.trustpilot.com/review/wavecnct.com).

### Current pricing (2026-12-13)
- Free $0 (1 card, lead form, wallet passes, analytics). Pro $7/mo billed annually ($84/yr). Teams $5/user/mo billed annually, min 3 users. Enterprise custom (SAML/SSO, SCIM, custom domain).
- Hardware optional; shop on sale today: Wave NFC card $8 (list $22), custom NFC card $14 ($41), metal $15 ($52), custom metal $30-$37 ($74-$143). Source: https://wavecnct.com/collections/all
- Change vs repo: none in the subscription prices.

### Alternatives to list
1. NFC.cool Business Card
2. HiHello: no hardware needed, any NFC tag; $6/mo yearly or $8 monthly; team min 5. iOS, Android, web.
3. Blinq: monthly billing available ($9.99), 2 free cards; branding stays on free; team min 5 cards. iOS, Android.
4. Mobilo: Pro $3/mo, cheap cards; billing complaints. iOS, Android.
5. Popl: event lead capture; quote only.
6. V1CE (optional): one-time card from €74, software free; 5% fee on services on free plan.

### Verdict: build
Strongest reason: branding removal and CRM sync need Pro at $84 a year billed annually, and teams start at 3 users.

## Mobilo

### Reasons people leave
1. **Surprise renewals and refunds refused.** Trustpilot 3.3, 312 reviews, 15% 1-star. "Beware of Mobilo's billing practices." (Rohith, Oct 17, 2026); "Do not use Mobilo, they will charge you without any warning." (Bas Nooij, Oct 19, 2026); "they auto-renewed despite my attempts to cancel before. no refund." (TJM, Oct 5, 2026); "Then surprise I get a yearly subscription charge." (John McCulley, Sep 8, 2026). Mobilo replies that terms are shown at checkout and reminders sent. Source: https://www.trustpilot.com/review/mobilocard.com
2. **Hard to cancel / no phone support.** "Cancelling a subscription should not be this difficult." (Nigel Knoben, Sep 4, 2026, Trustpilot). App Store "Terrible support and service" (Feb 17): "There is a teaser intro and then wait till you see the next years charges for that card." and "No phone to call to cancel". "Waste of money" (Jul 30): "there is no phone number". Source: https://apps.apple.com/us/app/mobilo-card/id1520791968?see-all=reviews (4.6, 740 ratings)
3. **Card reliability.** "Metal card doesn't work and they know it doesn't" (10/10/2023): support said "you have to find the sweet spot" (App Store, same URL). "Worked with android but not iphones." (TJM, Trustpilot, Oct 5, 2026).
4. **Enterprise features locked to Business tier.** HR Directory Sync, Enterprise SSO, custom domain are Business-only; custom landing page and white-glove onboarding "Requires 100 seats or more". Source: https://www.mobilocard.com/pricing-2

### Current pricing (2026-12-13) - CHANGED vs repo
- Source: https://www.mobilocard.com/pricing-2 (old /pricing-3 is 404).
- Digital card: "Completely Free". Pro: "$3" "/month", first 90 days free, 1 team member. Teams: "$4" "/month", "Billed Annually", unlimited members. Business: "$5" "/month", billed annually, "Talk to Sales" (HR directory sync, SSO, custom domain).
- Team card options are priced as card + "$4/month" each (e.g. "$19.50 + $4/month" for Custom Design; digital wallet card $0). Minimum seats: not stated.
- CRM: "Full Team Data Analytics & CRM integrations" included; no separate CRM add-on price listed (repo had $10 / $20-a-year add-on: no longer shown).
- Hardware (sale, list in brackets): Mobilo branded $5 or $9.50 ($19.99); custom classic $10 or $19.50 ($39); wood $15 or $29.50 ($59); metal $20 or $69.50 ($139); Paper Plus $29.99-$39.99. Page shows two price sets (75%-off popup "75% off cards + Pro free" vs 50% off); confirm before quoting.
- Repo said: Teams $48/employee/yr + card from $10; free license "up to 5 users"; cards from $4.99. All superseded. $4/month billed annually = $48/yr, so the team figure itself matches.

### Alternatives to list
1. NFC.cool Business Card
2. Wave: free plan with lead form, cards from $8 on sale; Pro yearly only, teams min 3.
3. HiHello: no proprietary card needed, monthly billing $8; team min 5.
4. Blinq: monthly billing on every tier, cancel any month; branding on free, team min 5 cards.
5. V1CE: one-time card purchase, no subscription needed; €74+ per card, 5% fee on services sold on free plan.
6. Popl: trade show lead capture; quote only, no free plan on pricing page.

### Verdict: build
Strongest reason: repeated 2026 Trustpilot complaints about unannounced yearly renewals with refunds refused (TrustScore 3.3, 15% 1-star).

## V1CE

### Reasons people leave
1. **The free plan takes 5% of what you sell.** "The free plan takes 5% on services." Paid plans: 0%. Source: https://v1ce.co/pricing ; also "A 5% fee when you sell services" at https://v1ce.co/digital-business-card
2. **Big jump to the paid plan.** Client Capture OS €59 per month ("Less than €2 a day"); US page shows $65 a month. Free plan limits: "One booking link and one page", "AI within 3 runs a month", 10 agreements a month. Sources: https://v1ce.co/pricing , https://v1ce.co/digital-business-card
3. **Hardware is the price of entry for the "free for life" pitch.** Software "Free for life with every card"; cards €74 (Original), €102 (Bamboo), €135 (Metal), €390 (24K Gold), one-time. Team discount only "up to 30% off". Source: https://v1ce.co/collections/nfc-business-cards . Note: https://v1ce.co/digital-business-card now says the software "works on its own" and the card is optional, so do not claim a card is required.
4. **Refund and billing complaints.** Trustpilot (1,115 reviews, 6% 1-star): "I requested a refund and, despite contacting them, have received no response." (Giles J, Oct 30, 2026); "3 other accounts not under team and still charged." and "No way to find a refund system after month of using the platform." (Pierre van Steenberghe, Dec 3, 2026). V1CE replied that both were refunded. Also: Trustpilot shows NO TrustScore, flagging V1CE for "displaying Trustpilot content in a misleading way". Source: https://www.trustpilot.com/review/v1ce.co
- Thin: only 3 recent negative Trustpilot reviews, and the App Store listing could not be read. Reasons 1-3 (own pages) are the solid ones.

### Current pricing (2026-12-13)
- Card from €74 once, software free with it (or on its own per the digital-card page); free plan: 1 page, 1 booking link, 3 AI runs/month, 10 agreements/month, 5% fee on services.
- Client Capture OS €59/month (US: $65/month), adds unlimited AI credits, own domain, a free card and table talker.
- Teams: "up to 30% off"; separate ordering page for 10+ cards; no tiers published.
- Change vs repo: AI plan €59/month (repo: €59.10); card prices unchanged (€74 Original). New: software advertised as usable without a card.

### Alternatives to list
1. NFC.cool Business Card
2. Wave: free plan with no sales fee, cards from $8 on sale; branding removal needs Pro $84/yr.
3. Mobilo: cheap physical cards ($10-$69.50 on sale) plus $3-$5/month plans; renewal-billing complaints.
4. HiHello: use any NFC tag, $6/mo yearly; team min 5.
5. Blinq: 2 free cards, monthly billing; branding on free.
6. Popl: event lead capture; quote only.

### Verdict: build
Strongest reason: the free plan takes 5% of service sales, and dropping it costs €59 a month.

## Research C: "Best NFC Tools Alternatives" (checked 2026-12-13)

Sources read on 2026-12-13: App Store (iTunes Search/Lookup API and the customer-reviews RSS feed, 10 pages, US), Google Play listing HTML (en_US), gototags.com. NFC Tools' feature facts are not redone here; they stay as in `Content/Data/Pricing/vs-nfc-tools.yaml` / `Content/Pages/vs-nfc-tools.md` (checked 2026-12-10).

Pages that refused to load: every nxp.com URL (HTTP 404 "Page not available" to scripted fetches), so NXP's own product pages were not read; NXP apps are sourced from their store listings. Google Play search results were unusable (wrong region results); listings were read by package id. Play reviews: only the ~17 reviews embedded in the listing HTML could be read.

## Reasons people leave NFC Tools

- **On Android, tasks need a second app.** NFC Tools' own Play listing, notes section: "In order to execute tasks, you need the free app: NFC Tasks." NFC Tasks (com.wakdev.nfctasks) describes itself as "a companion app for NFC Tools" that executes the tasks recorded on tags. Two installs, two permission sets for one job. https://play.google.com/store/apps/details?id=com.wakdev.wdnfc (updated Dec 9, 2026), https://play.google.com/store/apps/details?id=com.wakdev.nfctasks (updated Dec 9, 2026).
- **Dated interface (Android reviews, recent).** https://play.google.com/store/apps/details?id=com.wakdev.wdnfc
  - 4 stars, 2026-10-31: "my biggest complaint is the UI is considerably dated. A UI overhaul would help bring it up to modern standards." Same review reports a bug: after leaving the app and returning "you can no longer scan NFC tags in the app! You must force close the app".
  - 5 stars, 2026-10-21: "its good, but I have found myself using NFC Max with its updated UI" (a user who already moved on, for the UI).
  - 3 stars, 2026-09-09: a scan popup "COMPLETELY COVERS the data I would like to see at the very bottom".
- **Hard to learn: no guidance in the app (iPhone reviews).** https://apps.apple.com/us/app/nfc-tools/id1252962749?see-all=reviews
  - 2 stars, 2025-09-13, "Basic instructions would be nice": "Why are there not basic instructions for how to program a tag????"
  - 1 star, 2023-01-27, "Not beginner user friendly": "There's no directions how to use the app. The functions or writing are not linear."
  - 1 star, 2024-03-29: "Horrible instructions."; 1 star, 2024-04-06: "Super hard to set up".
- **Reading stopped working for some users after iOS updates (iPhone reviews).** Same URL.
  - 1 star, 2026-11-26, "Fails to read in iOS 27.2": "What used to work a few versions ago stopped working."
  - 3 stars, 2026-12-04, "Stopped working": "still reading, but not writing."
  - 2 stars, 2025-11-11: "Worked great ... for several years, but for the last few months nothing. Hitting read does nothing at all".
  - Caveat: individual-device reports; NFC Tools shipped an update 2026-11-15, so this may be fixed. Use as "some users report", not as fact.
- **Features its own pages don't list** (from the 2026-12-10 vs table, not re-checked): no NTAG 424 DNA setup (reads only), no passport/ID or transit-card reading, no Amiibo backup, no webhook on iPhone, no iCloud sync.
- Weak / do not use: many reviews say contact (vCard) and Wi-Fi tags written by NFC Tools "won't show anything" on an iPhone (2026-09-07, 2026-05-10, 2026-02-26). That is largely iOS background reading not opening those record types, not NFC Tools' fault; using it would be unfair. Also excluded per brief: every review about paying/Pro (many exist).

## Alternatives to list

Store dates from the App Store Lookup API (`currentVersionReleaseDate`) and Play "Updated on", read 2026-12-13.

1. **NFC.cool Tools** (iPhone, Android): first, not researched. iOS id1249686798 updated 2026-11-21; Play cool.nfc updated Dec 7, 2026.

2. **NFC TagInfo by NXP** (iPhone, Android)
   - Strength: from the chip maker; shows chip type, manufacturer, full memory layout and NDEF data for NTAG, ICODE and MIFARE (Play listing).
   - Weakness: a reader, not a writer; iPhone version has few ratings (3.4 from 27), one 2026-01-25 review says the iOS originality check reported genuine chips as fake after iOS 26.1 (unverified, may be fixed by 3.3.0).
   - Suits: developers and the curious who want to see exactly what's on a chip.
   - Sources: https://apps.apple.com/us/app/nfc-taginfo-by-nxp/id1246143596 (v3.3.0, 2026-11-13, "iOS 27.0 support"); https://play.google.com/store/apps/details?id=com.nxp.taginfolite (Oct 12, 2026, 3.8 stars, 1M+ installs).

3. **NFC TagWriter by NXP** (iPhone, Android)
   - Strength: NXP's writer; on Android supports NTAG 21x UID mirror, counter mirror and password features, Wi-Fi and Bluetooth pairing records (Play listing).
   - Weakness: iPhone version rated 2.2 from 33 ratings; reviews (2023-11, 2024-03, 2024-12) say URL writing drops or mangles the `https://` prefix.
   - Suits: people working with NXP NTAG chips who want the vendor's own tool, mainly on Android.
   - Sources: https://apps.apple.com/us/app/nfc-tagwriter-by-nxp/id1246143221 (v2.3.0, 2026-11-17); https://play.google.com/store/apps/details?id=com.nxp.nfc.tagwriter (Nov 26, 2026, 3.3 stars, 1M+).

4. **Simply NFC - Tag Writer/Reader** (iPhone only)
   - Strength: built for accessibility: full VoiceOver, spoken text tags for labelling items, HomeKit scene tags, Siri and Apple Watch scanning (App Store description).
   - Weakness: iPhone only (no Play listing found; description says "for iPhone"); last update 2026-06-10, six months ago.
   - Suits: blind and low-vision users, HomeKit households.
   - Source: https://apps.apple.com/us/app/simply-nfc-tag-writer-reader/id1262550712 (v3, 2026-06-10, 4.1 from 187).

5. **MIFARE Classic Tool (MCT)** (Android only)
   - Strength: open source (GPLv3) low-level tool to read, write, dump, compare and clone MIFARE Classic tags with your own key dictionaries (Play listing).
   - Weakness: MIFARE Classic only, raw hex editing, needs the tag's keys, and does not work on phones whose NFC controller lacks MIFARE Classic support (its own listing says so). Last update Jan 25, 2026.
   - Suits: hobbyists and pentesters working with access cards and MIFARE Classic dumps.
   - Source: https://play.google.com/store/apps/details?id=de.syss.MifareClassicTool (Jan 25, 2026, 4.5 stars, 1M+); code https://github.com/ikarus23/MifareClassicTool.

6. **GoToTags Desktop App** (Windows, macOS, Linux)
   - Strength: desktop encoding with USB readers for bulk and variable-data jobs (unique URLs per tag, barcode-linked encoding), plus UHF RFID; actively released (v4.39.1 on 2026-10-28).
   - Weakness: needs a computer, a supported USB reader and a GoToTags Cloud account with a verified email; its iPhone app is read-only and was last updated 2018-08-14.
   - Suits: businesses encoding hundreds or thousands of tags.
   - Sources: https://gototags.com/desktop-app, https://gototags.com/desktop-app/download, https://gototags.com/desktop-app/releases. (The desktop-app page also says it is paid software; keep that out of the strength/weakness lines.)

Reserves (verified live, not listed):
- ST25 NFC Tap by STMicroelectronics (iPhone v7.14 2026-12-05, 4.2 from 230: https://apps.apple.com/us/app/nfc-tap/id1278913597; Android Aug 21, 2026, 50K+: https://play.google.com/store/apps/details?id=com.st.st25nfc). Strength: deep ST25 Type 5 / ST25DV support. Weakness: aimed at ST chips.
- Smart NFC Tools: Read & Write (iPhone, 2026-10-12, 4.6 from 481, "works 100% offline"): https://apps.apple.com/us/app/smart-nfc-tools-read-write/id1527587931. Android listing not found.

Dropped:
- NFC TagXplorer (NXP desktop, Java): NXP lists it under "no longer manufactured"/archived, last version 1.2 (build 2019-12-14), download reported broken; NXP pages refused to load for direct reading (search snippets only).
- GoToTags iPhone app: last updated 2018-08-14.
- "Smart NFC" by Alec O'Connor (iPhone): last updated 2023-01-25. NFC21 Tools: last updated 2022-12-05.

Verdict: build


## Approved pattern (Nico, 2026-12-13, on the Blinq pilot)

- Hero: the disclosure, then "<X> is a good app, and most people who leave it leave over <the two biggest reasons>. These are the <n> apps I'd look at instead, with what each does better and worse." Hero visual: the Business Card lanyard scene (`bizcardroom`), the NFC scene on the NFC Tools page.
- Sections in order: Why People Look for a <X> Alternative (3 bullets, sourced, then "Checked on ..."), The Short Version (PricingTableRenderer YAML, NFC.cool column first, then one line on <X> itself), The Alternatives (the standard `.page-cards-grid`, as on the vs pages; no new CSS), How I Checked, Questions (4), final CTA.
- Each card: "Better than <X>:", "Not as good:", "Pick it if", with NFC.cool's own weaknesses stated as plainly as the others'. Link the vs page from the cards where one exists.
