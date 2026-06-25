# CampusFlow

CampusFlow is a Vercel-ready Next.js app for the CampusAI WhatsApp + Google Calendar hackathon brief.

The project is intentionally a single deployable app:

- Next.js App Router for UI and server route handlers
- Vercel for hosting
- Supabase-ready schema for students, tasks, and modules
- Groq-compatible AI summarization endpoint
- n8n webhook slots for WhatsApp and Google Calendar automations
- Demo mode responses when secrets are not configured
- All 6 hackathon feature modules implemented: Smart Deadline Manager, Notice Summarizer, AI Study Buddy, Attendance Risk Alerter, Placement Prep Tracker, and Study Group Scheduler

## Deploy

Fastest option:

1. Zip or drag the whole `campusflow` folder into Vercel Drop.
2. Add the environment variables from `.env.example`.
3. Redeploy after adding secrets.

Better team option:

1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Add the environment variables.
4. Every push to `main` deploys automatically.

## Local Run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Required Environment Variables

The app works in demo mode without these, but live WhatsApp and Calendar need n8n URLs.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GROQ_API_KEY=
GROQ_MODEL=llama-3.1-8b-instant

N8N_DEADLINE_WEBHOOK_URL=
N8N_NOTICE_WEBHOOK_URL=
N8N_STUDY_WEBHOOK_URL=
N8N_ATTENDANCE_WEBHOOK_URL=
N8N_PLACEMENT_WEBHOOK_URL=
N8N_GROUP_WEBHOOK_URL=
```

## n8n Workflow Map

Use one Webhook node per route. Each workflow must end in WhatsApp or Calendar proof.

| App action | App route | n8n env var | Expected n8n output |
| --- | --- | --- | --- |
| Add deadline | `/api/tasks` | `N8N_DEADLINE_WEBHOOK_URL` | WhatsApp reminder + Calendar event |
| Smart deadline test | `/api/deadline` | `N8N_DEADLINE_WEBHOOK_URL` | Study plan notification + Calendar block |
| Notice broadcast | `/api/notices` | `N8N_NOTICE_WEBHOOK_URL` | 3-bullet WhatsApp broadcast + Calendar event |
| Study buddy | `/api/study` | `N8N_STUDY_WEBHOOK_URL` | Quiz-ready WhatsApp + study block |
| Attendance alert | `/api/attendance` | `N8N_ATTENDANCE_WEBHOOK_URL` | Weekly WhatsApp risk alert |
| Placement prep | `/api/placement` | `N8N_PLACEMENT_WEBHOOK_URL` | Daily prep WhatsApp + Calendar blocks |
| Study groups | `/api/groups` | `N8N_GROUP_WEBHOOK_URL` | Group invite WhatsApp + Calendar event |

## Demo Script

1. Register or explain the demo student panel.
2. Add a deadline with a real WhatsApp number.
3. Show n8n green execution log.
4. Show WhatsApp message on phone.
5. Open Google Calendar and show the event.
6. Paste a college notice and click summarize.
7. Show the 3-bullet summary and broadcast automation.

## Feature Coverage

The original brief asks teams to choose any two feature modules. This build includes all six:

| Module | Where to demo | Working logic |
| --- | --- | --- |
| Smart Deadline Manager | `/tasks` and `/api/deadline` | Creates tasks, generates a deadline-based study plan, triggers n8n, and tracks status |
| Notice Summarizer | `/notices` and `/api/notices` | Produces a 3-bullet AI/fallback summary and queues WhatsApp + Calendar broadcast payloads |
| AI Study Buddy | `/modules` | Generates flashcards from notes and sends the study workflow payload |
| Attendance Risk Alerter | `/modules` | Calculates classes needed and queues the weekly alert workflow |
| Placement Prep Tracker | `/modules` | Generates a 3-step prep plan with interactive progress checks |
| Study Group Scheduler | `/modules` | Matches demo students and queues invite + Calendar payloads |

## Project Structure

```txt
app/
  api/                 Server route handlers for AI and n8n webhooks
  page.tsx             Main CampusFlow control surface
components/
  CampusFlowApp.tsx    Accessible, demo-first UI
lib/
  ai.ts                Groq-compatible summarization with fallback
  automation.ts        n8n webhook forwarding with demo mode
  payloads.ts          Request helpers
supabase/
  schema.sql           Tables for production persistence
public/
  campusflow-automation.svg
```
