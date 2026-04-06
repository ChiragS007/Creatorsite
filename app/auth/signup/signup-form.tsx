"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AuthFormCard } from "@/components/auth/AuthFormCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");

  useEffect(() => {
    const pre = searchParams.get("email");
    if (pre) setEmail(pre);
  }, [searchParams]);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const supabase = createClient();
    const origin = window.location.origin;
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${origin}/auth/callback` },
    });
    setLoading(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    if (data.session) {
      router.push("/auth/onboarding");
      router.refresh();
      return;
    }
    setMessage(
      "Check your email for a confirmation link. After confirming, sign in here.",
    );
  }

  async function onGoogle() {
    setLoading(true);
    setMessage(null);
    const supabase = createClient();
    const origin = window.location.origin;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${origin}/auth/callback` },
    });
    setLoading(false);
    if (error) setMessage(error.message);
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:text-base">
          One account — choose brand or creator onboarding next. Audience fit and
          reliability tools unlock after sign-up.
        </p>
      </div>

      <AuthFormCard>
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="signup-email"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-label"
            >
              Email
            </label>
            <Input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor="signup-password"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-label"
            >
              Password
            </label>
            <Input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <p className="mt-1.5 text-xs text-label">
              At least 8 characters. Use a unique password you don’t reuse
              elsewhere.
            </p>
          </div>
          {message ? (
            <p
              className="rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink"
              role="status"
            >
              {message}
            </p>
          ) : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating account…" : "Continue"}
          </Button>
        </form>

        <div className="my-8 flex items-center gap-3">
          <div className="h-px flex-1 bg-line" />
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-label">
            or
          </span>
          <div className="h-px flex-1 bg-line" />
        </div>

        <Button
          type="button"
          variant="secondary"
          className="w-full"
          onClick={onGoogle}
          disabled={loading}
        >
          Continue with Google
        </Button>

        <p className="mt-8 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </AuthFormCard>

      <p className="mt-8 text-center text-sm text-label">
        <Link href="/" className="font-medium text-muted hover:text-accent hover:underline">
          ← Return to homepage
        </Link>
      </p>
    </div>
  );
}
