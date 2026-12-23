# 30-Day SEO Plan — dubaijunkcollection.com (v2: 2 new articles + 2 refreshes per day)

Based on `gsc-review/findings.md` (GSC data 2026-09-20 → 2026-12-19 vs the previous 3 months, plus the indexing review).
**Start:** Day 1 = 2026-12-22 · **End:** Day 30 = 2027-01-20 · **Output:** 60 new articles + 60 refreshes.

---

## ✅ Already done (2026-12-21, commit `5a4285c`, pushed)
- Main host set to **www**: `site.url = https://www.dubaijunkcollection.com`. Canonicals, sitemap, robots and JSON-LD now match the live host and Google's selected canonical.
- In-article links to our own domain render as relative paths.
- New SEO titles and descriptions for 14 low-CTR posts, the homepage, the blog index and the service-areas index. Optional `seoTitle` added for services, with 4 service titles set.
- Gym-equipment donation section, shredder → documents link, garden-waste → service link (`modifiedAt` 2026-12-21).
- Homepage pricing FAQ → cost guide link. Broken old-cookware link fixed.

## 🔲 Do once, right after the deploy (you, in Search Console)
1. Check: view the source of any article. The canonical should be `https://www.dubaijunkcollection.com/...`.
2. Sitemaps → resubmit `https://www.dubaijunkcollection.com/sitemap.xml`.
3. Indexing → Pages → "Page with redirect" → **Validate fix**.
4. URL Inspection → **Request indexing** for `/`, `/blog/how-to-dispose-of-old-books-dubai`, `/blog/where-to-donate-furniture-dubai`, and the 3 Track 93 posts (outdoor kitchen, electric toothbrushes and shavers, commercial laundry machines).
5. Optional: Vercel → Domains → redirect `adnanseo.vercel.app` → `www.dubaijunkcollection.com` (308).

---

## Daily rules (apply to every day)

**New articles (2/day)**
- Follow `content-rules.md`: a 40–55 word direct answer under each question H2, ≥2 `sources`, 4–5 FAQs, `relatedSlugs`, a CTA, and **~1,200+ words with 6 sections and 1 table**. Avoid the 4-section / ~850-word format: those posts are the ones Google isn't indexing (findings Step 5).
- **Exactly 2 images** (1 cover + 1 in-body) per `image-standards.md`.
- **Both articles of a day share one `publishedAt`** (the day written).
- Add the keyword row to `keywords.md` and the batch entry to `roadmap.md` (continue from B291 / Batch 91).
- Each new article gets **2 internal links in from existing indexed posts** (listed per day). Add them in the same commit.
- No commercial head terms in titles (anti-cannibalisation).

**Refreshes (2/day)**
- Set `modifiedAt` to the refresh date. **Never change `publishedAt`.**
- Add ≥2 `sources` where there are none. Re-verify every AED figure and every rule or phone number.
- Bring thin posts up to **≥1,200 words, 6 sections, 1 table, 4+ FAQs**.
- Add **2 internal links in** from related indexed posts.
- For posts that have **never been indexed** (marked 🔴), after deploy: **GSC → URL Inspection → Request indexing** (you).

**Every day:** run `npm run lint` and `npm run build`, make one commit ("Day N: B### – B### + refreshes"), and push. No force-push.

---

## Week 1 (Days 1–7): Search Console demand topics + highest-impact refreshes

