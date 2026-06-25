export type Product = {
  id: string;
  name: string;
  category: string;
  bestFor: string;
  features: string[];
  priceRange: string;
  pros: string[];
  cons: string[];
  href: string;
};

export const products: Product[] = [
  {
    id: "portable-ac",
    name: "Compact Portable Air Conditioner",
    category: "Portable air conditioner",
    bestFor: "bedrooms, home offices, and short heatwaves",
    features: ["Exhaust hose for a window", "Sleep or quiet mode", "Timer and remote control"],
    priceRange: "£250-£550 / €300-€650",
    pros: ["Fastest renter-friendly cooling", "Can move between rooms", "No permanent installation"],
    cons: ["Needs a window seal", "Noisy compared with split AC", "Uses more electricity than a fan"],
    href: "#affiliate-placeholder",
  },
  {
    id: "dual-hose-ac",
    name: "Dual-Hose Portable AC",
    category: "Dual-hose portable AC",
    bestFor: "larger rooms and hotter climates where single-hose units struggle",
    features: ["Separate intake and exhaust hoses", "Higher cooling capacity", "Better pressure balance"],
    priceRange: "£450-£900 / €500-€1,000",
    pros: ["Cools more efficiently than many single-hose units", "Better for sustained heat", "Useful in open-plan rooms"],
    cons: ["Bulkier", "Harder to find in some European markets", "Still needs careful window sealing"],
    href: "#affiliate-placeholder",
  },
  {
    id: "window-seal",
    name: "Universal Window Sealing Kit",
    category: "Window sealing kit",
    bestFor: "making a portable AC work properly",
    features: ["Zip opening for exhaust hose", "Adhesive or fabric mounting", "Fits many casement windows"],
    priceRange: "£15-£45 / €18-€55",
    pros: ["Cheap upgrade", "Stops hot air leaking back in", "Usually renter-friendly"],
    cons: ["Can look messy", "May not fit unusual windows", "Adhesive can fail in strong sun"],
    href: "#affiliate-placeholder",
  },
  {
    id: "powerful-fan",
    name: "High-Airflow Circulator Fan",
    category: "Powerful fan",
    bestFor: "moving cooler night air and improving comfort without AC",
    features: ["Directional airflow", "Several speed settings", "Compact footprint"],
    priceRange: "£40-£160 / €45-€180",
    pros: ["Low running cost", "Works with open windows at night", "No installation"],
    cons: ["Does not lower room temperature", "Can dry eyes", "Limited help during very hot nights"],
    href: "#affiliate-placeholder",
  },
  {
    id: "blackout-blinds",
    name: "Thermal Blackout Blind or Curtain",
    category: "Blackout blinds/curtains",
    bestFor: "south-facing rooms and bedrooms that overheat before evening",
    features: ["Light-blocking fabric", "Thermal lining", "Made-to-measure or temporary options"],
    priceRange: "£30-£180 / €35-€210",
    pros: ["Prevents heat gain", "Improves sleep", "Useful all year"],
    cons: ["Works best if closed before sun hits", "Can make rooms dark", "Fitting may matter"],
    href: "#affiliate-placeholder",
  },
  {
    id: "window-film",
    name: "Reflective Solar Window Film",
    category: "Reflective window film",
    bestFor: "hot windows where curtains are not enough",
    features: ["Solar heat rejection", "Cut-to-size sheets", "Removable options available"],
    priceRange: "£20-£90 / €25-€110",
    pros: ["Reduces radiant heat", "Keeps daylight", "Good for loft and balcony doors"],
    cons: ["Can affect window appearance", "Lease rules may apply", "Installation takes patience"],
    href: "#affiliate-placeholder",
  },
  {
    id: "dehumidifier",
    name: "Bedroom Dehumidifier",
    category: "Dehumidifier",
    bestFor: "humid flats where sweat does not evaporate well",
    features: ["Humidity target setting", "Laundry mode", "Drain hose option"],
    priceRange: "£120-£300 / €140-€350",
    pros: ["Can make warmth feel less sticky", "Helps damp homes", "Useful outside summer"],
    cons: ["Adds some heat while running", "Not a cooling device", "Needs emptying"],
    href: "#affiliate-placeholder",
  },
  {
    id: "mini-split",
    name: "Air-to-Air Heat Pump / Mini-Split",
    category: "Air-to-air heat pump information card",
    bestFor: "owners who want efficient cooling and shoulder-season heating",
    features: ["Outdoor unit plus indoor head", "High efficiency cooling", "Can provide heating"],
    priceRange: "Often £1,500-£4,000+ / €1,800-€5,000+ installed",
    pros: ["Quiet indoor cooling", "Much more efficient than portable AC", "A long-term home upgrade"],
    cons: ["Needs permission and installation", "Outdoor unit placement matters", "Higher upfront cost"],
    href: "#quote-placeholder",
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}
