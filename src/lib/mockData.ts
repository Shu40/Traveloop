import kyoto from "@/assets/dest-kyoto.jpg";
import marrakech from "@/assets/dest-marrakech.jpg";
import patagonia from "@/assets/dest-patagonia.jpg";
import lisbon from "@/assets/dest-lisbon.jpg";

export const destinations = [
  { id: "kyoto", name: "Kyoto", country: "Japan", image: kyoto, costIndex: 78, days: 5, tag: "Cultural" },
  { id: "marrakech", name: "Marrakech", country: "Morocco", image: marrakech, costIndex: 42, days: 4, tag: "Adventure" },
  { id: "patagonia", name: "Patagonia", country: "Argentina", image: patagonia, costIndex: 65, days: 8, tag: "Nature" },
  { id: "lisbon", name: "Lisbon", country: "Portugal", image: lisbon, costIndex: 58, days: 6, tag: "City" },
];

export const trips = [
  {
    id: "1",
    name: "Mediterranean Escape",
    dates: "Jun 12 – Jun 26, 2026",
    cities: ["Lisbon", "Barcelona", "Santorini"],
    cover: lisbon,
    budget: 4200,
    progress: 78,
  },
  {
    id: "2",
    name: "Japan in Autumn",
    dates: "Oct 04 – Oct 18, 2026",
    cities: ["Tokyo", "Kyoto", "Osaka"],
    cover: kyoto,
    budget: 5800,
    progress: 42,
  },
  {
    id: "3",
    name: "Patagonia Trek",
    dates: "Feb 02 – Feb 16, 2027",
    cities: ["El Chaltén", "Torres del Paine"],
    cover: patagonia,
    budget: 3600,
    progress: 15,
  },
];
