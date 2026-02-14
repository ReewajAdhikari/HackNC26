import Link from "next/link";
import { AuthConsole } from "@/components/auth-console";

export default function Home() {
  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-wide text-zinc-500">
          HackNC26 starter
        </p>
        <h1 className="text-4xl font-bold tracking-tight">
          Supabase JWT auth with FastAPI
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
          This baseline includes email-based signup, login, and a protected
          backend route that validates Supabase-issued JWTs.
        </p>
        <div className="flex gap-3">
          <Link
            href="/signup"
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Create account
          </Link>
          <Link
            href="/login"
            className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            Sign in
          </Link>
        </div>
      </div>

      <AuthConsole />
    </section>
  );
}
