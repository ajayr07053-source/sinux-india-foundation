# SINUX AI Fundraising & CSR Manager

**Status:** Architecture and delivery plan (Phase 1)  
**Languages:** Hindi (hi-IN) and English (en)  
**Repository:** `ajayr07053-source/sinux-india-foundation`

## 1. Purpose

Build an internal fundraising operations workspace for Sinux India Foundation (SIF). It will combine CiviCRM for nonprofit relationship and contribution records with an AI-assisted workflow for CSR research, grant tracking, proposal drafting, follow-ups, and management reporting.

This document is a plan, not a claim that CiviCRM, email sending, payment processing, or automated research is already connected.

## 2. Protect the existing website

- Keep the current public website and its existing routes intact.
- Develop on `feat/ai-fundraising-manager-foundation`; do not commit feature work to `main`.
- Add the manager under a separate protected route (proposed: `/admin/fundraising`).
- Require authentication and server-side role checks for every manager API.
- Do not expose CiviCRM credentials, AI keys, email tokens, or payment secrets in browser code.
- Review changes in a pull request before merging or publishing.

## 3. Proposed architecture

### Existing web application
- Next.js 16.4.6 / React 19 frontend already present in this repository.
- Reuse the existing Supabase integration only after reviewing its current authentication and database configuration.
- Add bilingual UI using explicit translation dictionaries and a persistent language preference.

### Nonprofit CRM
- CiviCRM is the system of record for organizations, people, activities, contributions, campaigns, and donor history.
- Host CiviCRM as a separate PHP application on compatible PHP hosting.
- Use a CiviCRM-supported relational database (normally MySQL/MariaDB; confirm the selected CiviCRM release's exact requirements before provisioning).
- Connect the Next.js server to CiviCRM through its authenticated API. Never connect a browser directly to the CRM database.
- Keep CiviCRM upgrade, backup, and hosting operations separate from the Next.js deployment.

### AI workflow service
- CSR and grant discovery with source URL, date checked, eligibility notes, and confidence/status.
- Draft proposal, concept note, email, and follow-up content from verified SIF facts.
- Match opportunities to SIF's actual work and eligibility; clearly flag missing documents or criteria.
- Keep AI output as a draft until a human reviews it.

## 4. Functional modules

1. **Dashboard:** pipeline totals, upcoming follow-ups, pending approvals, recent contributions, and task status.
2. **CSR & Grant Research:** company/foundation, official source, focus area, geography, eligibility, deadline, contact channel, last verified date, and duplicate check.
3. **Organization CRM:** companies, foundations, CSR contacts, relationship notes, communication history, and assigned owner.
4. **Proposal Studio:** bilingual proposal drafts, project budgets, supporting-document checklist, version history, and export-ready content.
5. **Email Desk:** prepare individualized messages and follow-ups; check for previous outreach before drafting.
6. **Donor & Contribution Records:** donor/contact records and contribution reconciliation through CiviCRM; do not store card or banking credentials.
7. **Approval Queue:** review and approve before sending emails, submitting applications, publishing public claims, changing financial records, or making external commitments.
8. **Reports:** outreach activity, pipeline stages, donor/contribution summaries, and follow-up performance.

## 5. SIF project context

Use only verified, current facts in generated material. Initial programme themes:
- Rescue, treatment, and support for injured or hungry cows and other animals.
- Reflective safety belts to improve animal visibility on roads, particularly routes affected by sugarcane transport.
- Free computer education for children from low-income families.
- Future gaushala development, clearly described as a proposed/future project until land and facilities are actually secured.

Important truth controls:
- Do not claim that SIF currently operates a gaushala, owns land, or has a permanent rescue team unless verified and updated.
- Do not claim CSR-1 approval; it is pending/applied for.
- Never invent beneficiary counts, completed activities, budgets, company contacts, grant deadlines, or outcomes.
- Show the source and last-verified date for externally researched opportunities.
- Keep the organization's registration and tax details in a restricted settings area; include them in a proposal only when relevant.

## 6. Approval and automation policy

Automation may research, classify, prepare drafts, detect duplicates, create reminders, and produce internal reports.

Explicit approval is required before:
- Sending or forwarding any external email.
- Submitting a CSR/grant application or uploading documents.
- Publishing a proposal or public-facing claim.
- Changing bank, UPI, payment, or donor financial details.
- Deleting or materially editing CRM records.
- Making commitments on behalf of SIF.

The interface must show the exact action and content to be approved. Record who approved it, when, and what was sent/submitted.

## 7. Security and privacy baseline

- Enforce least-privilege roles (Administrator, Fundraising Manager, Reviewer, Read-only).
- Keep secrets in server-side environment variables or a secrets manager.
- Validate and sanitize all external input; protect against CSRF, XSS, and injection.
- Use HTTPS, secure sessions, audit logs, backups, and retention controls.
- Restrict donor personal data to authorized users; do not place sensitive donor details in AI prompts unless necessary and permitted.
- Use payment-provider hosted checkout/tokenization; never store full card details or UPI PINs.

## 8. Delivery phases

### Phase 1 — Foundation (this branch)
- Document architecture, workflows, roles, language requirements, and approval gates.
- Review existing Supabase/auth setup and current admin route before implementing UI.
- Confirm hosting and CiviCRM version/database compatibility.

### Phase 2 — Secure shell
- Add bilingual fundraising dashboard shell and role-protected route.
- Add typed server-side integration boundary and configuration validation.
- Add tests for authorization and approval requirements.

### Phase 3 — CiviCRM connection
- Deploy and configure CiviCRM on compatible hosting.
- Connect organizations, contacts, activities, campaigns, and contributions through its API.
- Test read/write permissions with non-production records first.

### Phase 4 — AI research and proposal workflow
- Add opportunity intake, source verification, duplicate checks, proposal drafts, and follow-up queue.
- Add human approval and audit trail before any external action.

### Phase 5 — Reports and operational rollout
- Add management reports, backups, monitoring, user training, and controlled production rollout.

## 9. Initial acceptance criteria

- Hindi and English can be switched without losing the current page context.
- Existing public website routes continue to work.
- Unauthenticated users cannot access fundraising records or APIs.
- Every opportunity includes a source and verification date or is visibly marked unverified.
- AI-created emails and applications remain drafts until explicit approval.
- No production email, grant submission, payment action, or public deployment is triggered by this planning phase.
