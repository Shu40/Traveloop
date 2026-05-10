import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { trips } from "@/lib/mockData";
import { Plus, Calendar, MapPin, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/trips")({
  head: () => ({ meta: [{ title: "My Trips — Traveloop" }, { name: "description", content: "All your travel plans in one place." }] }),
  component: Trips,
});

function Trips() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-semibold">My trips</h1>
            <p className="mt-2 text-muted-foreground">{trips.length} adventures in motion.</p>
          </div>
          <Link to="/plan" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-foreground text-background font-semibold">
            <Plus className="w-4 h-4" /> New trip
          </Link>
        </div>

        <div className="mt-10 space-y-4">
          {trips.map(t => (
            <article key={t.id} className="group flex flex-col md:flex-row gap-5 p-5 rounded-2xl bg-card border border-border hover:shadow-elegant transition-all">
              <div className="md:w-56 aspect-[16/10] md:aspect-auto rounded-xl overflow-hidden flex-shrink-0">
                <img src={t.cover} alt={t.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{t.name}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {t.dates}</span>
                      <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {t.cities.length} cities</span>
                      <span className="font-semibold text-foreground">${t.budget.toLocaleString()}</span>
                    </div>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground" aria-label="More">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {t.cities.map(c => <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-muted">{c}</span>)}
                </div>
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <div className="flex-1 max-w-xs">
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-gradient-sunset" style={{ width: `${t.progress}%` }} />
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground">{t.progress}% planned</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-full text-sm font-semibold border border-border hover:bg-muted">View</button>
                    <button className="px-4 py-2 rounded-full text-sm font-semibold bg-foreground text-background">Edit</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
