import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import heroBg      from "@/assets/hero-bg.jpg";
import everestImg  from "@/assets/everest.jpg";
import kathmanduImg from "@/assets/kathmandu.jpg";
import chitwanImg  from "@/assets/chitwan.jpg";
import annapurnaImg from "@/assets/annapurna.jpg";
import pokharaImg  from "@/assets/pokhara.jpg";
import aboutBg     from "@/assets/about-bg.jpg";

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        if (!bgRef.current) return;
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={sectionRef} className="parallax-hero">
      <div
        ref={bgRef}
        className="parallax-bg"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="hero-overlay" />

      {/* Subtle top vignette */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#08090e]/60 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <div className="hero-label mb-6">
          <span className="gold-line" />
          <span className="heading-label">Nepal — The Roof of the World</span>
        </div>

        <h1 className="hero-title heading-xl text-white text-5xl sm:text-7xl md:text-[5.5rem] lg:text-[6.5rem] mb-6 max-w-5xl">
          Where Every Journey<br />
          <em className="not-italic" style={{ color: "hsl(var(--brand-gold))" }}>Becomes Legend</em>
        </h1>

        <p className="hero-sub text-white/60 font-sans text-sm md:text-base max-w-lg leading-relaxed mb-12">
          Premium bespoke travel experiences across the Himalayas. 
          Crafted by experts. Remembered forever.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/packages" className="btn-primary">
            Explore Packages
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
          <Link to="/destinations" className="btn-outline">
            View Destinations
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/30 text-[10px] font-sans tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent scroll-indicator" />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   STATS BAND
───────────────────────────────────────────── */
function StatsBand() {
  return (
    <section className="bg-[hsl(var(--brand-orange))] py-0">
      <div className="container-wide px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/20">
          {[
            { n: "5,000+", l: "Happy Travelers" },
            { n: "120+",   l: "Destinations" },
            { n: "15+",    l: "Years Experience" },
            { n: "98%",    l: "Satisfaction Rate" },
          ].map((s) => (
            <div key={s.l} className="py-7 px-8 text-center">
              <div className="font-serif text-3xl text-white font-light">{s.n}</div>
              <div className="text-white/70 text-[11px] font-sans tracking-[0.18em] uppercase mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FEATURED DESTINATIONS (home preview)
───────────────────────────────────────────── */
const featuredDests = [
  { title: "Everest Base Camp",  sub: "5,364m · 14 Days",   img: everestImg,   tag: "Trekking" },
  { title: "Kathmandu Valley",   sub: "Cultural Heritage",   img: kathmanduImg, tag: "Culture" },
  { title: "Pokhara Lakeside",   sub: "Peaceful Getaway",    img: pokharaImg,   tag: "Leisure" },
];

function FeaturedDestinations() {
  useScrollReveal([]);
  return (
    <section className="section-pad bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="heading-label mb-3"><span className="gold-line"/>Featured Destinations</p>
            <h2 className="sr text-4xl md:text-5xl lg:text-6xl text-foreground">
              Discover Nepal's<br /><em>Iconic Landscapes</em>
            </h2>
          </div>
          <Link to="/destinations" className="sr sr-d2 btn-outline self-start">
            All Destinations
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredDests.map((d, i) => (
            <div
              key={d.title}
              className={`sr sr-d${i+1} dest-card group ${i === 1 ? "md:mt-10" : ""}`}
            >
              <div className="relative overflow-hidden" style={{ height: i === 1 ? "520px" : "440px" }}>
                <img
                  src={d.img}
                  alt={d.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090e]/80 via-[#08090e]/10 to-transparent" />

                {/* Tag */}
                <div className="absolute top-5 left-5">
                  <span className="text-[10px] font-sans font-medium tracking-[0.18em] uppercase text-white/80 border border-white/25 px-3 py-1">
                    {d.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-2xl font-serif mb-1">{d.title}</h3>
                  <p className="text-white/50 text-xs font-sans tracking-wide">{d.sub}</p>
                  <div className="mt-4 flex items-center gap-2 text-brand-orange text-[11px] font-sans tracking-[0.15em] uppercase opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                    <span>Explore</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PARALLAX DIVIDER — Annapurna
───────────────────────────────────────────── */
function ParallaxDivider({ img, quote, author }: { img: string; quote: string; author: string }) {
  const secRef = useRef<HTMLElement>(null);
  const bgRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        if (!secRef.current || !bgRef.current) return;
        const rect = secRef.current.getBoundingClientRect();
        bgRef.current.style.transform = `translateY(${-rect.top * 0.35}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={secRef} className="parallax-hero" style={{ height: "55vh", minHeight: "400px" }}>
      <div
        ref={bgRef}
        className="parallax-bg"
        style={{ backgroundImage: `url(${img})` }}
      />
      <div className="absolute inset-0 bg-[#08090e]/55" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-white/90 font-serif italic text-2xl md:text-4xl max-w-3xl leading-relaxed mb-5">
          "{quote}"
        </p>
        <span className="heading-label">{author}</span>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   WHY CHOOSE US
───────────────────────────────────────────── */
const features = [
  { n: "01", title: "Expert Mountain Guides",       desc: "IFMGA-certified guides with decades of Himalayan experience leading every expedition." },
  { n: "02", title: "Bespoke Itineraries",          desc: "Every journey is personally designed around your pace, interests, and aspirations." },
  { n: "03", title: "Handpicked Accommodations",    desc: "From mountain tea houses to luxury lodges — curated for comfort and authenticity." },
  { n: "04", title: "Full Logistical Support",      desc: "Permits, equipment, transfers, and 24/7 emergency support included in every package." },
];

function WhyChooseUs() {
  useScrollReveal([]);
  return (
    <section className="section-pad bg-[hsl(var(--card))]">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — image with accent frame */}
          <div className="sr sr-left relative">
            <div className="relative overflow-hidden" style={{ height: "580px" }}>
              <img
                src={aboutBg}
                alt="Our team"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/20 to-transparent" />
            </div>
            {/* Accent border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-brand-orange/30 pointer-events-none" />
            {/* Stat badge */}
            <div className="absolute top-6 -right-6 bg-[hsl(var(--card))] border border-border p-5 shadow-2xl">
              <div className="text-4xl font-serif text-white">15<span className="text-brand-orange">+</span></div>
              <div className="text-muted-foreground text-[10px] font-sans tracking-[0.18em] uppercase mt-1">Years of<br/>Excellence</div>
            </div>
          </div>

          {/* Right — content */}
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
                <div key={f.n} className={`sr sr-d${i+1} flex gap-5`}>
                  <span className="text-brand-orange font-serif text-sm pt-0.5 flex-shrink-0">{f.n}</span>
                  <div>
                    <h4 className="text-foreground font-sans font-medium text-sm mb-1">{f.title}</h4>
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

/* ─────────────────────────────────────────────
   PACKAGES PREVIEW
───────────────────────────────────────────── */
const pkgs = [
  { title: "Nepal Highlights",  duration: "7 Days",  price: "$799",   tag: null,        img: kathmanduImg },
  { title: "Everest Trek",      duration: "14 Days", price: "$1,899", tag: "Popular",   img: everestImg   },
  { title: "Grand Nepal",       duration: "21 Days", price: "$3,299", tag: null,        img: annapurnaImg },
];

function PackagesPreview() {
  useScrollReveal([]);
  return (
    <section className="section-pad bg-background">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="heading-label mb-3"><span className="gold-line"/>Travel Packages</p>
            <h2 className="sr text-4xl md:text-5xl lg:text-6xl text-foreground">
              Choose Your<br /><em>Perfect Journey</em>
            </h2>
          </div>
          <Link to="/packages" className="sr sr-d2 btn-outline self-start">
            All Packages
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pkgs.map((p, i) => (
            <div
              key={p.title}
              className={`sr sr-d${i+1} pkg-card ${p.tag === "Popular" ? "featured" : ""} bg-card overflow-hidden group`}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {p.tag && (
                  <div className="absolute top-4 right-4 bg-brand-orange text-white text-[10px] font-sans tracking-[0.18em] uppercase px-3 py-1">
                    {p.tag}
                  </div>
                )}
              </div>

              {/* Content */}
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
                  <Link to="/packages" className="btn-outline py-2.5 px-5 text-[10px]">
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────────── */
const reviews = [
  { name: "Sarah Mitchell",  country: "United States", q: "The Everest trek was the most profound experience of my life. The guides were exceptional — professional, knowledgeable, and genuinely caring." },
  { name: "James Thornton",  country: "United Kingdom", q: "Flawless organisation from start to finish. The Grand Nepal package exceeded every expectation. Truly a world-class operation." },
  { name: "Yuki Tanaka",     country: "Japan",          q: "The cultural immersion they provided was unparalleled. Our guide's knowledge of Kathmandu's hidden history was extraordinary." },
  { name: "Maria Garcia",    country: "Spain",          q: "Seamless logistics, handpicked hotels, and a team that genuinely cares. I felt completely safe throughout the entire expedition." },
  { name: "Tom Bauer",       country: "Germany",        q: "Worth every cent. The Annapurna sunrise was unlike anything I'd ever witnessed. Professional, punctual, and deeply passionate." },
  { name: "Priya Sharma",    country: "India",          q: "They crafted a bespoke itinerary that was perfect for our family. Attention to detail was remarkable throughout the journey." },
];

function Testimonials() {
  const all = [...reviews, ...reviews];
  return (
    <section className="py-20 bg-[hsl(var(--card))] overflow-hidden">
      <div className="container-wide px-6 mb-12">
        <p className="heading-label mb-3"><span className="gold-line"/>Client Stories</p>
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">
          What Our Travelers Say
        </h2>
      </div>

      <div
        className="overflow-hidden"
        style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}
      >
        <div className="flex gap-5 testi-scroll" style={{ width: "max-content" }}>
          {all.map((r, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-80 border border-border bg-background p-7 hover:border-brand-orange/40 transition-colors duration-400"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, si) => (
                  <svg key={si} width="12" height="12" viewBox="0 0 12 12" fill="hsl(var(--brand-gold))">
                    <path d="M6 1l1.5 3 3.5.5-2.5 2.5.5 3.5L6 9l-3 1.5.5-3.5L1 4.5l3.5-.5L6 1z" />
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

/* ─────────────────────────────────────────────
   CTA BANNER
───────────────────────────────────────────── */
function CTABanner() {
  const secRef = useRef<HTMLElement>(null);
  const bgRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        if (!secRef.current || !bgRef.current) return;
        const rect = secRef.current.getBoundingClientRect();
        bgRef.current.style.transform = `translateY(${-rect.top * 0.3}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={secRef} className="parallax-hero" style={{ height: "60vh", minHeight: "450px" }}>
      <div
        ref={bgRef}
        className="parallax-bg"
        style={{ backgroundImage: `url(${pokharaImg})` }}
      />
      <div className="absolute inset-0 bg-[#04080f]/65" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="heading-label mb-5"><span className="gold-line"/>Start Your Journey</p>
        <h2 className="heading-xl text-white text-4xl md:text-6xl mb-6 max-w-3xl">
          Ready to Explore Nepal?
        </h2>
        <p className="text-white/55 font-sans text-sm max-w-md mb-10 leading-relaxed">
          Talk to our travel experts and receive a fully personalised itinerary and quote — at no cost.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/contact" className="btn-primary">
            Get Free Quote
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
          <Link to="/packages" className="btn-outline">
            View Packages
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   HOME PAGE EXPORT
───────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="page-enter">
      <Hero />
      <StatsBand />
      <FeaturedDestinations />
      <ParallaxDivider
        img={annapurnaImg}
        quote="Not all those who wander are lost — some are searching for Nepal."
        author="Holiday Trip Nepal"
      />
      <WhyChooseUs />
      <PackagesPreview />
      <Testimonials />
      <CTABanner />
    </div>
  );
}
