const reviews = [
  {
    name: "Sarah Mitchell",
    flag: "🇺🇸",
    quote:
      "Absolutely life-changing! The Everest trek was challenging but our guide made every step feel safe and rewarding. Nepal's beauty is indescribable.",
  },
  {
    name: "James Thornton",
    flag: "🇬🇧",
    quote:
      "Professional team, perfect logistics. The Grand Nepal package was worth every penny — saw rhinos in Chitwan and sunrise from Poon Hill!",
  },
  {
    name: "Yuki Tanaka",
    flag: "🇯🇵",
    quote:
      "The cultural immersion in Kathmandu was incredible. Our guide knew every hidden temple. I'll definitely book again for the Annapurna circuit.",
  },
  {
    name: "Maria Garcia",
    flag: "🇪🇸",
    quote:
      "Seamless experience from start to finish. Hotel quality exceeded expectations, and the team's 24/7 support gave us total peace of mind.",
  },
  {
    name: "Tom Bauer",
    flag: "🇩🇪",
    quote:
      "Everything about our Nepal Highlights trip was perfectly organized. The folk dinner in Kathmandu and lakeside sunrise in Pokhara — magical!",
  },
  {
    name: "Priya Sharma",
    flag: "🇮🇳",
    quote:
      "Wonderful guides, authentic experiences. They really listened to what we wanted and crafted a beautiful custom itinerary. Highly recommended!",
  },
];

export default function Testimonials() {
  const allReviews = [...reviews, ...reviews]; // duplicate for seamless loop

  return (
    <section className="py-24 bg-[#0a1628] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center">
          <span
            className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.25em] mb-4 border border-[#fbbf24]/40 text-[#fbbf24]"
            style={{ background: "rgba(251,191,36,0.1)", fontFamily: "'Raleway', sans-serif" }}
          >
            Traveler Stories
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #fbbf24, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Explorers Say
            </span>
          </h2>
        </div>
      </div>

      {/* Infinite scroll carousel */}
      <div className="relative overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
        <div className="flex gap-6 testimonial-track" style={{ width: "max-content" }}>
          {allReviews.map((r, i) => (
            <div
              key={i}
              className="group flex-shrink-0 w-80 rounded-2xl p-6 border border-white/8 transition-all duration-300 hover:border-[#f97316]/50 cursor-default"
              style={{
                background: "rgba(255,255,255,0.03)",
                boxShadow: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(249,115,22,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {"⭐⭐⭐⭐⭐".split("").map((_, si) => (
                  <span key={si} className="text-[#fbbf24] text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p
                className="text-white/65 text-sm italic leading-relaxed mb-6"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                "{r.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg border border-white/10"
                  style={{ background: "rgba(26,143,193,0.2)" }}
                >
                  👤
                </div>
                <div>
                  <div
                    className="text-white font-semibold text-sm"
                    style={{ fontFamily: "'Raleway', sans-serif" }}
                  >
                    {r.name}
                  </div>
                  <div className="text-[#fbbf24] text-xs">{r.flag} Verified Traveler</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
