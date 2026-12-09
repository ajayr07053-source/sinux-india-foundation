# SIF Digital Office — rollout and AI integration

## Current implementation in this branch

- Private route: `/admin/office`.
- Letter editor with A4 print stylesheet, SIF logo, contact details, CIN, reference number, recipient, subject, body and signatory.
- Save letters as drafts in `office_letters`; browser Print supports a physical printer or Save as PDF.
- Daily work log in `office_daily_logs`, including category, date, details, optional income/expense amount and evidence note.
- Recent letter and daily-log history.
- Central admin dashboard now checks explicit membership in `sif_admin_users`; it no longer treats every authenticated account with a missing profile as a super-admin.
- Public contact form writes to `contact_enquiries` instead of displaying a false success message.
- Public home page now clearly says that SIF does not currently have a permanent Gaushala or project land; the shelter is a future goal.
- Public metadata and Instagram address updated.

## Required setup before the private office can save records

1. Apply `supabase/migrations/202612090001_sif_digital_office.sql` in the correct Supabase project's SQL Editor.
2. Create the first trusted admin account through Supabase Auth (do not enable public sign-up).
3. In SQL Editor, insert that Auth user's UUID and verified email into `public.sif_admin_users` with role `owner`. Keep the example insert at the end of the migration as a template; replace both values with the actual Auth user values.
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the Vercel project environment and redeploy. Never add a service-role key to browser environment variables.
5. Test the owner account, a non-admin account, contact enquiry submission, saving a letter and saving a daily log.

## Excel workbook mapping

The Library workbook `Sinux_India_Foundation_NGO_Records.xlsx` is a register template with these tabs: Cash Book, Donation Register, Expense Register, Activity Register, Volunteer Register, Asset Register, Meeting Register, Receipt Log, Monthly Summary, Document Checklist and Project Tracker. The transaction/register sheets are blank templates; no historical transactions should be invented or seeded from empty rows. The Document Checklist contains pending placeholders that must be reconciled with current certificates before importing. In particular, do not overwrite the known current 12A/80G status with stale template placeholders.

The `office_register_entries` table is the structured destination for these register types. Import should be a reviewed, row-by-row process with source filename and evidence references retained. Do not treat a spreadsheet template as evidence of a transaction.

## SINUX AI connection contract

The separate private repository `ajayr07053-source/sinux-ai` currently has a chat API that accepts anonymous requests. It must not be given private foundation data in this state.

The safe integration sequence is:

1. Add Supabase Auth to SINUX AI using the same Supabase project as the Foundation site; require sign-in and verify active membership in `sif_admin_users`.
2. Pass the signed-in user's Supabase access token to the AI server route. The server must validate the token and role before reading private records.
3. Expose a narrow, read-only foundation context service for approved records: current organisation facts, daily logs, letters, register entries and selected private documents. Never expose the service-role key or a public unrestricted database endpoint.
4. AI can search, summarize and draft using that context. It cannot silently edit records, issue letters, publish claims, send email, or make financial changes. Those actions need an explicit approval step and an audit record.
5. Record the source record IDs and retrieval time with AI answers so staff can verify where a fact came from.

The AI repo currently documents Gemini server-side chat and optional Ollama fallback. Cloud AI needs its own provider key in Vercel; do not paste keys into chat or commit them to GitHub. The SINUX AI project must be authenticated before this private data integration is enabled.

## Not yet live / not yet connected

- Supabase migration not confirmed as applied.
- First owner UUID and email have not been added to `sif_admin_users`.
- Supabase URL/anon key are not confirmed in Vercel.
- Excel register rows have not been imported.
- Private file uploads and AI document retrieval are not yet enabled in the UI.
- SINUX AI authentication and shared Supabase connection are not yet implemented.
- The deployment must pass build and protected-route acceptance tests before production use.
