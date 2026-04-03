# AccyWise

AccyWise is an AI-powered Accountancy learning web application for Class 11 and 12 commerce students in India. It combines syllabus-led chapter learning, a guarded accountancy-specific AI tutor, interactive journal-entry practice, chapter quizzes, progress tracking, and a parent-friendly performance summary.

## What Is Implemented

- Marketing landing page with hero, features, benefits, parent-confidence section, pricing placeholder, FAQ, and footer
- Authentication with signup, login, forgot password, reset password, protected routes, and student role
- Student dashboard with overview cards, recent activity, recommendations, and performance charts
- Seeded chapter module with 6 accountancy chapters, lesson sections, key rules, common mistakes, quick quizzes, and chapter-scoped AI tutor access
- AI tutor route and UI with persisted chat sessions, prompt guardrails, chapter context injection, and safe fallback when no OpenAI key is configured
- Journal-entry trainer with deterministic scoring, mistake diagnosis, stored practice attempts, and recent-history view
- Quiz module with MCQ and short-answer scoring, persisted attempts, explanations, and progress updates
- Progress page and parent-friendly summary page
- Seed-driven content architecture with Prisma schema and seed data for chapters, quizzes, practice items, users, recommendations, and activity logs
- Vitest unit tests, a component-level integration test, and a Playwright smoke test scaffold

## Tech Stack

- Next.js 16 App Router with TypeScript
- Tailwind CSS v4
- Prisma ORM with PostgreSQL
- NextAuth credentials auth with Prisma adapter
- OpenAI SDK for AI tutoring
- Recharts for progress visualisation
- Vitest, Testing Library, Playwright

## Architecture Overview

- `src/app`
  Next.js pages, API route handlers, auth pages, and protected student routes
- `src/components`
  Reusable UI, dashboard, auth, tutor, quiz, practice, and settings components
- `src/services`
  Business logic for auth, content, progress, recommendations, practice scoring, quiz scoring, and AI integration
- `src/content`
  Typed seed data for chapters, quiz questions, and journal-entry practice items
- `prisma`
  Database schema and seed script

Core product decisions:

- AI is additive, not a hard dependency. If `OPENAI_API_KEY` is missing, chapters, quizzes, progress, and deterministic practice still work.
- Journal-entry correctness is evaluated deterministically first, then explained in educational language.
- Content management is seed-driven in the MVP instead of requiring an admin CMS.
- Parent summary is read-only inside the student experience for MVP speed and coherence.

## Seeded Demo Accounts

- `riya@demo.accywise.in` / `Demo@1234`
- `arjun@demo.accywise.in` / `Demo@1234`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Point `DATABASE_URL` to a PostgreSQL database.

Recommended:
- Neon free Postgres for local + production consistency
- Supabase Postgres if you already use Supabase

4. Generate Prisma client and run migrations:

```bash
npm run db:generate
npm run db:migrate
```

5. Seed the database:

```bash
npm run db:seed
```

6. Start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

- `DATABASE_URL`
  PostgreSQL connection string
- `NEXTAUTH_SECRET`
  Long random secret for session signing
- `NEXTAUTH_URL`
  Public app URL, usually `http://localhost:3000` in development
- `APP_URL`
  Used for password reset links and general app callbacks
- `OPENAI_API_KEY`
  Enables the AI tutor
- `OPENAI_MODEL`
  Default tutor model, currently `gpt-4.1-mini`
- `RESEND_API_KEY`
  Optional, enables production password reset emails
- `RESEND_FROM_EMAIL`
  Optional sender email for reset emails

## Database and Seeding

The schema includes:

- `User`
- `Account`, `Session`, `VerificationToken`
- `PasswordResetToken`
- `Chapter`
- `LessonSection`
- `Quiz`
- `QuizQuestion`
- `QuizAttempt`
- `QuizAttemptAnswer`
- `JournalPracticeItem`
- `PracticeSession`
- `PracticeAttempt`
- `ChatSession`
- `ChatMessage`
- `ChapterProgress`
- `Recommendation`
- `ActivityLog`

Seed content includes:

- Introduction to Accounting
- Accounting Equation
- Rules of Debit and Credit
- Journal Entries
- Ledger Posting
- Trial Balance Basics

## Useful Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run db:generate
npm run db:migrate
npm run db:migrate:deploy
npm run db:seed
npm run db:studio
```

## Testing

Run unit and integration tests:

```bash
npm test
```

Run Playwright smoke tests:

```bash
npm run test:e2e
```

Note:
- Playwright may require a one-time browser install on a fresh machine:

```bash
npx playwright install
```

## Deployment

### Vercel + Neon

1. Create a Neon Postgres database.
2. Add all environment variables from `.env.example` in Vercel.
3. Set the production `NEXTAUTH_URL` and `APP_URL` to your deployed domain.
4. Deploy the repository to Vercel.
5. Run production migrations:

```bash
npm run db:migrate:deploy
```

6. Seed production sample data only if you want a demo environment:

```bash
npm run db:seed
```

Recommended Vercel settings:
- Build command: `npm run build`
- Install command: `npm install`
- Node version: 20 or 22 LTS

## AI Tutor Notes

The tutor is intentionally narrow:

- Stays within school-level accountancy
- Explains business events, accounts affected, and debit-credit logic
- Redirects off-topic questions politely
- Uses chapter context, practice context, and recent student performance where available
- Persists tutor history per student

## Future Improvements

- Separate parent and teacher accounts
- Hindi and Assamese UI + content localisation
- Mock tests and timed board-style exam mode
- Stronger analytics and streak tracking
- Content admin panel or headless CMS
- Rate limiting and message quota controls for AI usage

## What Is Future-Ready but Still MVP-Simple

- Multi-language support is schema-ready but not fully implemented
- Separate teacher/coaching workflows are not implemented yet
- Password reset emails log to the console in development if Resend is not configured
- AI recommendation copy is deterministic-first, with space for richer adaptive rewriting later
