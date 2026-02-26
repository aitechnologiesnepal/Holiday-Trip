import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import everestImg  from "@/assets/everest.jpg";
import kathmanduImg from "@/assets/kathmandu.jpg";
import chitwanImg  from "@/assets/chitwan.jpg";
import annapurnaImg from "@/assets/annapurna.jpg";
import pokharaImg  from "@/assets/pokhara.jpg";
import heroBg      from "@/assets/hero-bg.jpg";

const destinations = [
  {
    title: "Everest Base Camp",
    region: "Khumbu, Solukhumbu",
    tag: "Trekking",
    duration: "14–16 Days",
    altitude: "5,364m",
    description: "The ultimate Himalayan pilgrimage. Trek through Sherpa villages, glacial moraines, and prayer flags to the foot of the world's highest mountain.",
    img: everestImg,
    difficulty: "Challenging",
  },
  {
    title: "Annapurna Circuit",
    region: "Gandaki Province",
    tag: "Trekking",
    duration: "12–21 Days",
    altitude: "5,416m",
    description: "Circumnavigate the Annapurna massif through diverse landscapes — from rice paddies and forests to alpine meadows and the Thorong La pass.",
    img: annapurnaImg,
    difficulty: "Challenging",
  },
  {
    title: "Kathmandu Valley",
    region: "Bagmati Province",
    tag: "Culture",
    duration: "3–5 Days",
    altitude: "1,400m",
    description: "Explore seven UNESCO World Heritage Sites — ancient palaces, sacred stupas, and vibrant living goddess shrines in Nepal's mystical capital.",
    img: kathmanduImg,
    difficulty: "Easy",
  },
  {
    title: "Pokhara Lakeside",
    region: "Gandaki Province",
    tag: "Leisure",
    duration: "3–5 Days",
    altitude: "822m",
    description: "Nepal's adventure capital. Serene Phewa Lake reflects the Annapurna range in perfect stillness — an idyllic base for treks and paragliding.",
    img: pokharaImg,
    difficulty: "Easy",
  },
  {
    title: "Chitwan National Park",
    region: "Narayani Province",
    tag: "Wildlife",
    duration: "3–4 Days",
    altitude: "150m",
    description: "Embark on jeep safaris through UNESCO-protected jungle to encounter one-horned rhinos, Bengal tigers, gharials, and vibrant birdlife.",
    img: chitwanImg,
    difficulty: "Easy",
  },
];

function HeroBanner() {
  const secRef = useRef<HTMLElement>(null);
  const bgRef  = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const fn = () => {
      raf = requestAnimationFrame(() => {
        if (!bgRef.current) return;
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.35}px)`;
      });
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => { window.removeEventListener("scroll", fn); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={secRef} className="parallax-hero" style={{ height: "55vh", minHeight: "400px" }}>
      <div ref={bgRef} className="parallax-bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="absolute inset-0 bg-[#08090e]/55" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <p className="heading-label mb-4"><span className="gold-line"/>Our Destinations</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Explore Nepal's<br /><em style={{ color: "hsl(var(--brand-gold))" }}>Hidden Wonders</em>
        </h1>
      </div>
    </section>
  );
}

export default function DestinationsPage() {
  useScrollReveal([]);
  return (
    <div className="page-enter">
      <HeroBanner />
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="space-y-16 md:space-y-24">
            {destinations.map((d, i) => (
              <div
                key={d.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Image */}
                <div className={`sr ${i % 2 === 1 ? "sr-right lg:order-2" : "sr-left"} relative`}>
                  <div className="overflow-hidden" style={{ height: "clamp(280px, 40vw, 480px)" }}>
                    <img
                      src={d.img}
                      alt={d.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  {/* Accent corner */}
                  <div
                    className={`absolute -bottom-3 ${i % 2 === 1 ? "-left-3" : "-right-3"} w-full h-full border border-brand-orange/20 pointer-events-none`}
                  />
                  {/* Tag */}
                  <div className="absolute top-5 left-5">
                    <span className="bg-background/90 backdrop-blur-sm text-foreground text-[10px] font-sans tracking-[0.18em] uppercase px-3 py-1.5 border border-border">
                      {d.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`sr ${i % 2 === 1 ? "sr-left lg:order-1" : "sr-right"}`}>
                  <span className="text-muted-foreground text-[11px] font-sans tracking-[0.18em] uppercase">{d.region}</span>
                  <h2 className="text-4xl md:text-5xl font-serif text-foreground mt-2 mb-5">{d.title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8">{d.description}</p>

                  <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
                    {[
                      { l: "Duration", v: d.duration },
                      { l: "Altitude", v: d.altitude },
                      { l: "Difficulty", v: d.difficulty },
                    ].map((m) => (
                      <div key={m.l} className="border-l border-brand-orange/40 pl-4">
                        <div className="text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-1">{m.l}</div>
                        <div className="text-foreground text-sm font-sans font-medium">{m.v}</div>
                      </div>
                    ))}
                  </div>

                  <Link to="/packages" className="btn-primary">
                    View Packages
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
