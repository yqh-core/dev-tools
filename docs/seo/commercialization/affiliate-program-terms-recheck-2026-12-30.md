## 2026-12-31 live program-route / CPL recheck

- DigitalOcean's public affiliate page says “via CJ” in its text, but the live “Become an affiliate” link currently resolves to Awin's **Digital Ocean Affiliate** profile (merchant ID 123996). Awin currently lists a 30-day attribution period and 10% recurring commission for the first 12 months. Treat Awin as the observed application path today; verify advertiser terms again inside the publisher dashboard before accepting. Sources: https://www.digitalocean.com/affiliates and https://ui.awin.com/merchant-profile/123996.
- Awin's publisher documentation says its network supports action-based payouts including lead-form completions; impact.com describes pay-per-lead campaigns among its marketplace partnership models. These are network capabilities only, not evidence that a relevant developer/DevOps CPL advertiser is available or will approve DigDevBox.
- Awin requires an approved promotional space and tax/bank information for payouts. Apply only with accurate legal/publisher details and no invented traffic metrics.
- The existing candidate review and outreach templates remain the source of truth; see `affiliate-candidate-review-2026-12-29.md` and `partner-outreach-preparation.md`. Do not create duplicate shortlist or email documents.
- No application, outreach, affiliate link, CTA, tracking or lead form is live. #730/#787 and S1–S12 / S1′ gates remain unchanged.

---

# DigDevBox Main — affiliate program terms recheck

**Checked:** 2026-12-30  
**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / https://www.digdevbox.com/  
**Status:** RESEARCH ONLY / NO APPLICATION OR OUTREACH SENT  
**Commercial policy:** all tools and user-facing product features remain free; organic Search is the acquisition channel. No tool input, uploaded file, credential, API payload, browser storage or saved workspace is a lead.

## Decision

Keep DigitalOcean and Zoho Catalyst as the only current affiliate candidates for further owner review. Do not apply, add links, deploy scripts, or launch lead forms yet. The Main privacy gate #787 and Production marker-parity gate #730 remain open; public-copy/disclosure changes remain subject to S1–S12 / S1′ clearance.

Affiliate referrals and selling qualified leads are separate business models. An affiliate program pays for a visitor's voluntary referral click/signup/purchase under its attribution terms. A lead sale transfers contact/qualification data to a named service provider and requires a separate contract, purpose limitation, field-level disclosure, explicit consent, retention/deletion rules and downstream-sharing restrictions. Neither model authorizes reusing data entered into DigDevBox tools.

## Official terms rechecked 2026-12-30

### DigitalOcean Affiliate Program

Official sources:
- Program overview: https://www.digitalocean.com/affiliates
- Affiliate Program Agreement: https://www.digitalocean.com/legal/affiliate-program-agreement

The public program page continues to state 10% monthly commission for 12 months for a new paying referred customer, with applications through the CJ (Commission Junction) affiliate network. The current agreement page identifies its own last-updated date as 2025-01-01, so the application flow and program-specific terms must be checked again before acceptance.

Relevant agreement requirements:
- DigitalOcean reviews and may reject applications; failure to receive acceptance within 30 days is treated as rejection.
- Affiliate leads must be created through the affiliate link and accepted/valid under the agreement and the Affiliate Tool's current attribution period.
- The affiliate must identify all owned websites/domains where links will be used and clearly disclose affiliate status.
- No cookie stuffing, pop-ups, misleading links, referrer masking or incentives.
- Leads must be generated through an intended consumer. The agreement prohibits lead mechanisms based on compiled personal data, fake redirects or automated/hidden-frame lead generation.
- Personal-data processing is governed by the referenced DigitalOcean Data Processing Agreement; DigitalOcean acts as an independent controller for personal data it receives or shares under the agreement.

**Assessment:** strong topical relevance for a developer/DevOps audience, but this is not a permission to sell visitor lists or tool inputs. Use only contextual, voluntary referral links after privacy and disclosure clearance. Confirm supported countries, payout, reversals, cookie duration and current CJ onboarding terms in the actual application.

### Zoho Catalyst Affiliate Program

Official sources:
- Program overview and FAQ: https://catalyst.zoho.com/affiliate-program.html
- Affiliate Program Agreement: https://catalyst.zoho.com/affiliate-program-agreement.html

The public page currently states:
- Free to join; application is reviewed, typically within seven days.
- 15% of referred Catalyst invoice value during the first two years, subject to qualification.
- A 90-day attribution cookie.
- Affiliate and referred customer must use the same data center; an affiliate seeking referrals in multiple data centers must register in each.
- A $100 unpaid-commission threshold before requesting payout (PayPal is preferred).
- A clear paid-partnership disclosure is required.

The agreement adds timing details that should not be compressed into a simple “two years of commission” claim:
1. A prospective customer must sign up within 90 days after the first affiliate-link click and in the affiliate's registered data center.
2. The “Invoiceable Amount” is the net monthly usage-based amount paid after the project has been deployed to production for 90 continuous days.
3. The referral fee accrues only after a further 90 days from the date of that Invoiceable Amount.
4. No referral fee is due for a month with no net billable amount; downgrading to a free/sandbox plan ends eligibility for later fees.

**Assessment:** plausible fit for technical content about serverless/backend deployment, but not generic utility pages. The production/billing delay, same-data-center restriction, tracking cookie and approval discretion make this a narrow, long-cycle referral rather than quick lead revenue.

## Google Search implementation rule

For any future paid affiliate link, disclose the commercial relationship visibly near the recommendation and mark the crawlable link with `rel="sponsored"`; Google says `nofollow` remains acceptable but `sponsored` is preferred. Do not add partner links solely to manipulate rankings or distribute sitewide/template links.

Official sources:
- https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- https://developers.google.com/search/docs/essentials/spam-policies

## Lead-sale model: separate approval required

No generic lead form is justified by the current utility tasks alone. A future provider referral must be attached to a specific, validated user need on an existing page and must satisfy all of the following before any transfer:
- Named recipient and precise service/purpose shown before the user acts.
- Exact fields, required/optional status and retention period disclosed before submission.
- Separate, affirmative, unbundled and revocable consent.
- User can review the submission before sending.
- Clear deletion/revocation path and contractual limits on onward sharing, enrichment and unrelated reuse.
- No sensitive information, credentials, pasted code/JSON, files, API payloads, local browser storage, saved workspaces or tool-derived behavioral profiles.
- No hidden tracking, prechecked boxes, auto-submit, background transfer or forced account.

Reject any partner that asks to receive tool inputs, hidden tracking or undisclosed onward sharing.

## Current gates and next action

- #730: OPEN / fail-closed. Required Googlebot/browser marker-parity evidence must be captured only across the next natural Main application deployment. Docs-only merges do not trigger a qualifying deployment.
- #787: OPEN. Complete source inventory, provider/platform retention evidence, point-of-use disclosures, clear/reset behavior and formal EN/ZH policy review remain required.
- #196: BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and certified-CMP evidence.
- Partner outreach remains NOT SENT. Existing email drafts are preparation only.
- No application, account, affiliate link, CTA, form, tracking script, public copy, consent setting or partner data transfer was created.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, conversion, ad-performance or revenue data was accessed.

**Next step:** after #730 and #787 are closed, re-check live program terms and eligibility, then obtain explicit owner approval for one candidate and one task-relevant placement. Keep the lead-sale model separate and unimplemented until a named provider and contract pass privacy/security review.
