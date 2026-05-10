import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Traveloop" }] }),
  component: Login,
});

function Login() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative bg-gradient-sunset overflow-hidden">
        <div className="absolute inset-0 grid place-items-center p-12 text-primary-foreground">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center gap-2">
              <Compass className="w-7 h-7" strokeWidth={2.5} />
              <span className="font-display text-2xl font-semibold">Traveloop</span>
            </Link>
            <h2 className="mt-12 font-display text-5xl font-semibold leading-tight">
              The world is wide. Plan it well.
            </h2>
            <p className="mt-5 text-lg opacity-90">
              Smart itineraries, transparent budgets, and shareable trips — built for the way real travelers think.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-background/10 blur-3xl" />
      </div>

      <div className="flex items-center justify-center p-8 md:p-12 bg-background">
        <div className="w-full max-w-sm">
          <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-8">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-sunset">
              <Compass className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            <span className="font-display text-xl font-semibold">Traveloop</span>
          </Link>

          <h1 className="font-display text-3xl font-semibold">
            {mode === "signin" ? "Welcome back." : "Create your account."}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "signin" ? "Sign in to continue planning your journeys." : "Start planning trips in under a minute."}
          </p>

          <form className="mt-8 space-y-4" onSubmit={e => e.preventDefault()}>
            {mode === "signup" && (
              <div>
                <label className="text-sm font-medium">Full name</label>
                <input type="text" className="mt-1.5 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="Jane Wanderer" />
              </div>
            )}
            <div>
              <label className="text-sm font-medium">Email</label>
              <input type="email" required className="mt-1.5 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="you@example.com" />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Password</label>
                {mode === "signin" && <button type="button" className="text-xs text-primary hover:underline">Forgot?</button>}
              </div>
              <input type="password" required className="mt-1.5 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full px-5 py-3.5 rounded-full bg-foreground text-background font-semibold">
              {mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-center text-muted-foreground">
            {mode === "signin" ? "New here?" : "Already have an account?"}{" "}
            <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="font-semibold text-primary hover:underline">
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
