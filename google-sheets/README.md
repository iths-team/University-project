# Google Sheets enquiry sync

The website continues to save submissions to Supabase and also sends each new submission to the configured Google Apps Script web app.

## Apps Script contract

The deployed Apps Script accepts `formType: "admission"` or `formType: "enquiry"`. The website maps its `admissions` forms to `admission`; `contact` and `iths_set` submissions go to `enquiry`.

Apps Script creates the `Admission Applications` and `Enquiries` tabs when needed. It creates headers from the submitted fields and adds newly introduced fields as columns.

## Environment variables

Set these server-side values in Vercel and in `.env.local` for local development:

- `GOOGLE_SHEETS_WEBHOOK_URL`: the Apps Script web app `/exec` URL.
- `GOOGLE_SHEETS_SECRET`: the same secret configured in the deployed Apps Script.

The code accepts the legacy `GOOGLE_SHEETS_WEBHOOK_SECRET` name as a fallback. Never use a `NEXT_PUBLIC_` prefix or commit the secret. The `secret` in this repository's `Code.gs` is a placeholder; keep the real value only in the Apps Script project.

After changing Vercel variables or website code, redeploy the Vercel project. New submissions are synced; existing records are not backfilled.
