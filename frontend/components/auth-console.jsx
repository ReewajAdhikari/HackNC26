"use client";

import { useEffect, useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser-client";
import { getApiBaseUrl } from "@/lib/config";

export function AuthConsole() {
  const supabase = createBrowserSupabaseClient();
  const [statusMessage, setStatusMessage] = useState("Checking session...");
  const [apiResponse, setApiResponse] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function refreshStatus() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!isMounted) {
        return;
      }

      if (user) {
        setStatusMessage(`Signed in as ${user.email}`);
      } else {
        setStatusMessage("Not signed in");
      }
    }

    refreshStatus();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      refreshStatus();
      setApiResponse(null);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase.auth]);

  async function callProtectedEndpoint() {
    setApiResponse("Calling protected backend endpoint...");

    const {
      data: { session },
    } = await supabase.auth.getSession();

    const accessToken = session?.access_token;
    if (!accessToken) {
      setApiResponse("You must sign in first.");
      return;
    }

    const response = await fetch(`${getApiBaseUrl()}/api/v1/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const responseBody = await response.json();
    setApiResponse(JSON.stringify(responseBody, null, 2));
  }

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-xl font-semibold">Auth status</h2>
      <p className="mt-2 text-zinc-600 dark:text-zinc-300">{statusMessage}</p>

      <button
        type="button"
        onClick={callProtectedEndpoint}
        className="mt-4 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Call protected FastAPI route
      </button>

      <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-100 p-4 text-xs dark:bg-zinc-950">
        {apiResponse ?? "No backend call yet."}
      </pre>
    </section>
  );
}
