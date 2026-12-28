# MEep

A learning platform for secondary school students in Malawi. Students follow short lessons, practise, and see where they need more work. Teachers write content, and an admin reviews it before students see it.

**Status:** in development. The content is a small sample, and it has not yet been tested with a class.

## Features

**Students**
- Lessons with a goal, worked example, common mistake and instant practice
- Multiple-choice topic tests scored on the server
- Retry mistakes and see weak topics
- Written questions with a mark scheme for self-marking
- Progress history and a searchable resource library

**Teachers**
- Create and edit their own lessons, and send them for review
- Add test questions and library resources (links or PDFs)

**Admins**
- Approve or send back content
- Manage subjects, topics and user roles

Current content includes IGCSE ICT 0417, section 7 (the systems life cycle). It was written for this project and is not endorsed by Cambridge.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, PostgreSQL, Drizzle ORM, Clerk, Vercel Blob and Vitest.

## Run it locally

You need Node.js 24, pnpm, Docker and a Clerk application.

```bash
pnpm install
docker compose up -d
```

Create `.env.local`:

```env
DATABASE_URL="postgresql://meep:meep_local_only@localhost:5433/meep"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL="/home"
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL="/home"
```

Set up the database and start the app:

```bash
pnpm drizzle-kit push
pnpm tsx --env-file=.env.local scripts/seed-classes.ts
pnpm tsx --env-file=.env.local scripts/seed-ict.ts
pnpm tsx --env-file=.env.local scripts/seed-written.ts
pnpm dev
```

Open http://localhost:3000.

## Roles

New users are students. To make the first admin, open the user in the Clerk Dashboard and set **public metadata** to `{ "role": "admin" }`. The admin can then assign teacher roles at `/admin/users`.

## Project structure

| Folder | Contents |
|---|---|
| `app/(site)` | Student pages |
| `app/teach` | Teacher workspace |
| `app/admin` | Admin workspace |
| `db` | Database schema and connection |
| `lib` | Roles, permissions, storage and shared logic |
| `scripts` | Seed data |

## Tests

```bash
pnpm vitest run
```

The tests cover permission rules and mistake tracking. There are no end-to-end tests yet.

## Background

MEep is a rebuild of a 2024 university final-year project, which used Next.js with a separate Express and MongoDB API. The rebuild brings both into one application on PostgreSQL. It was built with AI assistance.

<!-- Add the names of your original teammates here. -->
