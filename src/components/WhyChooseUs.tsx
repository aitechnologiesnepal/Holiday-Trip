import { useEffect, useRef } from "react";

const features = [
  {
    icon: "🧭",
    title: "Expert Guides",
    desc: "Our certified mountain guides have decades of experience leading treks across Nepal's most dramatic terrain.",
    color: "#1a8fc1",
  },
  {
    icon: "📋",
    title: "Custom Itineraries",
    desc: "Every journey is tailored to your pace, interests, and fitness level for a truly personal experience.",
    color: "#f97316",
  },
  {
    icon: "🏨",
    title: "Handpicked Hotels",
    desc: "We carefully curate accommodations that blend comfort, culture, and authentic Nepali hospitality.",
    color: "#fbbf24",
  },
  {
    icon: "📞",
    title: "24/7 Support",
    desc: "From planning to your safe return home, our dedicated team is always available to assist you.",
    color: "#2d7a3a",
  },
];

export default function WhyChooseUs() {
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    featureRefs.current.forEach((el) => el && observer.observe(el));
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-[#0a1628] relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-5"
        style={{ background: "radial-gradient(circle, #2d7a3a, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT — Visual Orb */}
          <div ref={sectionRef} className="reveal flex justify-center items-center relative">
            {/* Central orb */}
            <div
              className="relative w-72 h-72 md:w-80 md:h-80 rounded-full flex items-center justify-center text-6xl"
              style={{
                background: "radial-gradient(circle at 35% 35%, #1a8fc1, #0a2a50)",
                boxShadow: "0 0 80px 20px rgba(26,143,193,0.35), inset 0 0 60px rgba(0,0,0,0.4)",
              }}
            >
              <span style={{ textShadow: "0 0 30px rgba(255,255,255,0.5)" }}>🧭</span>

              {/* Orbit rings */}
              <div
                className="orbit-ring-1 absolute inset-[-30px] rounded-full border border-[#1a8fc1]/30"
                style={{ borderStyle: "dashed" }}
              />
              <div
                className="orbit-ring-2 absolute inset-[-60px] rounded-full border border-[#f97316]/20"
                style={{ borderStyle: "dashed" }}
              />
              <div
                className="orbit-ring-3 absolute inset-[-90px] rounded-full border border-[#2d7a3a]/15"
                style={{ borderStyle: "dashed" }}
              />
            </div>

            {/* Floating badge: Award Winning */}
            <div
              className="float-up-down absolute top-4 -right-4 md:right-4 bg-[#0a2040] border border-[#f97316]/40 rounded-xl px-4 py-2.5 text-center shadow-xl"
              style={{ animationDelay: "0s" }}
            >
              <div className="text-lg mb-0.5">🏆</div>
              <div className="text-white text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "'Raleway', sans-serif" }}>
                Award Winning
              </div>
            </div>

            {/* Floating badge: 100% Safe */}
            <div
              className="float-up-down absolute bottom-8 -left-4 md:left-4 bg-[#0a2040] border border-[#2d7a3a]/50 rounded-xl px-4 py-2.5 text-center shadow-xl"
              style={{ animationDelay: "2s" }}
            >
              <div className="text-lg mb-0.5">🛡️</div>
              <div className="text-white text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "'Raleway', sans-serif" }}>
                100% Safe
              </div>
            </div>
          </div>

          {/* RIGHT — Feature List */}
          <div>
            <span
              className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.25em] mb-4 border border-[#1a8fc1]/40 text-[#1a8fc1]"
              style={{ background: "rgba(26,143,193,0.1)", fontFamily: "'Raleway', sans-serif" }}
            >
              Why Choose Us
            </span>
            <h2
              className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Nepal's Most Trusted
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #f97316, #fbbf24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Travel Experts
              </span>
            </h2>
            <p
              className="text-white/50 text-sm mb-10 max-w-md leading-relaxed"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              For over 15 years, we've been crafting unforgettable adventures with a deep
              commitment to safety, sustainability, and genuine cultural immersion.
            </p>

            <div className="flex flex-col gap-5">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  ref={(el) => (featureRefs.current[i] = el)}
                  className={`feature-item flex items-start gap-4 delay-${(i + 1) * 100}`}
                >
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: `${f.color}22`, border: `1px solid ${f.color}44` }}
                  >
                    {f.icon}
                  </div>
                  <div>
                    <h4
                      className="text-white font-bold mb-1 text-base"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {f.title}
                    </h4>
                    <p
                      className="text-white/50 text-sm leading-relaxed"
                      style={{ fontFamily: "'Raleway', sans-serif" }}
                    >
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
