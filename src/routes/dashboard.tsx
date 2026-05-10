import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { trips, destinations } from "@/lib/mockData";
import { Plus, MapPin, Calendar, TrendingUp, Wallet } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Traveloop" }, { name: "description", content: "Your trips, budgets, and travel inspiration at a glance." }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back, traveler ✦</p>
            <h1 className="mt-1 font-display text-4xl md:text-5xl font-semibold">Where to next?</h1>
          </div>
          <Link to="/plan" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-foreground text-background font-semibold">
            <Plus className="w-4 h-4" /> Plan new trip
          </Link>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            { icon: MapPin, label: "Active trips", value: "3", tone: "primary" },
            { icon: Wallet, label: "Total budget", value: "$13,600", tone: "ocean" },
            { icon: TrendingUp, label: "Days planned", value: "42", tone: "sunset" },
          ].map((s) => (
            <div key={s.label} className="p-6 rounded-2xl bg-card border border-border shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-sunset">
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </span>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
              <p className="mt-4 font-display text-3xl font-semibold">{s.value}</p>
            </div>
          ))}
        </div>

        <section className="mt-14">
          <div className="flex items-end justify-between mb-6">
            <h2 className="font-display text-2xl font-semibold">Upcoming trips</h2>
            <Link to="/trips" className="text-sm font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {trips.map(t => (
              <article key={t.id} className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-elegant transition-all">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={t.cover} alt={t.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{t.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {t.dates}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {t.cities.map(c => (
                      <span key={c} className="text-xs px-2 py-1 rounded-full bg-muted text-foreground">{c}</span>
                    ))}
                  </div>
                  <div className="mt-5">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-muted-foreground">Planning progress</span>
                      <span className="font-semibold">{t.progress}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-gradient-sunset" style={{ width: `${t.progress}%` }} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold mb-6">Inspiration for you</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {destinations.map(d => (
              <div key={d.id} className="relative aspect-square rounded-2xl overflow-hidden group">
                <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-background">
                  <h3 className="font-display text-lg font-semibold">{d.name}</h3>
                  <p className="text-xs opacity-80">{d.country}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
