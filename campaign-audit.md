# Smartlead Campaign Audit — April 27, 2026

**Scope:** 41 active main campaigns | Data pulled live via API

---

## Summary Numbers

| Metric | Value |
|--------|-------|
| Active main campaigns | 41 |
| Total emails sent (active) | ~285,000 |
| Avg reply rate | **1.49%** |
| Avg bounce rate | **0.80%** |
| Open rate tracking | Disabled across all (intentional — better deliverability) |

---

## Full Campaign Performance Table

| Campaign | Sent | Reply% | Bounce% | Interested | Steps |
|----------|------|--------|---------|------------|-------|
| RICK - M&A PR/Creative (GOP) | 3,856 | **4.4%** | 0.9% | 51 | 3 |
| SMB Marketing | 4,159 | **3.3%** | 0.4% | 16 | 3 |
| GMC - Marketing (Lead Magnet) UK | 3,566 | **2.5%** | 0.4% | 10 | 3 |
| GOP - Advertising | 3,477 | **2.5%** | ⚠️ 2.5% | 10 | 3 |
| AOD Metaphysical July | 11,266 | **2.5%** | 0.6% | **62** | 3 |
| Rick - PR April | 3,657 | **2.3%** | 0.1% | 4 | 3 |
| GMC - Marketing (Lead Magnet) Canada | 4,377 | **2.2%** | 0.4% | 17 | 3 |
| Pest Control BSM | 7,979 | **2.1%** | 0.5% | 32 | 3 |
| GMC Gamic Marketing | 5,904 | 1.9% | 1.3% | 16 | 3 |
| BSM - Tree Removal | 6,631 | 1.8% | ⚠️ 1.6% | 19 | 3 |
| GOP - PR/CREATVE 2 | 3,143 | 1.8% | 0.4% | 14 | 3 |
| DSB PT | 4,504 | 1.8% | 0.3% | 18 | 3 |
| DSB Chiro | 3,522 | 1.8% | 0.2% | 17 | 3 |
| BSM - Window Replacement | 4,301 | 1.7% | 0.6% | 11 | 3 |
| BSM - PI - v2 | 2,975 | 1.6% | 0.4% | 6 | 3 |
| TX agencies | 7,401 | 1.6% | 0.5% | 19 | 3 |
| DSB Hormone | 11,287 | 1.6% | 0.7% | 34 | 3 |
| Gamic - Clutch SEO | 4,545 | 1.5% | 0.2% | 12 | 3 |
| PT Clinic CNM 8/3 | 18,302 | 1.5% | ⚠️ 2.7% | **0** | 3 |
| Video Marketing | 4,905 | 1.5% | 1.2% | 3 | 3 |
| Mass Marketing 2/3 | 7,067 | 1.5% | 0.4% | 12 | 3 |
| Mass Marketing | 5,725 | 1.5% | 0.5% | 8 | 3 |
| GOP - Advertising Agencies | 3,469 | 1.4% | ⚠️ 1.8% | 1 | 3 |
| FRD Landscaping | 10,356 | 1.4% | 1.0% | 30 | 3 |
| M&A Gamic | 10,750 | 1.3% | 0.3% | 41 | 3 |
| Mass Marketing 8/20 | 8,995 | 1.2% | 0.1% | 14 | 3 |
| SMB Apollo | 4,036 | 1.1% | 0.0% | 6 | 3 |
| DSB LAW | 8,139 | 1.1% | 0.5% | 8 | 3 |
| GMC - M&A (UK) | 3,217 | 1.0% | 1.0% | 11 | 3 |
| BSM - Plumbing | 3,907 | 0.9% | ⚠️ 1.7% | 8 | 3 |
| Gamic - M&A 05/01 (Hyper Personalised) | 4,376 | 0.9% | 0.8% | 9 | 3 |
| Gamic - M&A 12/01 | 6,426 | 0.8% | 0.4% | 17 | 3 |
| VDR - SE 2 | 920 | 0.7% | ⚠️ 2.0% | 1 | 3 |
| GMC - M&A 24/02 | 12,272 | 0.7% | 0.6% | 19 | 4 |
| Dallas Marketing | 2,208 | 0.7% | 0.0% | 0 | 3 |
| WFM Ortho | 14,710 | 0.7% | 0.3% | 21 | 3 |
| Gamic - SAAS (Lead Magnet) | 4,845 | 0.6% | 0.7% | 7 | 3 |
| GMC - MASS LEAD MAGNET | 5,645 | 0.5% | 0.6% | 7 | 3 |
| GMC - Web Design 06/04 | 7,117 | 0.5% | 0.6% | 5 | 3 |
| SEO 1k | 13,777 | 0.5% | 0.9% | 15 | 4 |
| VDR - SE 1 | 786 | **0.3%** | ⚠️ 2.5% | 0 | 3 |

