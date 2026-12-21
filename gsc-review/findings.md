# GSC Review — dubaijunkcollection.com

- **Property:** `sc-domain:dubaijunkcollection.com` (Domain property: covers www + non-www, http + https)
- **Date range:** Last 3 months (2026-09-20 → 2026-12-19) vs previous 3 months
- **Search type:** Web
- **Site totals (last 3 months):** 347 clicks · 24.8K impressions · 1.4% CTR · avg position 12.6
- **Reviewed on:** 2026-12-21 (read-only; no settings changed)

> **Note on hosts:** GSC reports two hostnames. Most impressions go to `https://www.dubaijunkcollection.com/...`, but many URLs also show up separately as `https://dubaijunkcollection.com/...` (non-www). There's also one `http://` homepage row. `site.url` in `src/config/site.ts` is the **non-www** version. Below, unprefixed paths are www and paths marked `(non-www)` are the bare domain. More on this in Step 5.

---

## Step 1 — Pages in average position 8–20 (most impressions first)

Filter: position 8.0–20.0 over the last 3 months, ≥50 impressions. That leaves 27 blog articles and 16 non-article pages.

**How I judged each article.** All 287 posts live in one file, `src/config/blog.ts`. Line numbers below point to each post's `slug:` line. The site average is **1,086 words** per post.
- **Thin:** under ~1,000 words, or only 4 sections. Also flagged when the query wants concrete specifics (named drop-off points, official rules) and the post has none.
- **No sources:** the `sources` array is empty. That weakens E-E-A-T, especially on rules and price topics.
- **Outdated:** every post was published between 2026-09-01 and 2026-12-12 and none has a `modifiedAt`, so **nothing is old by age**. Outdated risk here means AED prices or municipal rules that need re-checking, or no visible "updated" signal.

### Blog articles

| # | Page | Impr. (prev) | Pos. (prev) | Clicks | File | Words / sections / FAQs / sources | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | /blog/how-to-dispose-of-old-books-dubai | 2,813 (0) | 9.4 (–) | 95 | `src/config/blog.ts:9029` | 935 / 5 / 3 / 2 | **Thin for its demand.** It's the site's biggest page by impressions but below the average length. Needs named second-hand/donation options, a hardcover vs paperback recycling section and more FAQs. |
| 2 | /blog/where-to-donate-furniture-dubai | 1,499 (4,949) | 11.0 (9.7) | 1 | `src/config/blog.ts:1048` | 1,095 / 6 / 4 / **0** | **Thin + losing ground.** Impressions fell 70%. A "where to donate" query wants a named list of charities and drop-off points with what each accepts, and the post has no sources. One of the oldest posts (Sep 1). |
| 3 | /blog/where-to-donate-clothes-in-dubai | 824 (0) | 10.6 (–) | 6 | `src/config/blog.ts:7670` | 1,582 / 7 / 5 / 2 | Depth is OK. The low CTR (0.7%) points to the title/snippet (Step 2). Could add a named drop-off list. |
| 4 | /blog/where-to-recycle-electronics-in-dubai | 756 (0) | 13.7 (–) | 1 | `src/config/blog.ts:5870` | 1,330 / 6 / 4 / 3 | Adequate. Would benefit from a named drop-off/collection list by area. |
| 5 | /blog/responsible-appliance-disposal-dubai | 495 (0) | 9.4 (–) | 0 | `src/config/blog.ts:12652` | 1,479 / 5 / 4 / 2 | Adequate length. **Check freshness:** cites 2018, 2019 and 2024 references plus 2 AED figures. |
| 6 | /blog/what-to-do-with-unwanted-household-items-dubai | 469 (0) | 9.3 (–) | 2 | `src/config/blog.ts:4528` | 1,056 / 6 / 4 / **0** | **Borderline thin, no sources.** 4 AED figures to verify. |
| 7 | /blog/how-to-dispose-of-old-documents-in-dubai | 369 (0) | 9.9 (–) | 2 | `src/config/blog.ts:27054` | 956 / 5 / 3 / 2 | **Thin.** No table. Published 2026-12-12, so the ranking is still settling. |
| 8 | /blog/how-to-dispose-of-an-office-paper-shredder-in-dubai | 355 (0) | 12.7 (–) | 0 | `src/config/blog.ts:15467` | 870 / **4** / 4 / 2 | **Thin.** Shortest post in this list, with only 4 sections and no table. |
| 9 | /blog/how-to-dispose-of-garden-waste-in-dubai **(non-www only)** | 240 (0) | 8.6 (–) | 0 | `src/config/blog.ts:3916` | 1,157 / 6 / 4 / **0** | No sources. **8 AED figures to re-verify.** Only the non-www URL ranks, which is a host/canonical signal (Step 5). |
| 10 | /blog/hazardous-waste-disposal-dubai | 189 (2) | 14.4 (41.5) | 1 | `src/config/blog.ts:6007` | 1,347 / 6 / 4 / 4 | Adequate and well sourced. Climbing fast (41.5 → 14.4). |
| 11 | /blog/bulky-waste-collection-dubai-municipality | 182 (41) | 10.8 (14.7) | 0 | `src/config/blog.ts:1383` | 994 / 6 / 4 / **0** | **Thin + outdated risk.** A municipal-service topic with no official source cited. 3 AED figures to verify. |
| 12 | /blog/what-to-do-with-palm-fronds-dubai | 180 (0) | 9.4 (–) | 1 | `src/config/blog.ts:11572` | 1,044 / 5 / 3 / 2 | Borderline thin. 3 AED figures. |
| 13 | /blog/how-to-dispose-of-a-garbage-disposal-unit-in-dubai | 164 (0) | 8.0 (–) | 0 | `src/config/blog.ts:23597` | 1,065 / 5 / 3 / 2 | Borderline thin, no table. |
| 14 | /blog/can-you-throw-away-furniture-in-dubai | 151 (0) | 10.0 (–) | 1 | `src/config/blog.ts:8154` | 1,482 / 6 / 5 / 2 | Adequate. |
| 15 | /blog/where-to-dispose-old-sofa-in-dubai | 145 (34) | 8.5 (12.8) | 3 | `src/config/blog.ts:3137` | 1,609 / 7 / 4 / **0** | Good depth. Needs sources. |
| 16 | /blog/how-to-dispose-of-ups-and-backup-batteries-in-dubai | 125 (0) | 16.2 (–) | 1 | `src/config/blog.ts:16124` | 935 / **4** / 4 / 3 | **Thin.** 4 sections, no table. |
| 17 | /blog/how-to-dispose-of-old-tv-in-dubai | 124 (0) | 8.4 (–) | 1 | `src/config/blog.ts:7278` | 1,883 / 8 / 5 / 2 | Strong. No content action needed. |
| 18 | /blog/how-to-dispose-of-construction-waste-dubai | 99 (24) | 10.9 (20.4) | 2 | `src/config/blog.ts:4039` | 1,116 / 6 / 4 / **0** | No sources. **6 AED figures to re-verify.** |
| 19 | /blog/office-relocation-junk-removal-dubai | 83 (0) | 16.8 (–) | 0 | `src/config/blog.ts:4996` | 1,208 / 6 / 4 / **0** | OK length. Needs sources. |
| 20 | /blog/is-it-illegal-to-throw-electronics-in-the-bin-dubai | 83 (0) | 8.4 (–) | 2 | `src/config/blog.ts:8296` | 1,562 / 6 / 5 / 2 | Adequate. Note the non-www duplicate also ranks at 26.9 with 92 impressions. |
| 21 | /blog/how-to-dispose-of-old-wardrobe-dubai **(non-www)** | 80 (0) | 12.4 (–) | 0 | `src/config/blog.ts:9910` | 989 / **4** / 3 / 2 | **Thin.** 4 sections. |
| 22 | /blog/where-does-junk-go-after-removal-dubai | 80 (2) | 9.2 (6.0) | 1 | `src/config/blog.ts:1610` | 1,227 / 6 / 4 / **0** | No sources. **Cites 2017 data, so it may be outdated.** |
| 23 | /blog/free-vs-paid-junk-removal-dubai | 79 (15) | 9.3 (31.1) | 1 | `src/config/blog.ts:942` | 1,085 / 6 / 4 / **0** | No sources. 4 AED figures. Oldest post (Sep 1). |
| 24 | /blog/how-to-dispose-of-a-mattress-in-dubai | 68 (11) | 9.8 (27.5) | 1 | `src/config/blog.ts:3268` | 1,521 / 7 / 4 / **0** | Good depth. Needs sources. |
| 25 | /blog/free-furniture-removal-dubai | 52 (46) | 19.4 (58.5) | 0 | `src/config/blog.ts:1159` | 1,053 / 6 / 4 / **0** | Borderline thin, no sources. The non-www duplicate also ranks at 34.6. |
| 26 | /blog/how-to-dispose-of-old-car-tyres-in-dubai | 51 (0) | 9.8 (–) | 0 | `src/config/blog.ts:26748` | 1,054 / 5 / 3 / 2 | Borderline. Published 2026-12-11, still settling. |
| 27 | /blog/how-to-dispose-of-an-office-chair-in-dubai **(non-www)** | 51 (0) | 14.9 (–) | 0 | `src/config/blog.ts:13350` | 1,525 / 6 / 4 / 2 | Content OK. **Split across hosts:** www ranks at 19.6 with 20 impressions. |

