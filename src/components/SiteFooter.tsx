import { Compass } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-sunset">
              <Compass className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            <span className="font-display text-xl font-semibold">
              Travel<span className="text-gradient-sunset">loop</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Personalized, intelligent, and collaborative travel planning. Dream it, design it,
            live it.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/plan" className="hover:text-foreground">Plan a trip</Link></li>
            <li><Link to="/explore" className="hover:text-foreground">Explore cities</Link></li>
            <li><Link to="/trips" className="hover:text-foreground">My trips</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>About</li>
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs text-muted-foreground flex justify-between">
          <span>© {new Date().getFullYear()} Traveloop. All rights reserved.</span>
          <span>Crafted for wanderers ✦</span>
        </div>
      </div>
    </footer>
  );
}