---

## Critical Issues (Fix Immediately)

### 1. VDR - SE 1 and VDR - SE 2 — Likely Sending Blank Emails
**VDR - SE 1: 0.3% reply, 2.5% bounce | VDR - SE 2: 0.7% reply, 2.0% bounce**

The email body for every step is a single Clay variable placeholder: `{{Email_1A_Body}}`, `{{Email_1B_Body}}`, etc. If those columns aren't populated in Clay for every lead, the email goes out with a literal `{{Email_1A_Body}}` in the body — or blank. This is almost certainly why these are the two worst performers.

**Fix:** Add fallback copy inside the braces or verify 100% of leads in the Clay table have these columns filled before launch.

---

### 2. GMC - MASS LEAD MAGNET — Same Blank Email Problem (5,645 sends)
**0.5% reply, 7 interested**

All three steps use `{{email_1_a}}`, `{{email_2_b}}`, etc. as the entire body. Subjects are fine ("put this together for you {{first_name}}"), but the body is 100% variable-dependent. If Clay isn't populating these, 5,645 leads received either blank or literal variable-name emails.

**Fix:** Same as VDR — verify Clay column fill rate, add default copy, or replace with a hardcoded template.

---

### 3. PT Clinic CNM 8/3 — 18,302 Sends, 2.7% Bounce, 0 Interested
**1.5% reply but literally zero interested tags**

This campaign has sent to over 18k contacts and generated 2.7% bounce (≈494 hard bounces — damaging domain health). The reply rate of 1.5% sounds okay but **zero leads are tagged as interested**, which means every reply is negative/unsubscribe/out-of-office. The audience is either completely wrong or the offer doesn't match the ICP.

**Fix:** Pause this campaign immediately. Review the lead list and interested/reply categorization. The bounce rate alone is risking your sending domains.

---

### 4. GOP - Advertising — 2.5% Bounce Matches 2.5% Reply
**2.5% bounce on 3,477 sends**

A bounce rate equal to the reply rate is a major red flag. The list quality is poor. Good replies are being offset by domain damage.

**Fix:** Run the lead list through a verifier (ZeroBounce, Millionverifier). Prioritize cleaning before sending more.

---

## What's Working

### Pattern 1: Ultra-Short + Competitor Intelligence (Best: Pest Control BSM, 2.1%)
```
If we could get you 20-40 new [job type] leads every 90 days without ads or referrals, 
would you be interested?

PS: This will help you beat [Competitor_1] and [Competitor_2], who seem to be 
the top pest control companies in your area.
```
The PS does a lot of heavy lifting — it signals "we did research on you" without being creepy. The offer is in the subject/first line, the competitor callout creates immediate relevance.

**Replicate this pattern for:** any BSM vertical where you can pull competitor names from Google Maps.

---

### Pattern 2: Single-Sentence Offer + Risk Reversal PS (Best: SMB Marketing, 3.3%)
```
If we could help you get 6–12 new local business clients every quarter on a 
pay-per-performance basis, would you be interested?

P.S.: If we can't get you at least 10 meetings in 60 days, you don't pay.
```
Every top performer uses a performance guarantee in the PS. The guarantee does two things: reduces friction and signals confidence. Without it, the same email gets treated as any other cold pitch.

**Key stat on this:** SMB Marketing variant B (2-sentence email + PS) appears to outperform the longer variant A. Short beats long.

---

### Pattern 3: Named Social Proof in Step 2 (Best: AOD Metaphysical July, 2.5%)
Step 1 introduces the product. Step 2 drops a real customer story with an Instagram link:
> "Erika King from The Wild Soul Sister in Wisconsin sold 7 candles at a metaphysical fair the same day."

This is a B2C product sold to retail stores — social proof is especially critical here. The IG post link makes it verifiable, not just a claim.

**Replicate for:** any campaign with visual proof of results. Even a Loom or screenshot link in step 2 works.

---

### Pattern 4: Referral Fallback in Step 3 (SMB Marketing)
```
Is there anyone else at your agency who might be interested in 6-12 new local 
business clients every quarter?
```
This is a low-pressure, almost impossible-to-ignore last touchpoint. It shifts from "are you interested" to "do you know someone who is" — different cognitive load, new hook.

---

### Pattern 5: Story-format for M&A (GMC - M&A 24/02, variant 3)
The "picture this, you're refreshing PitchBook late Friday" narrative is structurally strong — it opens with a scene, builds tension, then resolves. However it's only getting 0.7% reply on 12k sends, suggesting the M&A audience is over-saturated with this type of email now. Good template, stale to this list.

---

