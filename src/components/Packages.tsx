import { useEffect, useRef } from "react";

const packages = [
  {
    emoji: "🌄",
    name: "Nepal Highlights",
    duration: "7 Days / 6 Nights",
    price: "$799",
    featured: false,
    features: [
      "Kathmandu Valley Tour",
      "Pokhara Lakeside Stay",
      "Guided Cultural Tours",
      "Airport Transfers",
      "3-Star Accommodation",
      "Daily Breakfast",
    ],
  },
  {
    emoji: "🏔️",
    name: "Everest Trek",
    duration: "14 Days / 13 Nights",
    price: "$1,899",
    featured: true,
    features: [
      "Everest Base Camp Trek",
      "Lukla Flights Included",
      "Expert Sherpa Guides",
      "Tea House Lodging",
      "All Meals Included",
      "Emergency Evacuation",
    ],
  },
  {
    emoji: "🦅",
    name: "Grand Nepal",
    duration: "21 Days / 20 Nights",
    price: "$3,299",
    featured: false,
    features: [
      "Complete Nepal Circuit",
      "Annapurna Trek",
      "Chitwan Safari",
      "Luxury Lodges",
      "Private Guide & Porter",
      "All-Inclusive Package",
    ],
  },
];

export default function Packages() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="packages" className="py-24 bg-[#060e1a] relative overflow-hidden">
      {/* Floating decorations */}
      <div
        className="absolute top-20 left-10 text-5xl opacity-10 pointer-events-none"
        style={{ transform: "rotate(-15deg)" }}
      >
        ✈️
      </div>
      <div
        className="absolute bottom-20 right-10 text-6xl opacity-10 pointer-events-none"
        style={{ transform: "rotate(15deg)" }}
      >
        🌏
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.25em] mb-4 border border-[#fbbf24]/40 text-[#fbbf24]"
            style={{ background: "rgba(251,191,36,0.1)", fontFamily: "'Raleway', sans-serif" }}
          >
            Travel Packages
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Choose Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #f97316, #fbbf24)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Adventure
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, i) => (
            <div
              key={pkg.name}
              ref={(el) => (cardRefs.current[i] = el)}
              className={`reveal flex flex-col rounded-2xl overflow-hidden transition-all duration-500 delay-${(i + 1) * 200} ${
                pkg.featured
                  ? "border-2 border-[#f97316]"
                  : "border border-white/10"
              }`}
              style={{
                background: pkg.featured
                  ? "linear-gradient(160deg, #1a1a2e 0%, #162035 50%, #1a1205 100%)"
                  : "rgba(255,255,255,0.03)",
                boxShadow: pkg.featured ? "0 0 40px rgba(249,115,22,0.3), inset 0 0 60px rgba(249,115,22,0.03)" : "none",
              }}
            >
              {pkg.featured && (
                <div
                  className="text-center py-2 text-xs font-bold uppercase tracking-widest text-white"
                  style={{
                    background: "linear-gradient(135deg, #f97316, #fbbf24)",
                    fontFamily: "'Raleway', sans-serif",
                  }}
                >
                  ⭐ Most Popular
                </div>
              )}

              <div className="p-8 flex flex-col flex-1">
                <div className="text-5xl mb-4 text-center">{pkg.emoji}</div>
                <h3
                  className="text-xl font-bold text-white text-center mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {pkg.name}
                </h3>
                <p
                  className="text-white/40 text-xs text-center uppercase tracking-wider mb-6"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {pkg.duration}
                </p>

                <div className="text-center mb-8">
                  <span
                    className="text-5xl font-black"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      background: pkg.featured
                        ? "linear-gradient(135deg, #f97316, #fbbf24)"
                        : "linear-gradient(135deg, #fff, rgba(255,255,255,0.8))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {pkg.price}
                  </span>
                  <span
                    className="text-white/30 text-sm ml-1"
                    style={{ fontFamily: "'Raleway', sans-serif" }}
                  >
                    /person
                  </span>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-white/70 text-sm"
                      style={{ fontFamily: "'Raleway', sans-serif" }}
                    >
                      <span className="text-[#2d7a3a] text-base">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`btn-magnetic mt-auto text-center py-3.5 rounded-full font-bold text-sm uppercase tracking-widest transition-all ${
                    pkg.featured
                      ? "text-white shadow-lg"
                      : "text-white/80 border border-white/20 hover:border-[#f97316] hover:text-[#f97316]"
                  }`}
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    ...(pkg.featured
                      ? {
                          background: "linear-gradient(135deg, #f97316, #fbbf24)",
                          boxShadow: "0 6px 25px rgba(249,115,22,0.4)",
                        }
                      : {}),
                  }}
                >
                  Book This Package
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
