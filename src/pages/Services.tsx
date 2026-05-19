import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import heroBg from "@/assets/images_original/hero-bg.jpg";
import { services } from "@/data/services";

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
        <p className="heading-label mb-4"><span className="gold-line"/>Our Services</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Crafting Your<br /><em style={{ color: "hsl(var(--brand-gold))" }}>Perfect Journey</em>
        </h1>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  useScrollReveal([]);
  return (
    <div className="page-enter">
      <HeroBanner />
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="space-y-16 md:space-y-24">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Image */}
                <div className={`sr ${i % 2 === 1 ? "sr-right lg:order-2" : "sr-left"} relative`}>
                  <div className="overflow-hidden" style={{ height: "clamp(280px, 40vw, 480px)" }}>
                    <img
                      src={s.img}
                      alt={s.title}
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
                      {s.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`sr ${i % 2 === 1 ? "sr-left lg:order-1" : "sr-right"}`}>
                  <span className="text-muted-foreground text-[11px] font-sans tracking-[0.18em] uppercase">{s.region}</span>
                  <h2 className="text-4xl md:text-5xl font-serif text-foreground mt-2 mb-5">{s.title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8">{s.description}</p>

                  <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
                    {[
                      { l: "Duration", v: s.duration },
                      { l: "Altitude", v: s.altitude },
                      { l: "Difficulty", v: s.difficulty },
                    ].map((m) => (
                      <div key={m.l} className="border-l border-brand-orange/40 pl-4">
                        <div className="text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-1">{m.l}</div>
                        <div className="text-foreground text-sm font-sans font-medium">{m.v}</div>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="btn-primary">
                    Inquire Now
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