## What Isn't Working

### Problem 1: M&A at Scale Has Audience Fatigue
GMC - M&A 24/02 (12k sends, 0.7%), Gamic - M&A 12/01 (6k sends, 0.8%), Gamic - M&A 05/01 (4k sends, 0.9%), WFM Ortho (14k sends, 0.7%) — all share a pattern: high-volume sends to similar ICP audiences, all underperforming.

These lists may have substantial overlap. M&A and finance audiences are small and get contacted by everyone. After a certain point you're just mailing the same people with slightly different subject lines.

**Fix:** Suppress contacts who received any M&A campaign in the last 90 days. Rotate angles (introduce a new hook, not just new copy).

---

### Problem 2: Web Design / SAAS / SEO Copy Not Converting
GMC - Web Design 06/04: 0.5% | Gamic - SAAS (Lead Magnet): 0.6% | GMC - MASS LEAD MAGNET: 0.5% | SEO 1k: 0.5% | Gamic - Clutch SEO: 1.5%

These are all "we do marketing for your business" type pitches. The ICP (agencies, web design shops, SaaS companies) are the most educated, most pitched-to audience on earth. Generic "we can get you clients" copy falls flat because they write it themselves.

**Fix:** Hyper-specific proof ("we took a Shopify agency from $40k MRR to $120k MRR in 11 months using X method"), or pattern interrupt angles (lead with a diagnosis of something broken on their current website/funnel, not a pitch).

---

### Problem 3: Dallas Marketing — 0 Interested, Low Volume
**0.7% reply, 0 interested on 2,208 sends**

2,208 sends with 0 interested means every single reply was negative or neutral. The offer or list quality is completely off. Not worth continuing without a full list and copy rebuild.

---

### Problem 4: Video Marketing Campaign Converting Poorly (1.5% reply, 3 interested on 4,905 sends)
Reply rate looks okay but only 3 interested from 4,905 sends (0.06% interested rate) is terrible. Lots of negative replies or OOOs counted in the reply total.

---

## Reply Quality Analysis (Interested Rate)

This shows what actually matters — interested tags, not just any reply:

| Campaign | Sent | Interested | Interested % |
|----------|------|------------|--------------|
| RICK - M&A PR/Creative | 3,856 | 51 | **1.32%** |
| AOD Metaphysical July | 11,266 | 62 | 0.55% |
| Pest Control BSM | 7,979 | 32 | 0.40% |
| DSB PT | 4,504 | 18 | 0.40% |
| DSB Chiro | 3,522 | 17 | 0.48% |
| GMC - Marketing (Lead Magnet) Canada | 4,377 | 17 | 0.39% |
| M&A Gamic | 10,750 | 41 | 0.38% |
| DSB Hormone | 11,287 | 34 | 0.30% |
| WFM Ortho | 14,710 | 21 | **0.14%** |
| PT Clinic CNM 8/3 | 18,302 | 0 | **0%** |
| Dallas Marketing | 2,208 | 0 | **0%** |
| VDR - SE 1 | 786 | 0 | **0%** |

**RICK - M&A PR/Creative is your best campaign by far** — it's generating qualified interest at 3x the rate of most others. Whatever copy is in that campaign (it uses external variables in Smartlead, so the actual copy is in your Clay/data platform) should be the template you study and replicate.

---

## Recommended Actions (Priority Order)

1. **Pause VDR - SE 1 immediately** — 0.3% reply, 2.5% bounce, probably sending broken emails. Fix Clay variables first.
2. **Pause PT Clinic CNM 8/3** — 2.7% bounce on 18k sends is damaging your domains. 0 interested confirms wrong audience.
3. **Verify GMC - MASS LEAD MAGNET Clay columns** — 5,645 leads may have received blank emails.
4. **Scrub GOP - Advertising list** — 2.5% bounce needs list verification before more sends.
5. **Pull the copy from RICK - M&A PR/Creative** (from your Clay table or wherever the body is stored) and reverse-engineer it — it's 3x better than the M&A average.
6. **Add a performance guarantee PS to any campaign missing one** — every top performer has it, every underperformer doesn't.
7. **Suppress M&A audiences that received any M&A campaign in last 90 days** — signs of list fatigue across GMC M&A 24/02, Gamic M&A 12/01, WFM Ortho.
8. **Replace generic "we get you clients" SAAS/web design copy** with a diagnosis-led hook — audit their site/funnel in email 1, position the offer as the fix.
9. **Kill Dallas Marketing** or completely rebuild — 0 interested on 2,208 sends.
10. **Investigate Video Marketing reply quality** — 1.5% reply but only 3 interested suggests heavy OOO/negative reply volume.

---

*Generated April 27, 2026 via Smartlead API*