| Day | Date | 🆕 New article 1 | 🆕 New article 2 | 🔄 Refresh 1 | 🔄 Refresh 2 |
|---|---|---|---|---|---|
| 1 ✅ | 2026-12-22 | **`where-to-recycle-batteries-in-dubai`**: "Where to Recycle Batteries in Dubai (AA, Phone, Laptop & Car)". Targets "battery recycling" (already pos 6.9), "household batteries disposal uae". Links in: UPS batteries, hazardous waste | **`what-to-do-with-old-school-books-dubai`**: "What to Do With Old School Books and Textbooks in Dubai". Targets "old school books donation in dubai" (46) and Arabic school-book queries. Links in: old books, school furniture | **`how-to-dispose-of-old-books-dubai`** (2,813 impr., pos 9.4, 935 words): add an H2 "Where can you donate books in Dubai, and who collects from home?" with a donation/resale/collection table, link to the new school-books post, 6 FAQs, ~1,500 words | **`where-to-donate-furniture-dubai`** (impressions −70%): add a named charity/pickup table (accepts / condition / free pickup / how to book), trim general "household items" text and link it to the unwanted-items post, ≥2 sources |
| 2 ✅ | 2026-12-23 | **`charity-shops-and-donation-centres-dubai`**: "Charity Shops & Donation Centres in Dubai: What Each Accepts". Hub for the "where to donate…" family. Links in: donate furniture, donate clothes | **`recycling-centres-in-dubai`**: "Recycling Centres in Dubai: Where to Take What" (`keywords.md` rows 94 + 210). A table by material. Links in: how to recycle, recycle electronics | **`what-to-do-with-unwanted-household-items-dubai`**: first H2 "Where can you donate household items in Dubai?" (40–55 words, targets 454 impr.), link to the charity hub, verify 4 AED figures, ≥2 sources | **`where-to-donate-clothes-in-dubai`**: add an H2 "Where are clothes donation boxes in Dubai?" ("donation box near me", 47), FAQs on shoes, bags and **luggage** (31), link to the charity hub |
| 3 | 2026-12-24 | **`how-to-destroy-a-hard-drive-securely-dubai`**: "How to Securely Destroy a Hard Drive in Dubai" (wipe vs degauss vs shred, certificates). Links in: data-safe electronics, old laptop | **`do-junk-removal-companies-need-a-licence-dubai`**: "Do Junk Removal Companies Need a Licence in Dubai? How to Check". Links to /about. Links in: how to choose a company, free vs paid | **`how-to-dispose-of-old-documents-in-dubai`**: add an H2 "How much does document shredding cost in Dubai?" with a cost table, plus "Cheap ways to shred documents" (targets ~510 impr. of shredding-cost queries). Link to the hard-drive post | **`where-to-recycle-electronics-in-dubai`**: a named drop-off/collection list, an H2 "Where to donate working electronics" (53), links to the batteries and recycling-centres posts |
| 4 | 2026-12-25 | **`where-to-sell-used-furniture-in-dubai`**: "Where to Sell Used Furniture in Dubai: Platforms, Prices & Tips" ("best place to sell old furniture in dubai"). Links in: sell vs donate, old sofa | **`how-to-dispose-of-expired-medicines-in-dubai`**: "How to Dispose of Expired Medicines in Dubai" (pharmacy take-back, sharps). Links in: hazardous waste, baby items | **`how-to-dispose-of-ups-and-backup-batteries-in-dubai`** (935 words, 4 sections): a battery-type table and 2 new sections, link to the new batteries post | 🔴 **`how-to-dispose-of-old-furniture-in-dubai`** (never indexed since Sep 7, 0 sources): reposition as the hub, "every option compared", with a comparison table, sources, links to the sell-used / donate / sofa posts and one link to `/services/furniture-removal` |
| 5 | 2026-12-26 | **`office-clearance-cost-dubai`**: "Office Clearance Cost in Dubai: Price Factors & Examples". Links in: how to clear an office, office relocation | **`garden-waste-removal-cost-dubai`**: "Garden Waste Removal Cost in Dubai (Palm Fronds, Soil, Clippings)". Links in: garden waste, palm fronds | **`how-to-dispose-of-an-office-paper-shredder-in-dubai`** (870 words): a shredder-type → route table, an H2 on rental/lease returns, ~1,200 words | **`bulky-waste-collection-dubai-municipality`**: cite the official DM page (800900 / WhatsApp / app verified 2026-12-21), a "Municipality vs private" table, 2026 update |
| 6 | 2026-12-27 | **`appliance-removal-cost-dubai`**: "Appliance Removal Cost in Dubai: Fridge, Washer & AC". Links in: old fridge, responsible appliance disposal | **`skip-hire-cost-dubai`**: "Skip Hire Cost in Dubai: Sizes, Permits & Alternatives". Links in: junk removal vs skip hire, construction waste | **`how-to-dispose-of-garden-waste-in-dubai`**: re-verify 8 AED figures, ≥2 sources, an H2 "What can go in the green-waste bin?", link to the garden-waste cost post | **`what-to-do-with-palm-fronds-dubai`**: verify 3 AED figures, an H2 "Can palm fronds be composted?", link to the garden-waste cost post |
| 7 | 2026-12-28 | **`construction-waste-removal-cost-dubai`**: "Construction Waste Removal Cost in Dubai". Links in: construction waste, renovation cleanup checklist | **`warehouse-clearance-cost-dubai`**: "Warehouse Clearance Cost in Dubai". Links in: how to clear a warehouse, wooden pallets | **`how-to-dispose-of-construction-waste-dubai`**: re-verify 6 AED figures, cite official C&D waste rules, link to the new cost post | 🔴 **`villa-clearance-cost-dubai`** (never indexed): a distinct angle from the general cost guide (villa sizes, maid's room, garage, garden), sources, a link from the cost guide |

## Week 2 (Days 8–14): problem-led articles + cluster refreshes

| Day | Date | 🆕 New article 1 | 🆕 New article 2 | 🔄 Refresh 1 | 🔄 Refresh 2 |
|---|---|---|---|---|---|
| 8 | 2026-12-29 | **`how-to-recycle-old-clothes-in-dubai`**: "How to Recycle Old Clothes That Can't Be Donated" (textile recycling, not donation). Links in: donate clothes, old pillows and duvets | **`how-to-dispose-of-bed-bug-infested-furniture-dubai`**: "How to Dispose of Bed-Bug Infested Furniture in Dubai". Links in: mattress, bed frame | **`how-to-dispose-of-old-wardrobe-dubai`** (989 words, 4 sections): sliding/built-in dismantling, sell vs donate, a routes table | **`where-does-junk-go-after-removal-dubai`**: replace the 2017 data, ≥2 sources, link to recycling centres |
| 9 | 2026-12-30 | **`how-to-dispose-of-flood-damaged-furniture-dubai`**: "How to Dispose of Flood-Damaged Furniture in Dubai" (DM WhatsApp service, insurance photos). Links in: bulky waste, mattress | **`how-to-dispose-of-shopping-trolleys-in-dubai`**: "How to Dispose of Shopping Trolleys in Dubai" ("shopping cart collection services", 12). Links in: retail display cases, warehouse clearance | **`free-vs-paid-junk-removal-dubai`**: verify 4 AED figures, sources, an H2 "What 'free junk collection' really means" | **`hazardous-waste-disposal-dubai`**: a household-item table, links to the expired-medicines and batteries posts |
| 10 | 2026-12-31 | **`how-to-dispose-of-used-cooking-oil-in-dubai`** (household). Links in: commercial kitchen appliances, deep fryer | **`how-to-dispose-of-a-kayak-or-paddle-board-in-dubai`** (villa). Links in: old camping gear, outdoor play equipment | **`responsible-appliance-disposal-dubai`**: update the 2018/2019/2024 references, add washer/fridge/AC H2s matching the new title, link to the appliance cost post | 🔴 **`where-to-dispose-washing-machine-dubai`** (never indexed): a distinct angle (front vs top loader, drum weight, building lifts), and a link from responsible-appliance |
| 11 | 2027-01-01 | **`how-to-dispose-of-office-carpet-tiles-in-dubai`** (commercial). Links in: old carpet, office cubicles | **`how-to-dispose-of-an-old-water-heater-in-dubai`** (household). Links in: old bathtub, shower enclosure | **`where-to-dispose-old-sofa-in-dubai`**: ≥2 sources, CTA to `/services/furniture-removal` ("sofa removal in Dubai"), link to sell-used furniture | **`how-to-dispose-of-a-mattress-in-dubai`**: ≥2 sources, links to mattress cost and bed bugs |
| 12 | 2027-01-02 | **`how-to-dispose-of-a-generator-in-dubai`** (villa). Links in: pressure washer, lawn mower | **`how-to-dispose-of-dental-clinic-equipment-in-dubai`** (commercial). Links in: medical clinic furniture, salon equipment | **`free-furniture-removal-dubai`**: a free vs paid options table, sources | **`can-you-throw-away-furniture-in-dubai`**: link to the old-furniture hub and the sell-used post |
| 13 | 2027-01-03 | **`how-to-dispose-of-an-old-toilet-in-dubai`** (household). Links in: bathroom vanity unit, renovation cleanup checklist | **`how-to-dispose-of-a-garage-door-in-dubai`** (villa). Links in: garage clearance, interior doors | **`office-relocation-junk-removal-dubai`**: sources, a pre-move clearance timeline table, link to office clearance cost | 🔴 **`decluttering-before-selling-your-home-dubai`** (never indexed): a distinct angle (staging for viewings, photo-ready rooms), sources |
| 14 | 2027-01-04 | **`how-to-dispose-of-a-commercial-espresso-machine-in-dubai`** (commercial). Links in: coffee machine, commercial kitchen appliances | **`how-to-dispose-of-an-old-kitchen-sink-in-dubai`** (household). Links in: kitchen cabinets, garbage disposal unit | 🔴 **`moving-house-junk-removal-dubai`** (never indexed): differentiate from junk-removal-after-moving and declutter-before-moving (moving-day logistics), cross-link all three | 🔴 **`sustainable-decluttering-tips-dubai`** (never indexed): a distinct angle (reuse and recycling routes by material), link to recycling centres |

## Week 3 (Days 15–21): items + service, home and area pages

| Day | Date | 🆕 New article 1 | 🆕 New article 2 | 🔄 Refresh 1 | 🔄 Refresh 2 |
|---|---|---|---|---|---|
| 15 | 2027-01-05 | **`how-to-dispose-of-a-pool-cover-in-dubai`** (villa). Links in: pool pump, inflatable pool | **`how-to-dispose-of-office-ceiling-tiles-in-dubai`** (commercial). Links in: office acoustic panels, raised access flooring | 🔴 **`how-to-dispose-of-garden-furniture-in-dubai`** (never indexed): a distinct angle (rattan/teak/aluminium materials), link from the old-furniture hub | **`how-to-dispose-of-a-garbage-disposal-unit-in-dubai`**: a unit-type table, clarify in the intro that it's the sink unit |
| 16 | 2027-01-06 | **`how-to-dispose-of-old-window-blinds-in-dubai`** (household). Links in: old curtains, interior doors | **`how-to-dispose-of-patio-umbrellas-in-dubai`** (villa). Links in: garden furniture, patio heater | **`how-to-dispose-of-old-car-tyres-in-dubai`**: a tyre-type table, sources | **`how-to-dispose-of-an-office-chair-in-dubai`**: link to office clearance cost and the gaming-chair post (Day 19) |
| 17 | 2027-01-07 | **`how-to-dispose-of-warehouse-racking-in-dubai`** (commercial). Links in: how to clear a warehouse, warehouse clearance cost | **`how-to-dispose-of-old-shoes-in-dubai`** (household). Links in: donate clothes, shoe rack | **`/services/furniture-removal`** (`src/config/services.ts`): sofa/couch removal and **dismantling** copy ("furniture dismantling service", 29) | **`/services/appliance-removal`**: named sub-sections for fridge/freezer, washer/dryer, stove/oven and split AC |
| 18 | 2027-01-08 | **`how-to-dispose-of-a-pergola-in-dubai`** (villa). Links in: gazebo, car parking shade | **`how-to-dispose-of-a-walk-in-cold-room-in-dubai`** (commercial). Links in: chest freezer, commercial kitchen appliances | **`/services/office-junk-removal`**: an enterprise/corporate clearance paragraph and office dismantling ("enterprise junk removal", 51; "office dismantling", 24) | **`/services/villa-apartment-cleanouts`**: a "house clearance" paragraph ("house clearance dubai", 25) |
| 19 | 2027-01-09 | **`how-to-dispose-of-a-gaming-chair-in-dubai`** (household). Links in: office chair, games console | **`how-to-dispose-of-a-garden-swing-or-hammock-in-dubai`** (villa). Links in: outdoor play equipment, hanging egg chair | **Homepage `src/app/page.tsx`**: a "junk collection" section and a hire/booking block ("junk collection dubai" 380, "hire junk removal" 231, "buy junk removal" 562) | **`/about`**: licensing and insurance credentials (supports the Day 3 licence post), founding year |
| 20 | 2027-01-10 | **`how-to-dispose-of-call-centre-headsets-in-dubai`** (commercial). Links in: office desk phones, office computer peripherals | **`how-to-dispose-of-old-glasses-and-sunglasses-in-dubai`** (household). Links in: charity hub, old mobile phones | **Area pages: bluewaters-island + damac-hills** (`src/config/areaDetails.ts`): community-specific access, parking and building-rule notes. Template FAQ "Is junk collection free in {Area}?" → free-vs-paid | **Area pages: the-meadows + the-springs**: same treatment |
| 21 | 2027-01-11 | **`how-to-dispose-of-a-villa-gate-in-dubai`** (villa). Links in: garden fencing, garage door | **`how-to-dispose-of-roll-up-banners-and-event-signage-in-dubai`** (commercial). Links in: exhibition stands, shop signboard | 🔴 **Area pages: jumeirah-beach-residence + dubai-motor-city** (never indexed): unique community copy, then request indexing | 🔴 **Area pages: jumeirah-golf-estates + serena + al-barsha** (never indexed): unique community copy, then request indexing |

## Week 4+ (Days 22–30): items + October/November unindexed posts

October and November refreshes 🔴 all share one brief: expand to **≥1,200 words / 6 sections / 1 table / 4+ FAQs**, add ≥2 sources, add 2 internal links in, set `modifiedAt`, then request indexing.

| Day | Date | 🆕 New article 1 | 🆕 New article 2 | 🔄 Refresh 1 | 🔄 Refresh 2 |
|---|---|---|---|---|---|
| 22 | 2027-01-12 | **`how-to-dispose-of-old-aluminium-windows-in-dubai`** (household). Links in: interior doors, large mirror glass | **`how-to-dispose-of-an-arcade-machine-in-dubai`** (commercial). Links in: games console, vending machine | 🔴 **`how-to-dispose-of-old-luggage-in-dubai`**: + a "where to donate luggage" H2 (31 impr.) | 🔴 **`how-to-dispose-of-old-paint-in-dubai`**: link from hazardous waste |
| 23 | 2027-01-13 | **`how-to-dispose-of-old-garden-tools-in-dubai`** (villa). Links in: old power tools, lawn mower | **`how-to-dispose-of-office-desktop-computers-in-dubai`** (commercial). Links in: office monitors, hard-drive destruction | 🔴 **`how-to-dispose-of-old-mobile-phones-in-dubai`**: link from recycle electronics | 🔴 **`how-to-dispose-of-a-garden-shed-in-dubai`**: link from garage clearance |
| 24 | 2027-01-14 | **`how-to-dispose-of-a-humidifier-in-dubai`** (household). Links in: dehumidifier, air purifier | **`how-to-dispose-of-garden-statues-and-ornaments-in-dubai`** (villa). Links in: garden fountain, plant pots | 🔴 **`how-to-dispose-of-an-air-purifier-in-dubai`** (769 words): expand | 🔴 **`how-to-dispose-of-old-table-and-floor-lamps-in-dubai`** (846 words): expand |
| 25 | 2027-01-15 | **`how-to-dispose-of-office-sofas-and-breakout-furniture-in-dubai`** (commercial). Links in: reception desk, office cubicles | **`how-to-dispose-of-old-towels-and-bed-linen-in-dubai`** (household, "used bedding"). Links in: old pillows and duvets, recycle old clothes | 🔴 **`how-to-dispose-of-a-water-filter-in-dubai`** | 🔴 **`how-to-dispose-of-a-grandfather-clock-in-dubai`** |
| 26 | 2027-01-16 | **`how-to-dispose-of-a-basketball-hoop-in-dubai`** (villa). Links in: outdoor play equipment, trampoline | **`how-to-dispose-of-laboratory-equipment-in-dubai`** (commercial). Links in: school furniture, medical clinic furniture | 🔴 **`how-to-dispose-of-an-office-paper-cutter-in-dubai`** | 🔴 **`how-to-dispose-of-an-electric-pressure-cooker-in-dubai`** |
| 27 | 2027-01-17 | **`how-to-dispose-of-laminate-flooring-in-dubai`** (household). Links in: old carpet, renovation cleanup checklist | **`how-to-dispose-of-old-villa-shutters-in-dubai`** (villa). Links in: villa gate, garage door | 🔴 **`how-to-dispose-of-office-desk-phones-in-dubai`** | 🔴 **`how-to-dispose-of-an-induction-cooker-in-dubai`**: link from cooker hood |
| 28 | 2027-01-18 | **`how-to-dispose-of-nursery-and-daycare-furniture-in-dubai`** (commercial). Links in: school furniture, baby items | **`how-to-dispose-of-a-clothes-drying-rack-in-dubai`** (household). Links in: old ironing board, tumble dryer | 🔴 **`how-to-dispose-of-majlis-seating-in-dubai`** | 🔴 **`how-to-dispose-of-a-hanging-egg-chair-in-dubai`** |
| 29 | 2027-01-19 | **`how-to-dispose-of-artificial-plants-in-dubai`** (villa/household). Links in: plant stand, office plants and planters | **`how-to-dispose-of-old-sports-equipment-in-dubai`** (household hub: rackets, balls, helmets). Links in: golf clubs, old bicycle | 🔴 **`how-to-dispose-of-a-drinks-trolley-in-dubai`** | 🔴 **`how-to-dispose-of-an-office-projector-screen-in-dubai`** |
| 30 | 2027-01-20 | **`how-to-dispose-of-smart-home-devices-in-dubai`** (household: hubs, smart speakers, cameras, data reset). Links in: CCTV system, Wi-Fi router | **`how-to-dispose-of-a-photo-booth-or-kiosk-display-in-dubai`** → *swap for any higher-demand topic GSC surfaces by then* (commercial). Links in: office kiosks, interactive display | 🔴 **`how-to-dispose-of-office-network-switches-in-dubai`** | 🔴 **`how-to-dispose-of-a-pressure-washer-in-dubai`** |

---

## Checkpoints
- **Day 7 and Day 14 (you, read-only in GSC):** Indexing → Pages. Is "Page with redirect" falling? Are 🔴 refreshed posts moving to "Indexed"?
- **Day 21:** Performance → Pages (last 28 days). Compare the Week 1 retitled pages (gym, Wi-Fi router, donate cluster, homepage) against the CTRs in findings Step 2.
- **Day 30:** full re-run of findings Steps 1–5 to build the next 30-day plan. Swap any remaining low-demand item topics for queries GSC surfaces.

## Totals
- **60 new articles:** 6 GSC-demand topics, 2 sell/medicine topics, 6 cost guides, 4 problem-led topics, and 42 villa/household/commercial items.
- **60 refreshes:** 32 blog posts from findings Steps 1–2 (including 7 never-indexed September posts), 10 service/home/about/area units, and 18 never-indexed October/November posts.
- **About 120 internal links added** (2 in per new article) plus refresh cross-links.
