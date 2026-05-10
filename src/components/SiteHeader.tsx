import { Link, useNavigate } from "@tanstack/react-router";
import { Compass, LogOut, User } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/trips", label: "My Trips" },
  { to: "/explore", label: "Explore" },
  { to: "/plan", label: "Plan a Trip" },
] as const;

export function SiteHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    toast.success("Signed out successfully");
    navigate({ to: "/login" });
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/75 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-sunset shadow-glow group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Travel<span className="text-gradient-sunset">loop</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "px-3 py-2 text-sm font-medium text-foreground rounded-lg bg-muted" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-xs font-semibold text-foreground">{user.name}</p>
                <p className="text-[10px] text-muted-foreground">{user.email}</p>
              </div>
              <button
                onClick={handleSignOut}
                className="grid place-items-center w-9 h-9 rounded-xl bg-muted text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all group"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/plan"
                className="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-full bg-foreground text-background hover:opacity-90 transition-opacity"
              >
                Start planning
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
