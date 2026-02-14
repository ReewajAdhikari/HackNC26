# Frontend (Next.js + Supabase Auth)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## Features

- Signup with email/password through Supabase.
- Verification email redirect handling through `app/auth/callback/route.js`.
- Login page and basic navbar with sign-out.
- Landing page with protected API test call to FastAPI.
