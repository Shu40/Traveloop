import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useState } from "react";
import { Plus, GripVertical, Trash2, MapPin, Calendar, Wallet, Sparkles } from "lucide-react";

export const Route = createFileRoute("/plan")({
  head: () => ({ meta: [{ title: "Plan a trip — Traveloop" }, { name: "description", content: "Build your itinerary stop by stop, day by day." }] }),
  component: Plan,
});

interface Stop { id: string; city: string; country: string; days: number; budget: number; }

function Plan() {
  const [name, setName] = useState("My summer escape");
  const [start, setStart] = useState("2026-06-12");
  const [end, setEnd] = useState("2026-06-26");
  const [stops, setStops] = useState<Stop[]>([
    { id: "1", city: "Lisbon", country: "Portugal", days: 4, budget: 900 },
    { id: "2", city: "Barcelona", country: "Spain", days: 5, budget: 1300 },
    { id: "3", city: "Santorini", country: "Greece", days: 5, budget: 2000 },
  ]);
  const [newCity, setNewCity] = useState("");

  const addStop = () => {
    if (!newCity.trim()) return;
    setStops([...stops, { id: Date.now().toString(), city: newCity, country: "—", days: 3, budget: 700 }]);
    setNewCity("");
  };
  const removeStop = (id: string) => setStops(stops.filter(s => s.id !== id));
  const totalBudget = stops.reduce((a, s) => a + s.budget, 0);
  const totalDays = stops.reduce((a, s) => a + s.days, 0);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> New trip
          </span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold">Design your itinerary.</h1>
          <p className="mt-3 text-muted-foreground text-lg">Add stops, set durations, watch the budget balance itself.</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1fr_360px] gap-8">
          <div className="space-y-8">
            {/* Trip details */}
            <section className="p-6 md:p-8 rounded-2xl bg-card border border-border shadow-soft">
              <h2 className="font-display text-xl font-semibold mb-5">Trip details</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-sm font-medium">Trip name</label>
                  <input value={name} onChange={e => setName(e.target.value)} className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" />
                </div>
                <div>
                  <label className="text-sm font-medium">Start date</label>
                  <input type="date" value={start} onChange={e => setStart(e.target.value)} className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" />
                </div>
                <div>
                  <label className="text-sm font-medium">End date</label>
                  <input type="date" value={end} onChange={e => setEnd(e.target.value)} className="mt-1.5 w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/40" />
                </div>
              </div>
            </section>

            {/* Stops */}
            <section className="p-6 md:p-8 rounded-2xl bg-card border border-border shadow-soft">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-xl font-semibold">Stops</h2>
                <span className="text-sm text-muted-foreground">{stops.length} cities · {totalDays} days</span>
              </div>

              <ul className="space-y-3">
                {stops.map((s, i) => (
                  <li key={s.id} className="group flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-primary/40 transition-colors">
                    <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                    <span className="grid place-items-center w-9 h-9 rounded-full bg-gradient-sunset text-primary-foreground font-semibold text-sm">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg font-semibold leading-tight">{s.city}</p>
                      <p className="text-xs text-muted-foreground">{s.country} · {s.days} days · ${s.budget}</p>
                    </div>
                    <input
                      type="number"
                      value={s.days}
                      onChange={e => setStops(stops.map(x => x.id === s.id ? { ...x, days: +e.target.value || 1 } : x))}
                      className="w-16 px-2 py-1.5 text-sm rounded-lg bg-muted border border-border text-center"
                    />
                    <button onClick={() => removeStop(s.id)} className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10" aria-label="Remove">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex gap-2">
                <input
                  value={newCity}
                  onChange={e => setNewCity(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addStop()}
                  placeholder="Add a city…"
                  className="flex-1 px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <button onClick={addStop} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-foreground text-background font-semibold">
                  <Plus className="w-4 h-4" /> Add stop
                </button>
              </div>
            </section>

            {/* Day-by-day preview */}
            <section className="p-6 md:p-8 rounded-2xl bg-card border border-border shadow-soft">
              <h2 className="font-display text-xl font-semibold mb-5">Timeline preview</h2>
              <div className="space-y-3">
                {stops.map((s, i) => (
                  <div key={s.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      {i < stops.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                    </div>
                    <div className="pb-5 flex-1">
                      <p className="font-display font-semibold">{s.city}</p>
                      <p className="text-xs text-muted-foreground">Day {stops.slice(0, i).reduce((a, x) => a + x.days, 0) + 1} → Day {stops.slice(0, i + 1).reduce((a, x) => a + x.days, 0)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Budget sidebar */}
          <aside className="lg:sticky lg:top-24 self-start space-y-5">
            <div className="p-6 rounded-2xl bg-gradient-sunset text-primary-foreground shadow-glow">
              <p className="text-sm opacity-90">Estimated total</p>
              <p className="mt-2 font-display text-5xl font-semibold">${totalBudget.toLocaleString()}</p>
              <p className="mt-1 text-sm opacity-90">≈ ${Math.round(totalBudget / Math.max(totalDays, 1))}/day</p>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border space-y-3">
              <h3 className="font-semibold">Breakdown</h3>
              {[
                { l: "Stays", v: Math.round(totalBudget * 0.45), c: "bg-primary" },
                { l: "Transport", v: Math.round(totalBudget * 0.25), c: "bg-ocean" },
                { l: "Activities", v: Math.round(totalBudget * 0.18), c: "bg-sunset" },
                { l: "Food", v: Math.round(totalBudget * 0.12), c: "bg-foreground" },
              ].map(b => (
                <div key={b.l}>
                  <div className="flex justify-between text-sm mb-1"><span>{b.l}</span><span className="font-semibold">${b.v.toLocaleString()}</span></div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full ${b.c}`} style={{ width: `${(b.v / totalBudget) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border space-y-2.5 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="w-4 h-4" /> {stops.length} stops</div>
              <div className="flex items-center gap-2 text-muted-foreground"><Calendar className="w-4 h-4" /> {totalDays} days</div>
              <div className="flex items-center gap-2 text-muted-foreground"><Wallet className="w-4 h-4" /> Within budget</div>
            </div>
            <button className="w-full px-6 py-3.5 rounded-full bg-foreground text-background font-semibold">Save trip</button>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
