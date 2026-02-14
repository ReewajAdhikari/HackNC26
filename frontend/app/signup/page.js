"use client";

import Link from "next/link";
import { useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser-client";

export default function SignUpPage() {
  const supabase = createBrowserSupabaseClient();
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedbackMessage("Creating account...");

    const emailRedirectTo = `${window.location.origin}/auth/callback?next=/`;
    const { error } = await supabase.auth.signUp({
      email: emailAddress,
      password,
      options: {
        emailRedirectTo,
      },
    });

    if (error) {
      setFeedbackMessage(error.message);
      return;
    }

    setFeedbackMessage(
      "Signup successful. Check your inbox and verify your email before logging in.",
    );
    setPassword("");
  }

  return (
    <section className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        A verification email will be sent to your address.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block space-y-1">
          <span className="text-sm font-medium">Email</span>
          <input
            type="email"
            required
            value={emailAddress}
            onChange={(event) => setEmailAddress(event.target.value)}
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Password</span>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Sign up
        </button>
      </form>

      {feedbackMessage && (
        <p className="mt-4 rounded-md bg-zinc-100 p-3 text-sm dark:bg-zinc-950">
          {feedbackMessage}
        </p>
      )}

      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-300">
        Already have an account?{" "}
        <Link href="/login" className="underline">
          Sign in
        </Link>
      </p>
    </section>
  );
}
