"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginSchema, type LoginInput } from "../../_api/auth/auth-schema";
import { useLogin } from "../../_api/auth/auth-hooks";

export default function LoginPage() {
  const router = useRouter();
  const [values, setValues] = React.useState<LoginInput>({
    email: "",
    password: "",
  });
  const [fieldErrors, setFieldErrors] = React.useState<
    Partial<Record<keyof LoginInput, string>>
  >({});
  const [formError, setFormError] = React.useState<string>("");

  const login = useLogin({
    onSuccess: (data) => {
      setFormError("");
      setFieldErrors({});

      try {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(
            "gf_access_token",
            data.accessToken ?? "",
          );
          window.localStorage.setItem(
            "gf_user",
            JSON.stringify(data.user ?? {}),
          );
        }
      } catch {
        // ignore storage errors and still redirect
      }
      router.push("/dashboard" as any);
    },
    onError: (err) => setFormError(err.message),
  });

  function onChange<K extends keyof LoginInput>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    setFormError("");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");

    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof LoginInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0];
        if (k === "email" || k === "password") nextErrors[k] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    login.mutate(parsed.data);
  }

  const isBusy = login.isPending;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Use your email and password to access your account.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            className={[
              "h-11 w-full rounded-xl border bg-white px-3 text-sm outline-none",
              "placeholder:text-zinc-400",
              "focus:ring-4 focus:ring-zinc-200 dark:focus:ring-zinc-800",
              fieldErrors.email
                ? "border-rose-400 focus:border-rose-500 dark:border-rose-500"
                : "border-zinc-200 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-500",
            ].join(" ")}
            placeholder="you@example.com"
            disabled={isBusy}
          />
          {fieldErrors.email ? (
            <p className="text-sm text-rose-600 dark:text-rose-400">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={(e) => onChange("password", e.target.value)}
            className={[
              "h-11 w-full rounded-xl border bg-white px-3 text-sm outline-none",
              "placeholder:text-zinc-400",
              "focus:ring-4 focus:ring-zinc-200 dark:focus:ring-zinc-800",
              fieldErrors.password
                ? "border-rose-400 focus:border-rose-500 dark:border-rose-500"
                : "border-zinc-200 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-500",
            ].join(" ")}
            placeholder="••••••••"
            disabled={isBusy}
          />
          {fieldErrors.password ? (
            <p className="text-sm text-rose-600 dark:text-rose-400">
              {fieldErrors.password}
            </p>
          ) : null}
        </div>

        {formError ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200">
            {formError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isBusy}
          className={[
            "inline-flex h-11 w-full items-center justify-center rounded-xl px-4 text-sm font-medium",
            "bg-zinc-900 text-white shadow-sm",
            "hover:bg-zinc-800 focus:outline-none focus:ring-4 focus:ring-zinc-200",
            "disabled:cursor-not-allowed disabled:opacity-70",
            "dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus:ring-zinc-800",
          ].join(" ")}
        >
          {isBusy ? "Logging in…" : "Log in"}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-300">
        <Link
          href="/"
          className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 dark:decoration-zinc-700 dark:hover:text-white"
        >
          Back to home
        </Link>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          API:{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
            {process.env.NEXT_PUBLIC_API_BASE_URL ? "public" : "env"}
          </code>
        </span>
      </div>
    </div>
  );
}