### Non-article pages in position 8–20 (for context, not blog refreshes)

| Page | Impr. (prev) | Pos. (prev) | Clicks | File |
|---|---|---|---|---|
| / (homepage) | 4,064 (1,467) | 18.4 (41.3) | 64 | `src/app/page.tsx` |
| /services/villa-apartment-cleanouts | 350 (367) | 14.4 (28.7) | 2 | `src/app/services/[slug]/page.tsx` + `src/config/services.ts` |
| /service-areas (index) | 340 (734) | 14.9 (36.0) | 2 | `src/app/service-areas/page.tsx` |
| /service-areas/bluewaters-island | 233 (110) | 12.4 (13.1) | 0 | `src/app/service-areas/[slug]/page.tsx` + `src/config/areas.ts` / `areaDetails.ts` |
| /service-areas/damac-hills | 219 (205) | 19.2 (29.3) | 0 | same template |
| /blog (index) | 214 (8) | 10.7 (25.9) | 0 | `src/app/blog/page.tsx` |
| /service-areas/the-meadows | 211 (79) | 15.9 (32.5) | 0 | area template |
| /service-areas/the-springs | 202 (73) | 14.7 (32.4) | 0 | area template |
| /contact | 190 (126) | 15.1 (59.5) | 3 | `src/app/contact/page.tsx` |
| /service-areas/nad-al-hamar | 163 (0) | 9.3 | 1 | area template |
| /about | 102 (25) | 8.2 (9.0) | 2 | `src/app/about/page.tsx` |
| /service-areas/jumeirah-village-circle | 97 (0) | 11.5 | 0 | area template |
| /service-areas/arabian-ranches (non-www) | 91 (0) | 10.6 | 1 | area template |
| /service-areas/mudon | 81 (0) | 9.4 | 0 | area template |
| /service-areas/emirates-hills | 76 (162) | 10.3 (30.0) | 0 | area template |
| /service-areas/downtown-dubai | 52 + 63 non-www | 8.8 / 9.8 | 1 | area template |

