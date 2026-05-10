import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { destinations } from "@/lib/mockData";
import { Search, Plus, Filter } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/explore")({
  head: () => ({ meta: [{ title: "Explore — Traveloop" }, { name: "description", content: "Discover cities, activities, and experiences for your next trip." }] }),
  component: Explore,
});

const filters = ["All", "Cultural", "Adventure", "Nature", "City", "Food"];

function Explore() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? destinations : destinations.filter(d => d.tag === active);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="font-display text-4xl md:text-6xl font-semibold">Discover your next obsession.</h1>
          <p className="mt-4 text-muted-foreground text-lg">Search cities, browse by vibe, and add favorites to your itinerary.</p>
        </div>

        <div className="mt-10 max-w-2xl mx-auto relative">
          <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search cities, countries, experiences…"
            className="w-full pl-14 pr-5 py-4 rounded-full bg-card border border-border shadow-soft focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-muted-foreground" />
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === f ? "bg-foreground text-background" : "bg-card border border-border hover:bg-muted"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map(d => (
            <article key={d.id} className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-elegant transition-all">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <span className="absolute top-4 left-4 px-2.5 py-1 text-xs font-semibold rounded-full bg-background/90">{d.tag}</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{d.name}</h3>
                    <p className="text-sm text-muted-foreground">{d.country}</p>
                  </div>
                  <button className="grid place-items-center w-10 h-10 rounded-full bg-gradient-sunset text-primary-foreground hover:scale-110 transition-transform" aria-label="Add to trip">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-5 flex justify-between text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Cost index</p>
                    <p className="font-semibold">{d.costIndex}/100</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Avg stay</p>
                    <p className="font-semibold">{d.days} days</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Popularity</p>
                    <p className="font-semibold">★ 4.{8 - (d.costIndex % 3)}</p>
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
