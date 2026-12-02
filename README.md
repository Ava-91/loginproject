# Login Project

A small learning project built with **Next.js 16**, **React 19**, and the App Router. It demonstrates a simple login/register interface backed by Next.js Route Handlers and an in-memory JavaScript user array.

> **Learning prototype — not production authentication.** Passwords are stored as plain text in memory, users are lost when the server restarts, and the users endpoint returns the user collection. Do not use real credentials or deploy this as an authentication system.

## What it demonstrates

- A single-page interface that switches between login and registration modes
- `POST /api/login` for matching a username and password
- `POST /api/register` for adding a user to the in-memory collection
- `GET /api/users` for viewing the current in-memory user list
- A simple `/users` page linked from the main screen
- A dark, green-accented interface styled with Tailwind CSS

## Tech stack

- Next.js 16 (App Router and Route Handlers)
- React 19
- JavaScript and TypeScript/TSX
- Tailwind CSS 4

## Requirements

- Node.js compatible with the installed Next.js version
- npm

Check the [Next.js installation requirements](https://nextjs.org/docs/app/getting-started/installation) before changing Node versions.

## Run locally

```bash
git clone https://github.com/Ava-91/loginproject.git
cd loginproject
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If the repository checkout does not contain a lockfile, use `npm install` instead of `npm ci`.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

## Project structure

```text
app/
├── api/
│   ├── login/route.js
│   ├── register/route.js
│   └── users/route.js
├── users/page.js
├── page.tsx
├── layout.tsx
└── globals.css
data/
└── users.js
```

The API handlers currently read and write to `data/users.js`. This is intentionally simple for demonstrating request/response flow; it is not a database or persistent user store.

## Important security limitations

This project is suitable only for local learning with disposable test data. Before building a real authentication system, replace the current demonstration storage and handlers with a properly designed authentication solution that includes:

- Password hashing with a modern password-hashing algorithm
- Persistent storage with appropriate access controls
- Server-side input validation and safe error handling
- Session management and secure cookie settings
- Rate limiting and abuse protection
- Authorization checks for user data
- A users endpoint that never exposes passwords or private account data

Never reuse a real password in this project. The current implementation is not safe for public deployment.

## Development notes

The repository is a small educational example, so the implementation intentionally stays compact. Keep future changes focused on making the example clearer and safer rather than presenting it as production-ready authentication.