### Step 1 takeaways
1. **The best refresh candidates** combine high impressions with thin content: old-books (#1), where-to-donate-furniture (#2, also losing impressions), office paper shredder (#8), old documents (#7), UPS batteries (#16), wardrobe (#21) and bulky-waste-municipality (#11).
2. **Missing sources is the most common gap.** 13 of the 27 articles cite none, mostly the September 2026 batch.
3. **Price and rule re-checks** are needed for garden-waste, construction-waste, bulky-waste, what-to-do-with-unwanted-items, free-vs-paid, and where-does-junk-go (2017 data).
4. **No post has a `modifiedAt`.** Adding one on every refresh gives Google and readers a visible freshness signal.
5. **The www/non-www split** spreads ranking signals across two hosts for several URLs (garden-waste, wardrobe, office-chair, illegal-electronics, free-furniture-removal). That's for Step 5.

---

## Step 2 — High impressions, CTR under 2%: new titles and meta descriptions

Filter: ≥150 impressions in the last 3 months, CTR < 2%. For each page I pulled its top queries from GSC to see what searchers actually typed. Every suggested title is ≤60 characters and every description ≤155.

**Context before the table.** CTR depends heavily on position. A page at position 10–20 will rarely pass 1–2% CTR whatever its title says. **Rewriting snippets pays off most where a page already ranks in the top ~8 but gets no clicks.** Those are marked ★ below. Pages further down mostly need the Step 1 content refresh to climb, but a sharper title that matches the query still helps.

Country check: impressions for `where-to-donate-furniture-dubai` and `how-to-dispose-of-gym-equipment-in-dubai` are **UAE-only**, so the low CTR is not foreign traffic. Site-wide, 93% of impressions are from the UAE.

**Where titles are set:**
- Blog: `seoTitle` / `seoDescription` in `src/config/blog.ts`, used as-is with no suffix (`src/app/blog/[slug]/page.tsx:42`).
- Services: the title comes from the template `${svc.title} in Dubai — Dubai Junk Collection` (`src/app/services/[slug]/page.tsx:22`), and `seoDescription` is in `src/config/services.ts`. **Custom service titles need an optional `seoTitle` field added to the service type** (small code change).
- Homepage: `src/app/page.tsx:20-22`.

| # | Page | Impr. · CTR · Pos. | Top queries (impr.) | Current title | Problem | **Suggested title** | **Suggested meta description** |
|---|---|---|---|---|---|---|---|
| 1 ★ | /blog/how-to-dispose-of-gym-equipment-in-dubai | 428 · 0.5% · 4.5 | where to donate fitness equipment (391, pos 4.2, **0 clicks**) | How to Dispose of Gym Equipment in Dubai: Safe Routes | Nearly all impressions come from a **donate** query the title never mentions | **Where to Donate or Dispose of Gym Equipment in Dubai** | Where to donate fitness equipment in Dubai: treadmills, bikes, weights and benches. Who takes it, how to sell it, and how to move heavy machines out safely. |
| 2 ★ | /blog/how-to-dispose-of-a-wifi-router-and-modem-in-dubai | 158 · 0% · 5.5 | how to return router, dispose of old internet routers (scattered) | How to Dispose of a Wi-Fi Router in Dubai \| Data Guide | "Data Guide" is vague. Searchers want to know whether to return it or bin it | **Return or Dispose of an Old Wi-Fi Router in Dubai?** | Before you bin an old router or modem in Dubai, check whether your provider wants it back. How to reset it, wipe your details and recycle it as e-waste. |
| 3 | / (homepage) | 4,064 · 1.6% · 18.4 | buy junk removal (562, pos 8.0, 0 clicks), junk collection dubai (380, 11.4), junk removal dubai (368, 28.0), hire junk removal (231, 9.9), junk removal pricing (85, 7.8) | Junk Removal Dubai \| Premium Junk Removal Services in Dubai | Repeats "junk removal" twice. Misses "collection", "hire", "price" and same-day | **Junk Removal & Collection Dubai \| Same-Day, Fixed Prices** | Hire an insured junk removal crew in Dubai. Same-day furniture, appliance, office and villa clearances at fixed upfront prices. WhatsApp a photo for a quote. |
| 4 | /blog/where-to-donate-furniture-dubai | 1,499 · 0.1% · 11.0 | where to donate furniture (835, 10.4), where to donate household items (127, 11.6) | Where to Donate Furniture in Dubai: Charities, Pickups & Rules | Position is the main limit. "Rules" adds nothing; "free pickup" is the hook people want | **Where to Donate Furniture in Dubai (Free Pickup Options)** | Where to donate furniture in Dubai: charities that collect for free, the condition they accept, and what to do with pieces they turn down. Updated for 2026. |
| 5 | /blog/where-to-donate-clothes-in-dubai | 824 · 0.7% · 10.6 | where to donate old clothes (68), donation box near me (47), where to donate luggage (31), where to donate clothes (21), charity box near me (13) | Where to Donate Clothes in Dubai: Bins and Bags Guide | Searchers say "old clothes" and "donation box". "Bins and Bags" sounds like a trash guide | **Where to Donate Old Clothes in Dubai: Donation Box Guide** | Find clothes donation boxes in Dubai, what they accept (shoes, bags, luggage) and where worn-out textiles go. Plus how to clear a full wardrobe at move-out. |
| 6 | /blog/where-to-recycle-electronics-in-dubai | 756 · 0.1% · 13.7 | where to recycle old electronics (278), where to recycle electronics (104), where to donate electronics (51) | Where to Recycle Electronics in Dubai: Safety Guide | Missing "old" (the top query) and "drop-off". "Safety Guide" is off-intent | **Where to Recycle Old Electronics in Dubai: Drop-Off Points** | Where to recycle or donate old electronics in Dubai: phones, laptops, TVs, batteries and cables. Drop-off points, data-wipe steps and free collection options. |
| 7 | /services/garden-waste-removal | 657 · 0.6% · 21.4 | garden waste removal dubai (260, 16.1), garden waste removal (54) | Garden Waste Removal in Dubai — Dubai Junk Collection | Generic template title, no differentiator. The blog post below competes for the same query | **Garden Waste Removal Dubai \| Palm Fronds, Soil & Clippings** | Same-day garden waste removal across Dubai villas. Palm fronds, grass, soil, broken planters and green waste cleared at a fixed price. WhatsApp a photo to book. |
| 8 | /services/furniture-removal | 506 · 0% · 30.1 | furniture removal dubai (90, 30.5), furniture collection (30), furniture dismantling service (29), old sofa removal (14) | Furniture Removal in Dubai — Dubai Junk Collection | Mostly a position problem (page 3). The title should still name the items and dismantling | **Furniture Removal Dubai \| Sofa, Bed & Wardrobe Disposal** | Old furniture removal in Dubai: sofas, beds, wardrobes and office furniture dismantled and taken away the same day. Fixed prices, insured crew, donation first. |
| 9 | /blog/responsible-appliance-disposal-dubai | 495 · 0% · 9.4 | appliance removal (11–13), how to dispose old washing machine (7), old fridge removal (6), plus long-tail and AI-tool queries | Responsible Appliance Disposal in Dubai: E-Waste & Recycling Guide (66 chars, truncated) | Too long. "Responsible" is not a search word. Doesn't name the appliances | **How to Dispose of Old Appliances in Dubai (Fridge, Washer, AC)** | How to get rid of an old fridge, washing machine, oven or AC in Dubai: store haul-away, e-waste recycling, refrigerant rules and how to prep for pickup. |
| 10 | /blog/what-to-do-with-unwanted-household-items-dubai | 469 · 0.4% · 9.3 | where to donate household items (327, pos 9.8) | What to Do with Unwanted Household Items in Dubai: Full Guide | 70% of impressions are one **donate** query the title doesn't use. The donate-furniture post also ranks for it, so the two overlap | **Where to Donate Household Items in Dubai (+ Sell or Recycle)** | Where to donate household items in Dubai: charities that collect, what they accept, and where to sell or recycle the rest. A simple sort-and-route plan. |
| 11 | /blog/how-to-dispose-of-old-documents-in-dubai | 369 · 0.5% · 9.9 | cheap document shredding (217), document shredding quote (15), document shredding cost (6) | How to Dispose of Old Documents in Dubai \| Shredding Guide | Searchers want **cost and options**. The title promises a how-to | **Document Shredding in Dubai: Costs, Options & What to Keep** | Compare document shredding options in Dubai, from home shredders and drop-off bins to certified on-site destruction, with typical costs and retention rules. |
| 12 | /blog/how-to-dispose-of-an-office-paper-shredder-in-dubai | 355 · 0% · 12.7 | document shredding cost (86), document shredding pricing (78), paper shredding near me (30) | How to Dispose of an Office Paper Shredder in Dubai | **Intent mismatch:** people want shredding *services*, but the page is about binning the machine | **Keep the title.** Don't chase the shredding-cost intent here. Send it to #11 with a link near the top ("Need papers shredded, not the shredder? → Document shredding in Dubai") | Old office shredder to get rid of in Dubai? Clear trapped paper securely, recycle the motor as e-waste, and see where to send documents for certified shredding. |
| 13 | /services/villa-apartment-cleanouts | 350 · 0.6% · 14.4 | cleanouts (189, 15.8), house clearance dubai (8, pos 50) | Villa & Apartment Cleanouts in Dubai — Dubai Junk Collection | Fine for "cleanouts". Add "house clearance" and "move-out", which UAE/UK expats use | **Villa & Apartment Cleanouts Dubai \| House Clearance** | Full villa and apartment cleanouts in Dubai: move-out, post-renovation and estate clearances in one visit. Furniture, appliances and junk removed at fixed prices. |
| 14 | /services/appliance-removal | 384 · 0.3% · 28.1 | appliance removal dubai (40, 22.4), appliance removal service (22), refrigerator removal near me (21), fridge removal services (19) | Appliance Removal in Dubai — Dubai Junk Collection | Position problem. The title should name fridge and AC | **Appliance Removal Dubai \| Old Fridge, Washer & AC Pickup** | Old appliance removal in Dubai: fridges, freezers, washers, dryers, ovens and split ACs collected the same day and recycled responsibly. Fixed, upfront prices. |
| 15 | /service-areas (index) | 340 · 0.6% · 14.9 | — | Junk Removal Service Areas in Dubai — All 49 Communities (≈57) | OK. Low priority | **Junk Removal Near Me in Dubai: All 49 Areas We Cover** | Find same-day junk removal in your Dubai community: Marina, JVC, Downtown, Palm, Arabian Ranches and 44 more. Fixed prices. WhatsApp a photo for a quote. |
| 16 | /blog (index) | 214 · 0% · 10.7 | — | Dubai Junk Removal & Decluttering Guides — Dubai Junk Collection Blog (69, truncated) | Too long | **How to Dispose of Anything in Dubai: Guides & Tips** | Step-by-step guides to disposing, donating and recycling household items in Dubai: furniture, appliances, e-waste, garden waste and more. Local rules explained. |
| 17 | /blog/hazardous-waste-disposal-dubai | 189 · 0.5% · 14.4 | dispose hazardous waste dubai (107, misspelt "wadte", pos 10.4) | Hazardous Waste Disposal Dubai: Safe Household Guide | OK. Name the items people actually hold | **How to Dispose of Hazardous Waste in Dubai (Household)** | How to dispose of household hazardous waste in Dubai: paint, batteries, chemicals, gas canisters and bulbs. What's banned from bins and where to take it. |
| 18 | /blog/bulky-waste-collection-dubai-municipality | 182 · 0% · 10.8 | dubai municipality bulky waste collection (5), dubai municipality junk collection (5) | Dubai Municipality Bulky Waste Collection: Rules & Guide (2026) | The description quotes a phone number (800900) that **must be re-verified** before it stays | **Dubai Municipality Bulky Waste Collection: How to Book (2026)** | How to book Dubai Municipality bulky waste collection for sofas, mattresses and appliances: who qualifies, how to request it, item limits and faster options. |
| 19 | /blog/how-to-dispose-of-garden-waste-in-dubai (non-www) | 240 · 0% · 8.6 | garden waste removal dubai (50, 10.5), green waste collection dubai (5) | How to Dispose of Garden Waste in Dubai: Palm Fronds & Green Waste (66, truncated) | **Cannibalises the service page (#7)** on a commercial head term, against the content-rules. Make it clearly informational and link to the service | **How to Dispose of Garden Waste in Dubai: Rules & Options** | What to do with grass, palm fronds, soil and branches in Dubai: what your bin takes, community green-waste rules, composting, and when to book a pickup. |
| 20 | /blog/what-to-do-with-palm-fronds-dubai | 180 · 0.6% · 9.4 | palm fronds (49, 7.9), palm frond removal (3) | What to Do with Palm Fronds in Dubai: Trimming & Disposal | Fine. Slightly more action-led | **Palm Fronds in Dubai: How to Cut, Bundle & Dispose of Them** | What to do with palm fronds in Dubai: how to trim and bundle them safely, whether they can be composted, and how villa owners get them collected. |
| 21 | /blog/how-to-dispose-of-a-garbage-disposal-unit-in-dubai | 164 · 0% · 8.0 | garbage disposal (24), disposal (6), dubai garbage disposal (5) | How to Dispose of a Garbage Disposal Unit in Dubai \| Guide | Ambiguous queries: "garbage disposal" in Dubai usually means *trash*. Make the sink unit explicit | **How to Remove & Dispose of a Sink Garbage Disposal in Dubai** | Replacing a kitchen sink garbage disposal in Dubai? How to cut the power, disconnect it, and recycle the motor as e-waste instead of the general bin. |

**Area pages** at positions 9–20 with 0% CTR: bluewaters-island 233, damac-hills 219, the-meadows 211, the-springs 202, nad-al-hamar 163, al-quoz 162. They share the template title `Junk Removal in {Area}, Dubai — Same-Day Pickup` (`src/app/service-areas/[slug]/page.tsx:23`). The title is fine. The low CTR is mostly position, so they belong in Step 1/content work rather than snippet changes. A template-level description that ends in a concrete hook ("Fixed price · WhatsApp a photo for a quote") is a cheap test.

### Step 2 takeaways
1. **Quick wins (★):** gym equipment (pos 4.2, 391 impressions, 0 clicks) and Wi-Fi router (pos 5.5). The title change alone should produce clicks.
2. **"Where to donate…" is the site's biggest untapped query family.** It covers furniture, household items, clothes, electronics and fitness equipment, about 1,900 impressions with almost no clicks. Titles should start with "Where to donate…".
3. **Intent mismatches:** the paper-shredder post is pulling "document shredding cost" traffic, and the garden-waste blog competes with the garden-waste service page. Fix with internal links and informational titles, not by chasing the query.
4. **Three titles exceed 60 characters** and get cut off in results: responsible-appliance (66), garden-waste blog (66) and the /blog index (69).

---

## Step 3 — Queries with impressions that no article targets directly (new article ideas)

Source: Performance → Queries, last 3 months. GSC shows the top 1,000 queries, and I reviewed the 303 with ≥5 impressions. I checked each against the 287 post slugs and titles in `src/config/blog.ts` and the keyword map in `keywords.md`.

**What I left out, and why:**
- **Commercial and local queries.** Examples: "junk removal dubai", "junk collection blue water island", "free junk removal damac hills", "appliance removal service", "stove removal near me", "office clearance dubai". Under the content-rules anti-cannibalization rule these belong to the homepage, service pages and area pages, never to blogs. Service-page gaps are listed separately at the end.
- **Queries an existing article already targets.** Examples: book recycling, document disposal, hazardous waste, palm fronds, luggage, curtains, security deposit. Where the existing page underperforms, that's a Step 1 or Step 2 fix, not a new article.
- **Noise.** Queries starting "context: location: united arab emirates…" are prompts generated by AI tools, not human searches (~45 impressions in total). Also excluded: queries naming other websites (`www.adnanseo.io`, `dubairecovery.vercel.app`) and one-word queries like "junk" or "disposal".

### New article ideas (ranked by total impressions)

| # | Proposed article (working title) | Intent | Queries it would capture (impr. · pos.) | Total impr. | Closest existing page and why it doesn't cover this | In `keywords.md`? |
|---|---|---|---|---|---|---|
| 1 | **Document Shredding Cost in Dubai: Prices, Options & Quotes** | Cost / I | cheap document shredding (217 · 11.7), document shredding cost (92 · 6.6), document shredding pricing (79 · 5.6), paper shredding near me (30 · 12.4), secure document disposal (19 · 11.9), document disposal (17), document destruction (16), document shredding quote (15 · 7.9), confidential document destruction (9), paper shredder rental (7), paper discard machine (7), document shredding (5) | **~513** | `how-to-dispose-of-old-documents-in-dubai` is a how-to, and `…office-paper-shredder…` is about binning the machine. Neither gives costs, yet Google already tests both for cost queries at positions 5–12 | No (new cluster) |
| 2 | **What to Do With Old School Books and Textbooks in Dubai** | Q | old school books donation in dubai (46 · 21.8), where to dispose old school books (12 · 8.4), old school books donation near me (6), plus Arabic "school book recycling Dubai" (إعادة تدوير الكتب المدرسية دبي, 10) and "societies that collect books from home Dubai" (جمعيات تاخذ الكتب من البيت دبي, 7) | **~81**, with seasonal peaks around June/July (end of school year) | `how-to-dispose-of-old-books-dubai` covers books in general and says outdated textbooks are "usually not wanted". There's no textbook-specific donation or resale route (school resale schemes, used-book buyers, paper recycling) | No |
| 3 | **Where to Recycle Batteries in Dubai (AA, Phone, Laptop & Car)** | Q / L | battery recycling (33 · **6.9**), proper disposal of household batteries in dubai uae (17 · 31.5), battery recycling dubai (5 · 16.4), plus a "household batteries" query already landing on the appliance post | **~55+** | Only `how-to-dispose-of-ups-and-backup-batteries-in-dubai` exists. Nothing covers everyday household, phone or car batteries, though Google ranks the site at ~7 for "battery recycling" | No |
| 4 | ~~New article~~ **Correction (Step 5): already exists as `how-to-dispose-of-old-furniture-in-dubai` (published 2026-09-07) but has never been indexed. Refresh it instead.** How to Dispose of Old Furniture in Dubai (hub) | Q | how to dispose old furniture in dubai (16 · 53.6), furniture disposal dubai (23 · 32.9, informational reading), unwanted furniture removal dubai (11), best place to sell old furniture in dubai (9 · 63.3), furniture removal charity (6) | **~65** | Planned in `keywords.md` **row 62 (Q, Blog Article) but never written.** Existing pages are narrower (sofa, sell vs donate, donate, can-you-throw-away). A hub would link them all and send commercial traffic on to `/services/furniture-removal` | **Yes, row 62, unwritten** |
| 5 | **Where to Donate Books in Dubai (Including Free Home Collection)** | Q | old books collection from home (93 · 9.2, 4 clicks), book collection from home (39 · 7.9, 7 clicks), where to give old books in dubai (36), donate books dubai (35 · 27.6), old books collection dubai (32), books collection from home (18), where to donate books in dubai (19 · 11.3), old book collection (16), book donation box near me (7), donate books (9), book donation (5), used books collection near me (5), plus Arabic "used book pickup" (استلام كتب مستعملة, 5) | **~320** | ⚠ The old-books article already ranks and gets clicks for these. **Default: expand old-books with a "Donation and home collection" section (Step 1 refresh).** Write a separate donation article only if, after the refresh, the old-books page still sits below position 8 for the "collection from home" queries | No |
| 6 | **Charity Shops & Donation Centres in Dubai: What Each Accepts** | Q / L | charity shops dubai (5 · 28.6), where to donate toys (5 · 7.2), where to donate camping gear (5 · 42.8), donation box near me (47 · 8.5), charity box near me (13), clothes donation box near me (8), clothes bank near me (7) | **~90** | Each "where to donate X" post covers one item. No page lists the donation centres themselves. Would become the hub for the "where to donate…" family flagged in Step 2 | Partly (row 202 "where to donate used items dubai") |
| 7 | **Recycling Centres in Dubai: Where to Take What** | I / L | recycling center dubai (5 · 56.8), dubai electronic disposal (21 · 36.0), electronic waste disposal (11 · 32.5) | **~37** | `how-to-recycle-in-dubai` (pos 21.7) explains *how*, not *where*. Planned in `keywords.md` **rows 94 and 210, unwritten** | **Yes, rows 94 + 210, unwritten** |
| 8 | **How to Securely Destroy a Hard Drive in Dubai** | Q | data destruction service (12 · 31.8), secure data destruction (12 · 72.3), hard drive destruction service uae (8 · 45.0), hard drive degausser rental (5 · 53.0) | **~37** | `data-safe-electronics-disposal-dubai` ranks at 34 and is broad. A hard-drive-specific how-to (wipe vs degauss vs shred, certificates) fits better | No |
| 9 | **Do Junk Removal Companies Need a Licence in Dubai? How to Check** | I | furniture removal license dubai (17 · 21.1) | **~17** | `how-to-choose-a-junk-removal-company-dubai` touches on this. `keywords.md` row 276 "licensed junk removal company dubai" is mapped to /about. A short explainer that links to /about builds E-E-A-T | Partly (row 276 → About) |
| 10 | **Move-In / Move-Out Inspection Checklist for Dubai Tenants** | I | check-in check-out inspection dubai (5 · 48.2), how do i get my security deposit back from the landlord? (7 · 86.0, already has an article that ranks poorly) | **~12** | `move-out-checklist-dubai-tenants` and `how-to-get-security-deposit-back-dubai` exist but neither targets the *inspection*. Low priority: better as a section added to the move-out checklist | No |

### Not article ideas, but worth noting
- **"Junk removal pricing" (85 impressions, pos 7.8) lands on the homepage, not on `dubai-junk-removal-cost-guide`** (pos 5.7, 70 impressions). The cost guide should be linked from the homepage's pricing copy so Google picks it for the pricing intent.
- **Service-page gaps (commercial, not blog):** "furniture dismantling service" (29 · 34.6) and "office dismantling" (24 · 28.4) have no matching copy on `/services/furniture-removal` or `/services/office-junk-removal`. "House clearance dubai" (25 · 44.7) is weak on `/services/villa-apartment-cleanouts`. "Enterprise junk removal" (51 · 7.9) lands on the homepage, so `/services/office-junk-removal` should mention enterprise/corporate clearance.
- **Arabic queries:** about 60 impressions of Arabic book-recycling and book-collection searches reach English pages. The site has no Arabic content, so this is a strategic decision rather than a quick fix.
- **Area-page demand is large but spread out:** "free junk collection/removal {area}", "collect my junk {area}", "take my junk {area}", "pick my junk {area}" for Blue Water Island, Springs, Meadows, Damac Hills, Palm Jumeirah, Emirates Hills, JBR and Marina, each with 10–35 impressions at positions 10–40. These are owned by the area pages and are an area-template content task, not blogs. Note that "free junk removal…" phrasing is common, and the area pages could address it (what's free vs paid, with a link to `free-vs-paid-junk-removal-dubai`).

### Step 3 takeaways
1. **The clearest new article is #1, document shredding cost** (~510 impressions). Google already tests the site for it at positions 5–12 with the wrong pages.
2. **Two planned-but-unwritten `keywords.md` targets now show real demand:** row 62 ("how to dispose of old furniture in Dubai", idea #4) and rows 94/210 ("recycling centres", idea #7).
3. **Battery recycling (#3)** ranks at ~7 with no dedicated page, so a dedicated article should win quickly.
4. **For book donation (#5), refresh the existing old-books article first.** Writing a new one would risk cannibalizing the site's best-performing page.

---

## Step 4 — Pages that lost the most clicks (last 3 months vs previous 3 months)

**Context first:** the site grew sharply. Clicks went from **47 to 347**, impressions from **11.2K to 24.8K**, CTR from 0.4% to 1.4%, and average position from 25.4 to 12.6. No page lost more than **3 clicks**, and only 10 pages lost any, about 14 clicks in total. At these volumes a 1–2 click change is mostly noise. The useful signal is the **impression and query changes** behind each loss, which I pulled per page from GSC.

| # | Page | Clicks (prev → now) | Impr. (prev → now) | Pos. (prev → now) | Likely reason |
|---|---|---|---|---|---|
| 1 | /services/furniture-removal | 3 → 0 | 1,023 → 506 | 53.2 → 30.1 | **Google stopped testing the page for sofa and couch long-tail queries.** Last period it got 50–75 impressions each for "furniture removal services", "sofa removal service", "couch junk removal", "sofa junk removal" and "sofa removal company". Those fell to 0–11, mostly at positions 40–60, where they were never going to earn clicks. Over the same period the sofa blog post (`where-to-dispose-old-sofa-in-dubai`) grew from 34 to 145 impressions, so some sofa intent shifted to the blog. The page's average position **improved**. The 3 old clicks came at ~pos 50 and were probably one-offs. **Fix:** add sofa/couch removal and dismantling copy to the service page, and link to it from the sofa post's CTA. |
| 2 | /services/mattress-bulky-item-removal | 2 → 0 | 15 → 17 | 55.7 → 21.9 | **Noise.** 2 clicks from 15 impressions (13% CTR) last period. The queries behind them are hidden by GSC's privacy filter, so they were probably branded or navigational. Mattress queries now go to the blog posts `how-to-dispose-of-a-mattress-in-dubai` and `mattress-disposal-cost-dubai`. The page's position improved a lot. |
| 3 | /blog/where-to-donate-furniture-dubai | 2 → 1 | **4,949 → 1,499** | 9.7 → 11.0 | **Cannibalised by a newer post, and losing position.** "Where to donate household items" fell from 1,911 to 127 impressions on this page, because Google moved that query to `what-to-do-with-unwanted-household-items-dubai` (published 2026-09-11), which now has 327–454 impressions for it. The main query "where to donate furniture" dropped from 2,973 to 835 impressions as position slipped from 8.5 to 10.4. That's consistent with the thin, unsourced content flagged in Step 1 losing to competitors with named charity lists. **This is the most important loss in the report. Clicks look flat, but its visibility fell 70%.** |
| 4 | /services/appliance-removal | 2 → 1 | 780 → 384 | 44.3 → 28.1 | **Same pattern as #1.** Long-tail tests dropped: "appliance removal service" 79→22, "junk appliance removal" 78→19, "refrigerator removal near me/service" ~72→17–21, "washing machine removal" 61→14. Several appliance blog posts published in Sep–Oct (old fridge, washing machine, responsible appliance disposal, etc.) now take the informational side. Position improved, so the 1-click change is noise. **Fix:** name fridge, washer and AC explicitly in the title and H1 (see Step 2) and add internal links from the appliance blog posts. |
| 5 | /services/garden-waste-removal | 5 → 4 | 641 → 657 | 41.8 → 21.4 | **Noise. The page actually improved:** "garden waste removal dubai" went from pos 23.7 to 16.1, with impressions up from 209 to 260. The previous period's extra click came from one-off queries ("soil removal", "garden removal service"). It's being held back by the blog post `how-to-dispose-of-garden-waste-in-dubai`, which competes for the same head term (Step 2, #19). |
| 6 | /blog/bulky-waste-collection-dubai-municipality | 1 → 0 | 41 → 182 | 14.7 → 10.8 | **Noise on a growing page.** Impressions are up 4× and position improved. Official Dubai Municipality pages likely dominate this SERP, so the post needs a stronger answer and an "updated" signal to win the click (Step 1: thin, no official source). |
| 7 | /blog/dubai-junk-removal-cost-guide | 1 → 0 | 68 → 70 | 8.3 → 5.7 | **Noise, plus a homepage overlap.** Position improved to 5.7, but "junk removal pricing" (85 impressions) lands on the homepage instead of this guide (Step 3). Link to the guide from the homepage pricing section. |
| 8 | /blog/how-to-get-rid-of-old-ac-unit-dubai | 1 → 0 | 1 → 3 (www) · 6 → 10 (non-www) | www 2 → 6.7 · non-www 6.3 → 16.1 | **Host split.** The article shows under both the www and non-www URLs, and the non-www copy slid from 6.3 to 16.1. Ranking signals are divided between two URLs (see Step 5). |
| 9 | /blog/how-to-dispose-of-a-mattress-in-dubai (non-www) | 1 → 0 | 18 → 15 | 9.8 → 16.2 | **Host shift, not a real loss.** The www version went from 0 to 1 click (11→68 impressions, pos 27.5 → 9.8). The click moved from one host to the other. |
| 10 | /service-areas/dubai-silicon-oasis (non-www) | 1 → 0 | 17 → 15 | 8.2 → 10.3 | **Host shift.** The www version grew from 17 to 40 impressions with position improving from 11.2 to 7.3. |

### Pages that lost impressions without losing clicks (early warnings)
| Page | Impr. (prev → now) | Pos. (prev → now) | Note |
|---|---|---|---|
| /service-areas (index) | 734 → 340 | 36.0 → 14.9 | Same "fewer long-tail tests, better position" pattern as the service pages. Not a concern. |
| /service-areas/bluewaters-island (non-www) | 119 → 0 | 12.3 → — | **Moved to www** (110 → 233 impressions). Host consolidation working in Google's favour. |
| /service-areas/the-lakes (www + non-www) | 28 + 56 → 2 + 1 | 73–74 → 3.5–11 | Was only ever shown at ~pos 74. Not a loss. |
| /service-areas/emirates-hills | 162 → 76 | 30.0 → 10.3 | Fewer deep impressions, much better position. Positive. |
| /services (index) | 260 → 178 | 66.7 → 24.5 | Same pattern. Positive. |
| /service-areas/green-community-village | 17 → 2 | 64.1 → 6.0 | Same pattern. |

### Step 4 takeaways
1. **The only real loss is `where-to-donate-furniture-dubai`.** Its visibility fell 70%, from cannibalisation by `what-to-do-with-unwanted-household-items-dubai` plus a slip on its main query. Fix: refresh with a named charity and pickup list and sources, retitle per Step 2, and make the two posts clearly distinct. Furniture-only donation should go to this post and general household items to the other, with links between them.
2. **The service-page "losses" are a healthy pattern.** Google tests the page less often for loosely related long-tail queries while its average position improves sharply. The click changes (1–3) are noise.
3. **Three of the ten "losses" are clicks moving between www and non-www versions of the same page.** That's a canonical/host issue to fix in Step 5, not a content problem.

---

## Step 5 — Indexing > Pages (not-indexed pages and Google's reasons)

Source: GSC → Indexing → Pages, all known pages, last updated 2026-12-18. Reviewed 2026-12-21 (read-only).
**Submitted sitemap in GSC:** `https://www.dubaijunkcollection.com/sitemap.xml`. It serves 353 URLs, all on the **non-www** host.

### Summary
| | Count |
|---|---|
| **Indexed** | **374** (314 www + 60 non-www duplicates) |
| **Not indexed** | **284** |
| Sitemap URLs indexed on at least one host | **315 of 353 (89%)** |
| Sitemap URLs **not indexed on any host** | **38** (listed below) |

### Google's reasons
| Reason | Source | Validation | Pages | What it means here |
|---|---|---|---|---|
| **Page with redirect** | Website | Not started | **198** | 196 are **non-www URLs** (the sitemap and canonical host) that 308-redirect to www. The other two are `http://dubaijunkcollection.com/` and an `http://www` URL. **Caused by the host conflict:** every sitemap URL and every canonical points at a redirect. Not a content problem. |
| **Discovered – currently not indexed** | Google systems | Not started | **83** | All 83 are **non-www** URLs: 60 blog posts, 16 area pages, 7 service/index pages. Google found them, mostly through the sitemap, but hasn't crawled them. For most, the **www** version is indexed. For the 38 below, **neither host is indexed.** |
| **Crawled – currently not indexed** | Google systems | **Failed** | 2 | `https://www.dubaijunkcollection.com/manifest.webmanifest` (correct: it shouldn't be indexed, so ignore it) and `https://dubaijunkcollection.com/service-areas/dubai-internet-city` (the www version is indexed, so harmless). The "Failed" status is from an earlier validation attempt. |
| **Not found (404)** | Website | Not started | 1 | `https://dubaijunkcollection.com/blog/how-to-dispose-of-old-cookware-in-dubai`. **This slug doesn't exist.** It's linked from the food-processor article (`src/config/blog.ts` ~line 16841, link text "cookware reuse and recycling") and listed in its `relatedSlugs` (~line 16851). The intended article is almost certainly `how-to-dispose-of-old-pots-and-pans-in-dubai`. **Fix:** change both references to that slug. |

### The 38 sitemap URLs not indexed on any host
| Group | Pages (publish date) | Likely reason | Action |
|---|---|---|---|
| **Brand new (Dec 14–21)** | outdoor-kitchen, commercial-laundry-machines, electric-toothbrushes-and-shavers (Track 93, Dec 20–21, on `origin/main` but not yet in this local checkout), interior-doors (Dec 19), shop-signboard (Dec 19), artwork-and-picture-frames (Dec 16), restaurant-furniture (Dec 15), exhibition-stands (Dec 14) | Normal. Under a week old, and the sitemap entry redirects, which slows discovery | None beyond the host fix. Request indexing for the newest 3 after deploy |
| **Nov 5–27 (4–7 weeks)** | office-paper-cutter (Nov 5), electric-pressure-cooker (Nov 10), office-desk-phones (Nov 12), induction-cooker (Nov 16), majlis-seating (Nov 16), hanging-egg-chair (Nov 17), drinks-trolley (Nov 20), office-projector-screen (Nov 25), office-network-switches (Nov 27), pressure-washer (Nov 27) | Low-demand item posts, mostly **4 sections and ~820–1,100 words**. Google hasn't prioritised crawling them yet, and the redirecting sitemap adds friction | Host fix first. Then add internal links from related indexed posts (e.g. induction-cooker from the cooker-hood and slow-cooker posts) |
| **October (2–3 months)** | old-luggage (Oct 2), garden-shed (Oct 2), old-paint (Oct 5), old-mobile-phones (Oct 9), air-purifier (Oct 10, **769 words**), table-and-floor-lamps (Oct 10, **846 words**), water-filter (Oct 14), grandfather-clock (Oct 26) | Air purifier and lamps are **thin**. Luggage, paint and mobile phones have real demand (Step 3: "where to donate luggage" got 31 impressions on another page) but no indexed page | Expand the air-purifier and lamps posts to ~1,200 words. Add internal links to luggage, paint and mobile phones from the clothes-donation, hazardous-waste and electronics posts |
| **⚠ Aug 31 – Sep 21 (3+ months, never indexed)** | villa-clearance-cost-dubai (Aug 31, 0 sources), **how-to-dispose-of-old-furniture-in-dubai** (Sep 7, 0 sources), decluttering-before-selling-your-home-dubai (Sep 15, 0 sources), sustainable-decluttering-tips-dubai (Sep 17), where-to-dispose-washing-machine-dubai (Sep 17), moving-house-junk-removal-dubai (Sep 18), garden-furniture (Sep 21) | **Probably judged as duplicates of stronger pages**, not just slow: old-furniture overlaps the sofa, donate-furniture, sell-vs-donate and can-you-throw-away posts. Washing machine overlaps the appliance posts. Moving-house overlaps junk-removal-after-moving and declutter-before-moving. Villa-clearance-cost overlaps the cost guide | Give each a clearly distinct angle and add sources, then link to it from the overlapping posts. **Correction to Step 3 / plan Day 23:** the "old furniture hub" (idea #4) **already exists** as `how-to-dispose-of-old-furniture-in-dubai`, but it isn't indexed. Day 23 becomes *refresh and promote that post*, not *write a new one* |
| **Area pages** | dubai-motor-city, jumeirah-golf-estates, serena, jumeirah-beach-residence, al-barsha | Template pages with less unique copy than the indexed areas. JBR and Motor City are high-demand communities | Add community-specific content in `src/config/areaDetails.ts` (as in plan Day 19) |

Also: `/blog/how-to-dispose-of-office-fire-extinguishers-in-dubai` is indexed **only on the non-www host**.

### The host question: a trade-off to decide
Google has currently indexed the **www** host for 314 pages and the non-www host for only 1 page on its own (plus 60 duplicates). The site's chosen main URL is **non-www** (sitemap, canonicals, `site.url`). Either option ends the conflict:
- **A. Keep non-www as main (current decision):** flip hosting so www → apex. Code and sitemap are already correct. Google will re-canonicalise ~315 pages from www to non-www. Expect **2–6 weeks of ranking and impression fluctuation** while it swaps.
- **B. Switch main to www:** change `site.url` to `https://www.dubaijunkcollection.com` (one line). Hosting stays as it is. Matches what Google has already indexed, so there's **almost no churn**.

Both are valid. B is the lower-risk path in the short term. A is fine if non-www matters for branding or other reasons.

### Decision and verification (2026-12-21)
- **Owner chose B (www).** `site.url` changed to `https://www.dubaijunkcollection.com`. The build confirms www canonicals, sitemap and OG URLs.
- **GSC URL Inspection, `/blog/how-to-dispose-of-old-books-dubai`:**
  - www: **"URL is on Google"**, last crawled 2026-12-07. Google-selected canonical = the inspected www URL. User-declared canonical was non-www (the old code), and Google ignored it.
  - non-www: **"URL is not on Google: Page with redirect"**. Referring pages include the www page, the www sitemap and `https://adnanseo.vercel.app/...`.
- `adnanseo.vercel.app` serves the site with 200 (duplicate), with a canonical tag that will point to www after deploy. Optional: redirect it to www in Vercel.
- The broken old-cookware link was fixed (both references now point to `how-to-dispose-of-old-pots-and-pans-in-dubai`).

### Step 5 takeaways
1. **The host conflict is the main indexing issue.** It accounts for all 198 "page with redirect" URLs, all 83 "discovered" URLs, and the duplicate non-www indexing. One fix (hosting or `site.url`) resolves it.
2. **89% of sitemap pages are indexed.** Of the 38 that aren't, 8 are under a week old (normal), 10 are from November, and **7 from early September have never been indexed**. Those 7 need distinct angles, not just time.
3. **One broken internal link** (old-cookware → 404). Easy fix.
4. **Correction to the plan:** the old-furniture hub already exists. Day 23 changes to refreshing it.
