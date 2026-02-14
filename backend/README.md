# Backend (FastAPI + Supabase JWT)

## Setup

1. Create a virtual environment.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
4. Start the API:
   ```bash
   uvicorn app.main:app --reload
   ```

## Auth flow

- Users sign in through Supabase on the frontend.
- Frontend sends Supabase access token as `Authorization: Bearer <token>`.
- Backend verifies token against Supabase JWKS and exposes protected routes.
