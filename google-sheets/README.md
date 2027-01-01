# Google Sheets enquiry sync

The website keeps saving enquiries to Supabase. When configured, it also appends each new enquiry to the spreadsheet's `Enquiries` tab.

## Set up the spreadsheet endpoint

1. In the spreadsheet, rename the `Sheet1` tab to `Enquiries`. Keep the existing 17 headers in row 1.
2. Open **Extensions → Apps Script**, replace the editor contents with [`Code.gs`](./Code.gs), and save.
3. In Apps Script, open **Project Settings → Script Properties** and add `WEBHOOK_SECRET` with a long random value. Keep this value private.
4. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and **Who has access** to **Anyone**, then deploy and approve Google's requested spreadsheet access. Copy the Web app URL.
5. Add these server-side environment variables to the website's Vercel project (and `.env.local` for local development):
   - `GOOGLE_SHEETS_WEBHOOK_URL`: the Web app URL
   - `GOOGLE_SHEETS_WEBHOOK_SECRET`: the same private value set in Script Properties
6. Redeploy the website after adding the Vercel variables.

The web app must be publicly reachable so Vercel can call it. The shared secret is checked by Apps Script before any row is appended. Do not put either value in a `NEXT_PUBLIC_` variable or commit them to Git.

Rows follow the spreadsheet headers from `Submitted At` through `Source Page`. Existing enquiries are not backfilled; this sync applies to new submissions after setup.
