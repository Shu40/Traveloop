import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Compass, Loader2, Info } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Traveloop" }] }),
  component: Login,
});

function Login() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "signin") {
        await login(formData.email, formData.password);
        toast.success("Welcome back!");
      } else {
        if (!formData.name) throw new Error("Name is required");
        if (formData.password.length < 6) throw new Error("Password must be at least 6 characters");
        
        await signup(formData.name, formData.email, formData.password);
        toast.success("Account created successfully!");
      }
      
      navigate({ to: "/dashboard" });
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative bg-gradient-sunset overflow-hidden">
        <div className="absolute inset-0 grid place-items-center p-12 text-primary-foreground">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center gap-2">
              <Compass className="w-7 h-7" strokeWidth={2.5} />
              <span className="font-display text-2xl font-semibold text-white">Travelloop</span>
            </Link>
            <h2 className="mt-12 font-display text-5xl font-semibold leading-tight text-white">
              The world is wide. Plan it well.
            </h2>
            <p className="mt-5 text-lg opacity-90 text-white/90">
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

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            {mode === "signup" && (
              <div>
                <label className="text-sm font-medium">Full name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1.5 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" 
                  placeholder="Jane Wanderer" 
                />
              </div>
            )}
            <div>
              <label className="text-sm font-medium">Email</label>
              <input 
                type="email" 
                name="email"
                required 
                value={formData.email}
                onChange={handleChange}
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" 
                placeholder="you@example.com" 
              />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Password</label>
                {mode === "signin" && <button type="button" className="text-xs text-primary hover:underline">Forgot?</button>}
              </div>
              <input 
                type="password" 
                name="password"
                required 
                value={formData.password}
                onChange={handleChange}
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" 
                placeholder="••••••••" 
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full px-5 py-3.5 rounded-full bg-foreground text-background font-semibold flex items-center justify-center gap-2 disabled:opacity-70 hover:scale-[1.02] transition-transform active:scale-95"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-center text-muted-foreground">
            {mode === "signin" ? "New here?" : "Already have an account?"}{" "}
            <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="font-semibold text-primary hover:underline">
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>

          <div className="mt-8 p-4 rounded-2xl bg-primary/5 border border-primary/20 flex gap-3">
            <Info className="w-5 h-5 text-primary shrink-0" />
            <div className="text-sm">
              <p className="font-semibold text-primary">Hackathon Demo Access</p>
              <p className="text-muted-foreground mt-0.5">
                Email: <code className="bg-background px-1 rounded">demo@traveloop.com</code><br/>
                Pass: <code className="bg-background px-1 rounded">demo123</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
