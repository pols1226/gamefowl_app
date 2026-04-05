"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

type StoredUser = {
  id?: string;
  email?: string;
  name?: string | null;
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = React.useState<StoredUser | null>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const token =
        typeof window !== "undefined"
          ? window.localStorage.getItem("gf_access_token")
          : null;

      if (!token) {
        router.replace("/login");
        return;
      }

      const rawUser =
        typeof window !== "undefined"
          ? window.localStorage.getItem("gf_user")
          : null;
      setUser(rawUser ? (JSON.parse(rawUser) as StoredUser) : null);
    } catch {
      router.replace("/login");
      return;
    } finally {
      setReady(true);
    }
  }, [router]);

  function handleLogout() {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("gf_access_token");
        window.localStorage.removeItem("gf_user");
      }
    } catch {
      // ignore
    } finally {
      router.replace("/login");
    }
  }

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
        <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-4 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Loading dashboard…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-zinc-50 px-4 py-10 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Gamefowl Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              Welcome back{user?.name ? `, ${user.name}` : ""}.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-9 items-center justify-center rounded-full border border-zinc-300 px-4 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            Log out
          </button>
        </header>

        <main className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
              Overview
            </h2>
            <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300">
              This is a placeholder dashboard. You can plug in your gamefowl
              stats, matches, and other widgets here.
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
              Account
            </h2>
            <div className="mt-2 space-y-1 text-xs text-zinc-600 dark:text-zinc-300">
              <p>
                <span className="font-medium">Email:</span>{" "}
                {user?.email ?? "—"}
              </p>
              <p>
                <span className="font-medium">User ID:</span>{" "}
                {user?.id ?? "—"}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/60 p-4 text-xs text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-400">
            Add more cards here for matches, farms, schedules, etc.
          </section>
        </main>
      </div>
    </div>
  );
}

