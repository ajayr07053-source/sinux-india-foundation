# Fundraising Manager — Data Model & Integration Plan

This document defines the first data contract for the Sinux India Foundation (SIF) Fundraising Manager. It is a design specification, not an applied database migration. No live CRM, donor, company, or grant records are created by this document.

## Product boundary

- Next.js remains the SIF website and bilingual staff interface.
- CiviCRM is the intended system of record for people, organizations, contributions, activities, and relationships.
- The Fundraising Manager adds a focused workflow for CSR/grant research, opportunity tracking, proposal preparation, follow-ups, and approval gates.
- CiviCRM should run on a PHP-compatible host with a supported database. Do not assume it can run inside the Next.js/Vercel deployment.
- Integrate through CiviCRM's supported API after the CiviCRM version, hosting, API credentials, and field mapping are confirmed.
- Until that connection exists, the dashboard must show an explicit “Not connected” state and must not fabricate records or metrics.

## Core records

| Record | Purpose | Important fields |
|---|---|---|
| Organization | CSR company, foundation, government body, or funding partner | legal name, website, sector, headquarters, CSR contact, source URL |
| Funding opportunity | CSR programme, grant, RFP, or open call | title, funder, focus areas, geography, eligibility, amount range, deadline, source URL, verification status |
| Research evidence | Auditable source supporting a company/opportunity claim | source URL, publisher, captured date, claim supported, reviewer |
| Relationship | SIF contact and interaction history with a funder | contact, organization, channel, interaction date, summary, next action |
| Proposal | Project-specific concept note or application draft | project, funder, requested amount, draft versions, evidence checklist, status |
| Follow-up task | Assigned next action | owner, due date, priority, status, related organization/opportunity |
| Approval request | Human approval for an external or consequential action | action type, exact payload/preview, requester, reviewer, decision, timestamp |
| Grant/commitment | Award or funding commitment after verification | amount, restrictions, dates, agreement reference, reporting milestones |
| Audit event | Append-only record of material changes and approvals | actor, action, record type/id, timestamp, before/after summary |

## Opportunity verification

Every researched opportunity must carry:
- A direct source URL and source publisher.
- The date it was checked.
- A verification state: `unverified`, `needs_review`, `verified`, `closed`, or `rejected`.
- Separate fields for stated eligibility and SIF eligibility assessment.
- A reviewer note for any eligibility conclusion.

AI may summarize public source material and suggest a fit score, but it must label inferences and cite the underlying source. AI must not mark an opportunity verified or submit an application.

## SIF programme tags

Use controlled programme tags to support search and proposal matching:
- Animal welfare and emergency care
- Cattle reflective safety belts / road-safety awareness
- Free digital and computer education
- Cleanliness and community health camps
- Future animal shelter / gaushala development

Do not represent a planned future gaushala as an existing operating facility. Proposals must distinguish current activity, planned activity, and targets.

## Status workflows

### Opportunity
`new → researching → needs_review → verified → shortlisted → proposal_in_progress → submitted → won/lost/closed`

A deadline passed or an opportunity withdrawn should be recorded with a reason. “Submitted” requires a human-confirmed submission reference or evidence.

### Proposal
`outline → drafting → internal_review → approved_to_submit → submitted → accepted/rejected/withdrawn`

Approval to submit is not the same as successful submission. The system must retain the exact approved version and payload.

### Approval
`pending → approved/rejected/cancelled`

Approval requests must show the action, recipient/destination, content or payload, and any financial amount before the reviewer decides.

## Permissions and safeguards

- Read-only research and draft generation can be automated.
- Sending email, submitting CSR/grant forms, publishing content, creating financial commitments, changing donor records, or marking funds received requires explicit authorized human approval.
- Use server-side authorization for every protected route and mutation. A browser-only signed-in check is not sufficient.
- Enforce row-level security (RLS) or equivalent server-side access rules for all private fundraising data.
- Keep service-role secrets server-side only; never expose them in browser code.
- Store credentials in deployment secrets, not in Git.
- Maintain an audit trail for changes, approvals, exports, and integrations.
- Minimize personal data; restrict donor/contact access by role and record consent and communication preferences where applicable.

## CiviCRM mapping (initial proposal)

| Fundraising Manager concept | CiviCRM concept |
|---|---|
| Person / CSR contact | Contact |
| CSR company / foundation | Organization contact |
| Interaction / follow-up | Activity |
| Donation / contribution | Contribution |
| Relationship between contact and organization | Relationship |
| Grant or opportunity | Custom entity or a linked external opportunity record |
| Proposal versions and approval history | Fundraising Manager records, linked to CiviCRM IDs |

This mapping must be reviewed against the installed CiviCRM version and enabled extensions before implementation. Avoid duplicating canonical contacts and contributions in a second database; store CiviCRM IDs and only the additional workflow data needed by this application.

## Integration rollout

1. Confirm hosting and supported CiviCRM version; provision a separate PHP-compatible CiviCRM environment if needed.
2. Configure API access with least privilege and test against a non-production environment.
3. Map existing SIF contact/organization fields and resolve duplicates before importing anything.
4. Implement read-only synchronization first, with visible sync timestamps and error states.
5. Add controlled write operations only after permissions, audit logging, and approval gates are tested.
6. Run security review, backup/restore test, and end-to-end acceptance tests before production enablement.

## Not yet configured

- CiviCRM host, version, API credentials, and connection status.
- Supabase schema/migrations and RLS policies for the workflow-specific records.
- Staff roles and authorized approvers.
- Verified CSR company/opportunity research records.
- Email provider connection and approved sender identity.

Do not enable live submissions or external messaging until these items are configured and tested.
