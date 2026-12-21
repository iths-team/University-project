# Temporal workflow: admissions enquiry intake

## What Temporal does

When a step fails, Temporal retries it. When the process crashes, the workflow resumes from the last saved step instead of starting over. Temporal calls this durable execution, and it is open source (MIT).

## The process

The admissions enquiry form submission (`contact`, `admissions`, `iths_set`). Today it is
a single request in `app/api/enquiries/route.ts`. Every submission calls two external
services, so it is the most failure-prone multi-step process in this project.

## Activities (in order)

1. **saveEnquiry** — saves the enquiry row in Supabase (`enquiries` table), using the same
   fields as `app/api/enquiries/route.ts`. The route does not export its insert helper,
   and `lib/supabase/enquiries.ts` imports `server-only`, so the activity wraps
   `@supabase/supabase-js` with the public Supabase env vars
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).
   Retries absorb: transient DNS/network errors, Supabase connection timeouts, 5xx
   responses and rate limits.
2. **sendAdmissionsNotification** — sends the admissions alert email. It calls the existing
   exported function `sendAdmissionsNotification` from `lib/email-notifications.ts` and
   throws when that function returns `false`, so Temporal retries a failed send.
   Retries absorb: Gmail SMTP connect/greeting/socket timeouts and temporary SMTP rate
   limits.

The workflow `enquiryIntakeWorkflow` runs step 1, then step 2, through `proxyActivities`
with `startToCloseTimeout: '1 minute'` and a retry policy (1 second initial interval,
backoff coefficient 2, 5 maximum attempts).

## Files

- `temporal/workflows.mjs` — the workflow. Workflow code is deterministic: no network,
  files, database or LLM calls; both external calls are activities.
- `temporal/activities.mjs` — the activities that call the project's Supabase and email code.
- `temporal/worker.mjs` — the worker on task queue `enquiry-intake`. It connects with
  `NativeConnection.connect` and `Worker.create`, and loads `.env.local` for the real
  Supabase and Gmail settings.
- `temporal/start.mjs` — the starter. It creates a `Client` and starts one workflow with
  a demo enquiry, then prints the result.
- `temporal/server.mjs` — starts a local Temporal dev server on port 7233 with the Web UI
  on port 8233. Development only: history stays in memory. Stop it with Ctrl+C.
- `temporal/check.mjs` — the test. It starts a local Temporal server, uses stand-in
  activities that call no real service, and one email activity throws on its first call.
  The test asserts the workflow completed and that the email activity ran twice.

## How to run it

Use three terminals in the project folder:

1. `npm run temporal:server` — starts the local server and Web UI.
2. `npm run temporal:worker` — starts the worker that runs the workflow and activities.
3. `npm run temporal:start` — starts one workflow.

Open http://localhost:8233 to see the workflow, each step, its result and any retries.

`temporal:start` runs the real activities: it saves the demo enquiry in Supabase and
sends a real admissions email with the Gmail settings from `.env.local`.

Run the test with `npm run temporal:test`.

## Idempotency keys

A retry can repeat a step. Neither the Supabase insert nor Gmail `sendMail` takes an
idempotency key, so:

- **saveEnquiry** — a retry after a commit that timed out can insert a second row. The
  workflow puts its workflow ID (`[ref: ...]`) in the enquiry `message` so duplicates can
  be found.
- **sendAdmissionsNotification** — a retry after a timeout can send a second email. The
  subject and body include the workflow ID (`[ref: ...]`) so a duplicate is easy to spot.

If you connect a service that accepts an idempotency key (a payment API, for example),
pass the workflow ID as that key.

Temporal saves every activity input and result in the workflow history. This demo passes
enquiry data (name, phone, email) to the activities; do not pass secrets, tokens or
password hashes through workflow arguments.

## Notes

- The app does not use the workflow yet. `app/api/enquiries/route.ts` is unchanged and
  still saves and emails directly; the workflow only runs when you start it with
  `temporal:start` or from Temporal's Web UI.
- `temporal/` is plain JavaScript (`.mjs`), so `tsc` does not compile it. The activities
  import the TypeScript source directly (`../lib/email-notifications.ts`) and `tsx` runs it.
- Learn more: https://learn.temporal.io/getting_started/typescript/
