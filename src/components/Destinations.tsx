import { useEffect, useRef } from "react";
import everestImg from "@/assets/everest.jpg";
import kathmanduImg from "@/assets/kathmandu.jpg";
import chitwanImg from "@/assets/chitwan.jpg";

const destinations = [
  {
    name: "Everest Base Camp",
    emoji: "🏔️",
    tag: "Trekking",
    tagColor: "#1a8fc1",
    description:
      "Trek to the foot of the world's highest peak at 5,364m. Experience Sherpa culture, stunning glaciers, and breathtaking panoramas.",
    img: everestImg,
    gradient: "linear-gradient(180deg, rgba(26,143,193,0.3) 0%, rgba(10,22,40,0.95) 100%)",
  },
  {
    name: "Kathmandu Valley",
    emoji: "🛕",
    tag: "Culture",
    tagColor: "#f97316",
    description:
      "Explore UNESCO World Heritage temples, vibrant bazaars, and ancient Newari architecture in Nepal's mystical capital city.",
    img: kathmanduImg,
    gradient: "linear-gradient(180deg, rgba(249,115,22,0.3) 0%, rgba(10,22,40,0.95) 100%)",
  },
  {
    name: "Chitwan Safari",
    emoji: "🦏",
    tag: "Wildlife",
    tagColor: "#2d7a3a",
    description:
      "Embark on an unforgettable jungle safari spotting Bengal tigers, one-horned rhinos, and exotic birds in Chitwan National Park.",
    img: chitwanImg,
    gradient: "linear-gradient(180deg, rgba(45,122,58,0.3) 0%, rgba(10,22,40,0.95) 100%)",
  },
];

export default function Destinations() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="destinations" className="py-24 bg-[#060e1a] relative overflow-hidden">
      {/* Background subtle glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none opacity-10"
        style={{ background: "radial-gradient(ellipse, #1a8fc1, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.25em] mb-4 border border-[#f97316]/40 text-[#f97316]"
            style={{ background: "rgba(249,115,22,0.1)", fontFamily: "'Raleway', sans-serif" }}
          >
            Top Destinations
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Discover Nepal's
            <span
              style={{
                background: "linear-gradient(135deg, #1a8fc1, #2d7a3a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {" "}Wonders
            </span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {destinations.map((d, i) => (
            <div
              key={d.name}
              ref={(el) => (cardRefs.current[i] = el)}
              className={`reveal card-glow group relative rounded-2xl overflow-hidden cursor-pointer ${
                i === 1 ? "md:mt-12" : ""
              } delay-${(i + 1) * 200}`}
              style={{ height: "480px" }}
            >
              {/* Background Image */}
              <img
                src={d.img}
                alt={d.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{ background: d.gradient }}
              />

              {/* Emoji — center */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 text-6xl group-hover:scale-110 transition-transform duration-300 drop-shadow-2xl">
                {d.emoji}
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
                    style={{ background: d.tagColor, fontFamily: "'Raleway', sans-serif" }}
                  >
                    {d.tag}
                  </span>
                </div>
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {d.name}
                </h3>
                <p
                  className="text-white/60 text-sm leading-relaxed max-h-0 group-hover:max-h-24 overflow-hidden transition-all duration-500"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {d.description}
                </p>
                <a
                  href="#packages"
                  className="inline-block mt-4 text-xs font-semibold uppercase tracking-widest text-[#f97316] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  Explore →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
