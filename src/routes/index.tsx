import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { destinations } from "@/lib/mockData";
import hero from "@/assets/hero-travel.jpg";
import { ArrowRight, MapPin, Calendar, Wallet, Share2, Sparkles, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Traveloop — Plan unforgettable multi-city trips" },
      { name: "description", content: "Build day-by-day itineraries, track budgets, and share trips with friends. Traveloop turns wanderlust into a real plan." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Stats />
      <Features />
      <Destinations />
      <HowItWorks />
      <CTA />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> Hackathon edition · v1.0
          </span>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
            Plan trips you'll <em className="not-italic text-gradient-sunset">actually</em> take.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Traveloop is your personal travel studio — design multi-city itineraries,
            estimate budgets in real time, and share polished plans with the people you love.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/plan"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-background font-semibold shadow-elegant hover:scale-[1.02] transition-transform"
            >
              Plan a new trip <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-border bg-card font-semibold hover:bg-muted transition-colors"
            >
              Explore destinations
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[0,1,2,3].map(i => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-background bg-gradient-sunset" style={{ filter: `hue-rotate(${i*40}deg)` }} />
              ))}
            </div>
            <span>Joined by <strong className="text-foreground">12,400+</strong> travelers this month</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant">
            <img src={hero} alt="Santorini sunset" width={1920} height={1080} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-background/95 backdrop-blur p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Next up</p>
                  <p className="font-display text-lg font-semibold">Santorini, Greece</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">Day 4 of 14</span>
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Jun 16</span>
                <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Oia</span>
                <span className="inline-flex items-center gap-1"><Wallet className="w-3.5 h-3.5" /> €240/day</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block absolute -top-6 -left-6 w-32 h-32 rounded-full bg-gradient-sunset blur-3xl opacity-50 -z-10" />
          <div className="hidden md:block absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-ocean blur-3xl opacity-30 -z-10" />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { v: "190+", l: "Countries" },
    { v: "12.4k", l: "Trips planned" },
    { v: "$2.1M", l: "Budgets tracked" },
    { v: "4.9★", l: "Avg rating" },
  ];
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map(s => (
          <div key={s.l}>
            <div className="font-display text-3xl md:text-4xl font-semibold">{s.v}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: MapPin, title: "Multi-city itineraries", desc: "Add stops, set durations, drag to reorder. Your trip flow, visualized." },
    { icon: Wallet, title: "Smart budget tracking", desc: "Auto-estimates by city, transport, stay, and activities — alerts before you overspend." },
    { icon: Calendar, title: "Day-by-day timeline", desc: "Toggle between calendar and list view. Every hour planned, every gap intentional." },
    { icon: Share2, title: "Shareable plans", desc: "Public URLs, social embeds, and a one-click 'Copy Trip' for your friends." },
    { icon: CheckCircle2, title: "Packing checklists", desc: "Categorized lists per trip — clothing, docs, electronics. Never forget the charger again." },
    { icon: Sparkles, title: "Discover & inspire", desc: "Search cities by cost index, vibe, and popularity. Find your next obsession." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Why Traveloop</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold">Every tool a traveler needs, in one place.</h2>
      </div>
      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="group p-7 rounded-2xl bg-card border border-border hover:shadow-elegant hover:-translate-y-1 transition-all">
            <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-sunset shadow-glow">
              <Icon className="w-5 h-5 text-primary-foreground" />
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Destinations() {
  return (
    <section className="bg-card border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider">Trending now</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold">Where wanderers are headed.</h2>
          </div>
          <Link to="/explore" className="inline-flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all">
            See all destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destinations.map(d => (
            <div key={d.id} className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer">
              <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-background/90 text-foreground">{d.tag}</span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-background">
                <h3 className="font-display text-2xl font-semibold">{d.name}</h3>
                <p className="text-sm opacity-80">{d.country} · {d.days} days avg</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Create a trip", d: "Name it, pick dates, set the vibe. Takes 30 seconds." },
    { n: "02", t: "Add stops & activities", d: "Search cities, drop them on your itinerary, fill the days." },
    { n: "03", t: "Track the budget", d: "Auto-totals across transport, stay, food, and experiences." },
    { n: "04", t: "Share & go", d: "Send a public link, or export a packing list and head out." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">How it works</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold">From dream to itinerary in minutes.</h2>
      </div>
      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map(s => (
          <div key={s.n} className="relative">
            <div className="font-display text-6xl font-semibold text-gradient-sunset opacity-90">{s.n}</div>
            <h3 className="mt-3 font-display text-xl font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-sunset p-12 md:p-16 shadow-elegant">
        <div className="relative z-10 max-w-2xl text-primary-foreground">
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
            Your next adventure starts with one click.
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Join thousands of travelers turning daydreams into detailed itineraries.
          </p>
          <Link
            to="/plan"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-background text-foreground font-semibold hover:scale-[1.02] transition-transform"
          >
            Start planning free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-background/10 blur-3xl" />
        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-background/20 blur-2xl" />
      </div>
    </section>
  );
}
