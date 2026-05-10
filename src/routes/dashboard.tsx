import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/api";
import { destinations as mockDestinations } from "@/lib/mockData";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Plus, MapPin, Calendar, TrendingUp, Wallet, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Traveloop" }, { name: "description", content: "Your trips, budgets, and travel inspiration at a glance." }] }),
  component: Dashboard,
});

function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate({ to: "/login" });
      return;
    }

    if (user) {
      apiRequest("/trips")
        .then(data => {
          setTrips(data.data.trips || []);
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to fetch trips", err);
          setLoading(false);
        });
    }
  }, [user, authLoading]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <h2 className="text-xl font-semibold mb-2">Preparing your workspace...</h2>
        <p className="text-muted-foreground">Gathering your upcoming trips and inspirations.</p>
      </div>
    );
  }

  const stats = [
    { label: "Active Trips", value: trips.length, icon: Calendar },
    { label: "Planned Destinations", value: "12", icon: MapPin },
    { label: "Total Budget", value: "$4,250", icon: Wallet },
    { label: "Travel Points", value: "840", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground text-lg">Your next adventure is just a few clicks away.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-muted/50 border border-border/50 group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-semibold">Your Trips</h2>
            <Link to="/plan" className="flex items-center gap-2 text-primary font-semibold hover:underline">
              <Plus className="w-4 h-4" />
              New Trip
            </Link>
          </div>

          {trips.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {trips.map(trip => (
                <div key={trip._id} className="group relative rounded-3xl border border-border overflow-hidden hover:border-primary/50 transition-all">
                  <div className="aspect-[16/9] bg-muted relative overflow-hidden">
                    <img src={trip.coverImage || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"} alt={trip.tripName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md text-xs font-semibold capitalize">
                      {trip.status || "Upcoming"}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{trip.tripName}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {trip.destinationsCount || 0} destinations
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : 'TBD'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 rounded-[2rem] border-2 border-dashed border-border flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Plus className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-1">No trips planned yet</h3>
              <p className="text-muted-foreground mb-6">Start planning your dream vacation today.</p>
              <Link to="/plan" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold">
                Start Planning
              </Link>
            </div>
          )}
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold mb-6">Inspiration for you</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockDestinations.map(d => (
              <div key={d.id} className="relative aspect-square rounded-2xl overflow-hidden group">
                <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="font-bold text-white text-lg">{d.name}</p>
                  <p className="text-white/70 text-sm">{d.days} days trip</p>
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
