export default function CTASection() {
  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a2a50 0%, #1a8fc1 50%, #2d7a3a 100%)",
      }}
    >
      {/* Radial glow */}
      <div className="radial-glow absolute inset-0 pointer-events-none" />

      {/* Stars decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="star absolute rounded-full bg-white"
            style={
              {
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                "--twinkle-dur": `${(Math.random() * 3 + 2).toFixed(1)}s`,
                "--twinkle-delay": `${(Math.random() * 4).toFixed(1)}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <span
          className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.25em] mb-6 border border-white/30 text-white/80"
          style={{ background: "rgba(255,255,255,0.1)", fontFamily: "'Raleway', sans-serif" }}
        >
          ✈️ Start Your Journey
        </span>

        <h2
          className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif", textShadow: "0 4px 30px rgba(0,0,0,0.3)" }}
        >
          Ready to Explore
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #fbbf24, #f97316)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Nepal?
          </span>
        </h2>

        <p
          className="text-white/70 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          Let us craft your perfect Himalayan adventure. Get a free, personalized itinerary
          and quote from our expert travel consultants today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:info@holidaytripnepal.com"
            className="btn-magnetic px-10 py-4 rounded-full text-white font-bold text-sm uppercase tracking-widest shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #f97316, #fbbf24)",
              boxShadow: "0 8px 40px rgba(249,115,22,0.5)",
              fontFamily: "'Raleway', sans-serif",
            }}
          >
            Get Free Quote
          </a>
          <a
            href="tel:+977-1-4000000"
            className="btn-magnetic px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest border-2 border-white/50 hover:border-white text-white transition-all"
            style={{
              fontFamily: "'Raleway', sans-serif",
              backdropFilter: "blur(10px)",
              background: "rgba(255,255,255,0.1)",
            }}
          >
            📞 Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
