import { useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import heroBg       from "@/assets/hero-bg.jpg";
import everestImg   from "@/assets/everest.jpg";
import kathmanduImg from "@/assets/kathmandu.jpg";
import pokharaImg   from "@/assets/pokhara.jpg";
import annapurnaImg from "@/assets/annapurna.jpg";
import chitwanImg   from "@/assets/chitwan.jpg";
import aboutBg      from "@/assets/about-bg.jpg";

/* ─── Tiny hook: multi-layer parallax on a single section ─── */
function useMultiParallax(
  containerRef: React.RefObject<HTMLElement>,
  layers: React.RefObject<HTMLElement | null>[],
  speeds: number[]
) {
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        const top = containerRef.current.getBoundingClientRect().top;
        layers.forEach((ref, i) => {
          if (ref.current) {
            ref.current.style.transform = `translateY(${-top * speeds[i]}px)`;
          }
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
}

/* ═══════════════════════════════════════
   HERO — 4-layer parallax
═══════════════════════════════════════ */
function Hero() {
  const secRef   = useRef<HTMLElement>(null);
  const bgRef    = useRef<HTMLDivElement>(null);
  const midRef   = useRef<HTMLDivElement>(null);
  const fgRef    = useRef<HTMLDivElement>(null);
  const textRef  = useRef<HTMLDivElement>(null);

  useMultiParallax(
    secRef,
    [bgRef, midRef, fgRef, textRef],
    [0.45, 0.25, 0.15, 0.07]
  );

  return (
    <section ref={secRef} className="parallax-hero">

      {/* BG — slowest */}
      <div ref={bgRef} className="parallax-bg" style={{ backgroundImage: `url(${heroBg})` }} />

      {/* Dark overlay */}
      <div
        className="hero-overlay"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,10,20,0.25) 0%, rgba(5,10,20,0.1) 35%, rgba(5,10,20,0.75) 85%, rgba(5,10,20,0.95) 100%)",
        }}
      />

      {/* MID layer — noise grain lines */}
      <div ref={midRef} className="parallax-mid overflow-hidden">
        {/* Diagonal rule lines */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: `${8 + i * 13}%`,
              left: "-10%",
              right: "-10%",
              height: "1px",
              background: "var(--px-line)",
              transform: `rotate(${-6 + i * 1.5}deg)`,
            }}
          />
        ))}
        {/* Floating large text watermark */}
        <div
          className="absolute"
          style={{
            right: "5%",
            top: "20%",
            fontSize: "clamp(5rem,12vw,14rem)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            color: "rgba(255,255,255,0.04)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          NEPAL
        </div>
      </div>

      {/* FG layer — floating geometric accents */}
      <div ref={fgRef} className="parallax-fg">
        {/* Top-left corner bracket */}
        <div
          className="absolute"
          style={{ top: "12%", left: "6%", width: 60, height: 60,
            borderTop: "1px solid rgba(251,191,36,0.25)",
            borderLeft: "1px solid rgba(251,191,36,0.25)" }}
        />
        {/* Bottom-right corner bracket */}
        <div
          className="absolute"
          style={{ bottom: "18%", right: "6%", width: 60, height: 60,
            borderBottom: "1px solid rgba(251,191,36,0.25)",
            borderRight: "1px solid rgba(251,191,36,0.25)" }}
        />
        {/* Thin vertical lines */}
        <div className="absolute" style={{ left: "7%", top: "25%", width: 1, height: "30%", background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.12), transparent)" }} />
        <div className="absolute" style={{ right: "7%", top: "30%", width: 1, height: "25%", background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.08), transparent)" }} />
        {/* Floating stat badges */}
        <div
          className="absolute hidden md:flex flex-col"
          style={{
            left: "6%",
            bottom: "28%",
            background: "var(--px-float-bg)",
            border: "1px solid var(--px-float-border)",
            backdropFilter: "blur(12px)",
            padding: "14px 20px",
            animation: "floatY 5s ease-in-out infinite",
          }}
        >
          <span style={{ color: "hsl(var(--brand-gold))", fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", lineHeight: 1 }}>5,000<span style={{ color: "hsl(var(--brand-orange))", fontSize: "1.2rem" }}>+</span></span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 4 }}>Happy Travelers</span>
        </div>
        <div
          className="absolute hidden md:flex flex-col"
          style={{
            right: "6%",
            top: "30%",
            background: "var(--px-float-bg)",
            border: "1px solid var(--px-float-border)",
            backdropFilter: "blur(12px)",
            padding: "14px 20px",
            animation: "floatRotate 6s ease-in-out infinite",
          }}
        >
          <span style={{ color: "hsl(var(--brand-gold))", fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", lineHeight: 1 }}>15<span style={{ color: "hsl(var(--brand-orange))", fontSize: "1.2rem" }}>+</span></span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 4 }}>Years Expert</span>
        </div>
      </div>

      {/* TEXT layer — slowest drift */}
      <div ref={textRef} className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5 md:px-6 pt-16">
        <div className="hero-label mb-4 md:mb-6">
          <span className="gold-line" />
          <span className="heading-label" style={{ color: "hsl(var(--brand-gold))" }}>Nepal — The Roof of the World</span>
        </div>

        <h1
          className="hero-title heading-xl text-white text-4xl sm:text-6xl md:text-[5rem] lg:text-[6.5rem] mb-5 md:mb-7 max-w-5xl"
          style={{ textShadow: "0 4px 40px rgba(0,0,0,0.5)" }}
        >
          Where Every Journey<br />
          <em className="not-italic" style={{ color: "hsl(var(--brand-gold))" }}>Becomes Legend</em>
        </h1>

        <p className="hero-sub text-white/60 font-sans text-sm md:text-base max-w-sm md:max-w-md leading-relaxed mb-8 md:mb-12">
          Premium bespoke travel experiences across the Himalayas.
          Crafted by experts. Remembered forever.
        </p>

        <div className="hero-cta flex flex-col xs:flex-row gap-3 md:gap-4 w-full max-w-xs xs:max-w-none justify-center">
          <Link to="/packages" className="btn-primary">
            Explore Packages
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
          <Link to="/destinations" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}>
            View Destinations
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/25 text-[10px] font-sans tracking-[0.22em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-gold/60 to-transparent scroll-indicator" />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   MARQUEE STRIP
═══════════════════════════════════════ */
function MarqueeStrip() {
  const words = ["Everest Base Camp", "Annapurna Circuit", "Kathmandu Valley", "Chitwan Safari", "Pokhara Lakeside", "Poon Hill Trek", "Lumbini", "Rara Lake"];
  const all   = [...words, ...words];
  return (
    <div className="py-5 bg-[hsl(var(--brand-orange))] overflow-hidden">
      <div className="marquee-track inline-flex gap-0">
        {all.map((w, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-6">
            <span className="text-white/90 text-[11px] font-sans font-medium tracking-[0.22em] uppercase whitespace-nowrap">{w}</span>
            <span className="text-white/40 text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   STATS BAND
═══════════════════════════════════════ */
function StatsBand() {
  return (
    <section className="py-0 bg-background border-y border-border">
      <div className="container-wide px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
          {[
            { n: "5,000+", l: "Happy Travelers", sub: "From 60+ countries" },
            { n: "120+",   l: "Destinations",    sub: "Across Nepal" },
            { n: "15+",    l: "Years Experience", sub: "Since 2009" },
            { n: "98%",    l: "Satisfaction",    sub: "Verified reviews" },
          ].map((s) => (
            <div key={s.l} className="py-6 md:py-8 px-5 md:px-8 group hover:bg-muted/30 transition-colors duration-300">
              <div className="font-serif text-4xl text-foreground group-hover:text-brand-orange transition-colors duration-300">{s.n}</div>
              <div className="text-foreground/80 text-xs font-sans tracking-[0.15em] uppercase mt-1">{s.l}</div>
              <div className="text-muted-foreground text-[10px] font-sans mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   FEATURED DESTINATIONS
═══════════════════════════════════════ */
const featuredDests = [
  { title: "Everest Base Camp", sub: "5,364m · 14 Days",  img: everestImg,   tag: "Trekking" },
  { title: "Kathmandu Valley",  sub: "Cultural Heritage",  img: kathmanduImg, tag: "Culture" },
  { title: "Pokhara Lakeside",  sub: "Peaceful Getaway",   img: pokharaImg,   tag: "Leisure" },
];

function FeaturedDestinations() {
  useScrollReveal([]);
  return (
    <section className="section-pad bg-background overflow-hidden relative">
      {/* Background large number watermark */}
      <div
        className="absolute -right-8 top-20 font-serif text-foreground/[0.025] pointer-events-none select-none"
        style={{ fontSize: "clamp(8rem,18vw,22rem)", lineHeight: 1, fontWeight: 300 }}
        aria-hidden
      >
        01
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="heading-label mb-3"><span className="gold-line"/>Featured Destinations</p>
            <h2 className="sr text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
              Discover Nepal's<br /><em>Iconic Landscapes</em>
            </h2>
          </div>
          <Link to="/destinations" className="sr sr-d3 btn-outline self-start">
            All Destinations
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredDests.map((d, i) => (
            <Link
              to="/destinations"
              key={d.title}
              className={`sr sr-d${i+1} dest-card group relative overflow-hidden block cursor-pointer ${i === 1 ? "md:mt-10" : ""}`}
            >
              <div className="relative overflow-hidden" style={{ height: i === 1 ? "520px" : "440px" }}>
                <img
                  src={d.img}
                  alt={d.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--background))]/80 via-transparent to-transparent" />

                {/* Tag */}
                <div className="absolute top-5 left-5">
                  <span className="text-[10px] font-sans font-medium tracking-[0.18em] uppercase text-white border border-white/25 px-3 py-1 bg-black/20 backdrop-blur-sm">
                    {d.tag}
                  </span>
                </div>

                {/* Hover overlay with shine */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-2xl font-serif mb-1">{d.title}</h3>
                  <p className="text-white/50 text-xs font-sans tracking-wide">{d.sub}</p>
                  <div className="mt-4 flex items-center gap-2 text-brand-gold text-[11px] font-sans tracking-[0.15em] uppercase opacity-0 group-hover:opacity-100 transition-all duration-400 -translate-y-2 group-hover:translate-y-0">
                    <span>Explore</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   PARALLAX DIVIDER — full cinematic
═══════════════════════════════════════ */
function ParallaxScene({
  img, children, height = "55vh",
}: { img: string; children: React.ReactNode; height?: string }) {
  const secRef = useRef<HTMLElement>(null);
  const bgRef  = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);

  useMultiParallax(secRef, [bgRef, midRef], [0.45, 0.2]);

  return (
    <section ref={secRef} className="parallax-hero relative overflow-hidden" style={{ height, minHeight: "400px" }}>
      <div ref={bgRef} className="parallax-bg" style={{ backgroundImage: `url(${img})` }} />
      <div className="absolute inset-0 bg-[hsl(var(--background))]/50 backdrop-saturate-[0.7]" />
      {/* Mid — abstract overlay lines */}
      <div ref={midRef} className="parallax-mid">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-x-0"
            style={{
              top: `${25 + i * 25}%`,
              height: "1px",
              background: `linear-gradient(to right, transparent, rgba(251,191,36,${0.08 - i * 0.02}), transparent)`,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 h-full flex flex-col items-center justify-center">
        {children}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   WHY CHOOSE US
═══════════════════════════════════════ */
const features = [
  { n: "01", title: "Expert Mountain Guides",    desc: "IFMGA-certified guides with decades of Himalayan experience leading every expedition." },
  { n: "02", title: "Bespoke Itineraries",       desc: "Every journey is personally designed around your pace, interests, and aspirations." },
  { n: "03", title: "Handpicked Accommodations", desc: "From mountain tea houses to luxury lodges — curated for comfort and authenticity." },
  { n: "04", title: "Full Logistical Support",   desc: "Permits, equipment, transfers, and 24/7 emergency support included in every package." },
];

function WhyChooseUs() {
  useScrollReveal([]);
  const secRef    = useRef<HTMLElement>(null);
  const imgBgRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const fn = () => {
      raf = requestAnimationFrame(() => {
        if (!secRef.current || !imgBgRef.current) return;
        const top = secRef.current.getBoundingClientRect().top;
        imgBgRef.current.style.transform = `translateY(${-top * 0.12}px)`;
      });
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => { window.removeEventListener("scroll", fn); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={secRef} className="section-pad bg-card relative overflow-hidden">
      {/* Section watermark */}
      <div
        className="absolute left-0 top-10 font-serif text-foreground/[0.025] pointer-events-none select-none leading-none"
        style={{ fontSize: "clamp(8rem,18vw,22rem)", fontWeight: 300 }}
        aria-hidden
      >
        02
      </div>

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — parallax image */}
          <div className="sr sr-left relative">
            <div className="relative overflow-hidden" style={{ height: "580px" }}>
              <div
                ref={imgBgRef}
                className="absolute inset-[-10%]"
                style={{
                  backgroundImage: `url(${aboutBg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  willChange: "transform",
                }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-brand-orange/20 pointer-events-none" />
            <div className="absolute top-6 -right-6 bg-card border border-border p-5 shadow-2xl">
              <div className="text-4xl font-serif text-foreground">15<span className="text-brand-orange">+</span></div>
              <div className="text-muted-foreground text-[10px] font-sans tracking-[0.18em] uppercase mt-1">Years of<br/>Excellence</div>
            </div>
          </div>

          {/* Right */}
          <div className="sr sr-right">
            <p className="heading-label mb-4"><span className="gold-line"/>Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
              Nepal's Most Trusted<br /><em>Travel Architects</em>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-10 max-w-md">
              We don't just plan trips — we craft transformative experiences that connect 
              you deeply with Nepal's culture, wilderness, and people.
            </p>
            <div className="space-y-8">
              {features.map((f, i) => (
                <div key={f.n} className={`sr sr-d${i+1} flex gap-5 group`}>
                  <span className="text-brand-orange/60 font-serif text-sm pt-0.5 flex-shrink-0 group-hover:text-brand-orange transition-colors">{f.n}</span>
                  <div>
                    <h4 className="text-foreground font-sans font-medium text-sm mb-1 group-hover:text-brand-orange transition-colors">{f.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link to="/about" className="btn-primary inline-flex">
                Our Story
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   PACKAGES PREVIEW
═══════════════════════════════════════ */
const pkgs = [
  { title: "Nepal Highlights", duration: "7 Days",  price: "$799",   tag: null,      img: kathmanduImg },
  { title: "Everest Trek",     duration: "14 Days", price: "$1,899", tag: "Popular", img: everestImg   },
  { title: "Grand Nepal",      duration: "21 Days", price: "$3,299", tag: null,      img: annapurnaImg },
];

function PackagesPreview() {
  useScrollReveal([]);
  return (
    <section className="section-pad bg-background relative overflow-hidden">
      <div
        className="absolute right-0 bottom-10 font-serif text-foreground/[0.025] pointer-events-none select-none leading-none"
        style={{ fontSize: "clamp(8rem,18vw,22rem)", fontWeight: 300 }}
        aria-hidden
      >
        03
      </div>
      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="heading-label mb-3"><span className="gold-line"/>Travel Packages</p>
            <h2 className="sr text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
              Choose Your<br /><em>Perfect Journey</em>
            </h2>
          </div>
          <Link to="/packages" className="sr sr-d3 btn-outline self-start">All Packages</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pkgs.map((p, i) => (
            <div key={p.title} className={`sr sr-d${i+1} pkg-card ${p.tag === "Popular" ? "featured" : ""} bg-card overflow-hidden group`}>
              <div className="relative overflow-hidden h-52">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                {p.tag && (
                  <div className="absolute top-4 right-4 bg-brand-orange text-white text-[10px] font-sans tracking-[0.18em] uppercase px-3 py-1">
                    {p.tag}
                  </div>
                )}
              </div>
              <div className="p-7">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-foreground font-serif text-xl">{p.title}</h3>
                  <span className="text-muted-foreground text-xs font-sans">{p.duration}</span>
                </div>
                <div className="border-t border-border pt-5 flex items-center justify-between">
                  <div>
                    <span className="text-muted-foreground text-[10px] font-sans tracking-[0.15em] uppercase">From</span>
                    <div className="text-3xl font-serif text-foreground">{p.price}</div>
                  </div>
                  <Link to="/packages" className="btn-outline py-2.5 px-5 text-[10px]">View</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   TESTIMONIALS
═══════════════════════════════════════ */
const reviews = [
  { name: "Sarah Mitchell", country: "United States", q: "The Everest trek was the most profound experience of my life. The guides were exceptional — professional, knowledgeable, and genuinely caring." },
  { name: "James Thornton", country: "United Kingdom", q: "Flawless organisation from start to finish. The Grand Nepal package exceeded every expectation. Truly a world-class operation." },
  { name: "Yuki Tanaka",    country: "Japan",          q: "The cultural immersion they provided was unparalleled. Our guide's knowledge of Kathmandu's hidden history was extraordinary." },
  { name: "Maria Garcia",   country: "Spain",          q: "Seamless logistics, handpicked hotels, and a team that genuinely cares. I felt completely safe throughout the entire expedition." },
  { name: "Tom Bauer",      country: "Germany",        q: "Worth every cent. The Annapurna sunrise was unlike anything I'd ever witnessed. Professional, punctual, and deeply passionate." },
  { name: "Priya Sharma",   country: "India",          q: "They crafted a bespoke itinerary that was perfect for our family. Attention to detail was remarkable throughout the journey." },
];

function Testimonials() {
  const all = [...reviews, ...reviews];
  return (
    <section className="py-20 bg-card overflow-hidden">
      <div className="container-wide px-6 mb-12">
        <p className="heading-label mb-3"><span className="gold-line"/>Client Stories</p>
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">What Our Travelers Say</h2>
      </div>
      <div className="overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
        <div className="flex gap-5 testi-scroll" style={{ width: "max-content" }}>
          {all.map((r, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-80 border border-border bg-background p-7 hover:border-brand-orange/40 transition-all duration-400 cursor-default"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, si) => (
                  <svg key={si} width="11" height="11" viewBox="0 0 12 12" fill="hsl(var(--brand-gold))">
                    <path d="M6 1l1.5 3 3.5.5-2.5 2.5.5 3.5L6 9l-3 1.5.5-3.5L1 4.5l3.5-.5L6 1z"/>
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground text-sm italic leading-relaxed mb-6">"{r.q}"</p>
              <div>
                <div className="text-foreground text-sm font-sans font-medium">{r.name}</div>
                <div className="text-muted-foreground text-[11px] font-sans tracking-wide mt-0.5">{r.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   CTA PARALLAX
═══════════════════════════════════════ */
function CTABanner() {
  const secRef = useRef<HTMLElement>(null);
  const bgRef  = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  useMultiParallax(secRef, [bgRef, midRef], [0.4, 0.18]);

  return (
    <section ref={secRef} className="parallax-hero" style={{ height: "65vh", minHeight: "480px" }}>
      <div ref={bgRef} className="parallax-bg" style={{ backgroundImage: `url(${pokharaImg})` }} />
      <div className="absolute inset-0 bg-[hsl(var(--background))]/55 backdrop-saturate-[0.5]" />

      {/* Mid layer — decorative lines */}
      <div ref={midRef} className="parallax-mid">
        {[15, 45, 75].map((t, i) => (
          <div key={i} className="absolute inset-x-10" style={{ top: `${t}%`, height: "1px", background: "linear-gradient(to right, transparent, rgba(251,191,36,0.12), transparent)" }} />
        ))}
        {/* Big transparent text */}
        <div
          className="absolute inset-0 flex items-center justify-center font-serif text-white/[0.03] pointer-events-none select-none"
          style={{ fontSize: "clamp(5rem,16vw,18rem)", fontWeight: 300, letterSpacing: "-0.02em" }}
          aria-hidden
        >
          EXPLORE
        </div>
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="heading-label mb-5" style={{ color: "hsl(var(--brand-gold))" }}><span className="gold-line"/>Start Your Journey</p>
        <h2 className="heading-xl text-white text-4xl md:text-6xl mb-6 max-w-3xl" style={{ textShadow: "0 4px 30px rgba(0,0,0,0.3)" }}>
          Ready to Explore Nepal?
        </h2>
        <p className="text-white/50 font-sans text-sm max-w-md mb-10 leading-relaxed">
          Talk to our experts for a fully personalised itinerary and quote — at no cost.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/contact" className="btn-primary">
            Get Free Quote
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
          <Link to="/packages" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}>
            View Packages
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════ */
export default function HomePage() {
  return (
    <div className="page-enter">
      <Hero />
      <MarqueeStrip />
      <StatsBand />
      <FeaturedDestinations />
      <ParallaxScene img={annapurnaImg} height="52vh">
        <div className="text-center px-6">
          <p className="text-white/90 font-serif italic text-2xl md:text-4xl max-w-3xl leading-relaxed mb-4">
            "Not all those who wander are lost — some are searching for Nepal."
          </p>
          <span className="heading-label" style={{ color: "hsl(var(--brand-gold))" }}>Holiday Trip Nepal</span>
        </div>
      </ParallaxScene>
      <WhyChooseUs />
      <PackagesPreview />
      <ParallaxScene img={chitwanImg} height="45vh">
        <div className="text-center px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 max-w-3xl mx-auto">
            {[["Award Winning", "Best Trek Agency 2023"], ["Eco Certified", "Sustainable Tourism"], ["TAAN Member", "Licensed & Insured"]].map(([t, s]) => (
              <div key={t} className="bg-black/30 backdrop-blur-sm px-8 py-7">
                <div className="text-white font-serif text-lg mb-1">{t}</div>
                <div className="text-white/45 text-[10px] font-sans tracking-[0.18em] uppercase">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </ParallaxScene>
      <Testimonials />
      <CTABanner />
    </div>
  );
}
