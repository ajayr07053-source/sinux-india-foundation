# CSR Company Research & Grant Tracking Playbook

This playbook defines how the SIF Fundraising Manager should discover and verify funding opportunities. It is an operating specification; it does not claim that any funder is currently accepting applications.

## 1. Research order

1. Search official company CSR pages and annual reports.
2. Check the Ministry of Corporate Affairs CSR disclosures / official filings where relevant.
3. Check official foundation grant pages and government portals for open calls.
4. Check geography, thematic fit, applicant eligibility, application route and deadline.
5. Save the direct source URL, publisher, date checked and a short evidence note.
6. Mark the record `needs_review`; only an authorized reviewer can mark it `verified`.

Search-engine snippets, news articles, social posts and AI summaries may help discover leads, but they are not sufficient evidence for a verified deadline, amount, eligibility or application link.

## 2. SIF programme fit

Use these programme tags:
- Animal welfare and emergency care.
- Cattle reflective safety belts and road-safety awareness.
- Free digital and computer education.
- Cleanliness and community health camps.
- Future animal shelter / gaushala development.

Describe current work accurately: SIF currently identifies injured or sick animals and helps them access assistance. A gaushala, land, permanent rescue team or funded ambulance must not be presented as already operating unless independently documented. Future shelter work must be labelled as a proposed project.

## 3. Opportunity record — required fields

| Field | Requirement |
|---|---|
| Funder legal name | Exact name from official source |
| Opportunity title | Exact title or clearly labelled company CSR programme |
| Official source URL | Direct URL, not a search-results page |
| Source publisher | Company, foundation, government body, etc. |
| Date checked | Date the researcher opened the source |
| Geography | Explicitly stated eligible states/districts |
| Themes | One or more controlled SIF programme tags |
| Eligibility wording | Quote or concise faithful summary of official criteria |
| SIF eligibility assessment | Eligible / uncertain / not eligible, with reasons |
| Amount and deadline | Only if explicitly published; otherwise “not stated” |
| Application route | Official portal/email/contact, if published |
| Verification state | unverified / needs_review / verified / closed / rejected |
| Reviewer note | Evidence gaps, risks and next action |

## 4. Lead scoring (triage only)

Score each dimension 0–2. This is an internal prioritization aid, not a prediction of funding success.

- Thematic fit: 0 none, 1 partial, 2 strong.
- Geographic fit: 0 excluded/unknown, 1 broad or unclear, 2 explicitly includes target geography.
- Applicant fit: 0 ineligible, 1 unclear, 2 requirements appear met based on documents.
- Evidence quality: 0 no official source, 1 partial official evidence, 2 current official guidelines/disclosure.
- Timing: 0 closed/no route, 1 unclear, 2 open/current route confirmed.

Maximum 10. A low score does not automatically mean reject; missing evidence should trigger research, not guesswork. Do not score applicant fit as 2 until the NGO's required documents and eligibility conditions have been checked.

## 5. Research output format

Every research batch should provide:
- Funder and opportunity name.
- Programme fit for SIF, with a plain-language rationale.
- Geography and applicant eligibility.
- Amount/deadline only when officially published.
- Direct official source link and date checked.
- Evidence gaps and verification state.
- Recommended next action.

Separate confirmed facts from interpretation. Cite each material claim to its own official source.

## 6. Approval and integrity controls

- Research and draft preparation may be automated.
- Do not contact a funder, send an email, submit an application, upload documents or make a financial commitment without explicit user approval.
- Do not mark a grant as won or funds received without documentary evidence and authorized review.
- Keep an audit event for edits, status changes and approvals.
- Do not fabricate company contacts, open calls, CSR budgets, deadlines, past relationships or project outcomes.

## 7. Current implementation status

The dashboard currently contains a bilingual research-workspace preview and tracking lifecycle. It is not yet connected to persistent opportunity records, CiviCRM, a grant database, or an AI research API. No research leads are represented as verified in the application. Database migrations, server-side role checks, RLS policies, tests and deployment remain separate implementation steps.
