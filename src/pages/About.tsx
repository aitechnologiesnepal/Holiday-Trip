import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import aboutBg from "@/assets/about-bg.jpg";
import heroBg  from "@/assets/hero-bg.jpg";
import annapurnaImg from "@/assets/annapurna.jpg";
import everestImg from "@/assets/everest.jpg";

const team = [
  { name: "Rajendra Tamang",   role: "Founder & CEO",          exp: "25 years",   spec: "High Altitude Trekking" },
  { name: "Sunita Gurung",     role: "Head of Operations",     exp: "18 years",   spec: "Logistics & Permits" },
  { name: "Pemba Sherpa",      role: "Lead Mountain Guide",    exp: "22 years",   spec: "Everest & 8000m peaks" },
  { name: "Anita Lama",        role: "Client Experience Lead", exp: "12 years",   spec: "Cultural & Wildlife Tours" },
];

const milestones = [
  { year: "2009", event: "Company founded in Kathmandu with a vision for responsible tourism" },
  { year: "2013", event: "Recognised as Nepal's Top Trekking Agency by Himalayan Tourism Board" },
  { year: "2016", event: "Expanded to wildlife and cultural tour operations in all seven provinces" },
  { year: "2020", event: "Launched sustainability programme — carbon-neutral expeditions by 2025" },
  { year: "2023", event: "Surpassed 5,000 satisfied travelers from over 60 countries worldwide" },
];

const awards = [
  { icon: "🏆", title: "Best Trekking Agency",        org: "Himalayan Tourism Board",         year: "2013, 2017, 2022" },
  { icon: "⭐", title: "TripAdvisor Certificate of Excellence", org: "TripAdvisor",            year: "2015–2024" },
  { icon: "🌿", title: "Sustainable Tourism Award",   org: "Nepal Tourism Board",             year: "2021" },
  { icon: "🛡️", title: "IFMGA Certified Guides",      org: "International Federation of MGA", year: "Since 2010" },
  { icon: "🌍", title: "Global Responsible Tourism",  org: "World Travel & Tourism Council",  year: "2022" },
  { icon: "🥇", title: "#1 Rated Nepal Tour Operator", org: "Lonely Planet & National Geo",  year: "2023" },
];

const testimonials = [
  {
    quote: "Absolutely life-changing. Pemba guided us to Everest Base Camp with such expertise and warmth — we felt safe every single step. Holiday Trip Nepal is the gold standard.",
    name: "James Whitfield",
    country: "🇬🇧 United Kingdom",
    tour: "Everest Base Camp Trek",
    stars: 5,
  },
  {
    quote: "From permits to porters to the most stunning lodges, everything was flawless. Sunita handled every detail perfectly. I've now booked my third trip with them!",
    name: "Marie Lefebvre",
    country: "🇫🇷 France",
    tour: "Annapurna Circuit",
    stars: 5,
  },
  {
    quote: "We trusted them with our family of four including two kids. The entire team was beyond professional — caring, knowledgeable, and always one step ahead.",
    name: "David & Sarah Chen",
    country: "🇦🇺 Australia",
    tour: "Chitwan & Pokhara Package",
    stars: 5,
  },
];

const whyUs = [
  {
    num: "01",
    title: "Licensed & Government Registered",
    desc: "Fully registered with Nepal Tourism Board (license #1024), TAAN, and NMA. Your investment is 100% protected.",
  },
  {
    num: "02",
    title: "IFMGA-Certified Mountain Guides",
    desc: "All our high-altitude guides hold international certifications with first aid, altitude medicine, and rescue training.",
  },
  {
    num: "03",
    title: "15+ Years of Unbroken Service",
    desc: "Since 2009, we've operated through earthquakes, pandemics, and seasons — our clients always made it home safely.",
  },
  {
    num: "04",
    title: "Transparent Pricing, Zero Hidden Fees",
    desc: "Every permit, meal, porter, and accommodation is itemised upfront. No surprises, ever.",
  },
  {
    num: "05",
    title: "24/7 Emergency Support",
    desc: "Our operations team is reachable around the clock during your trek. Helicopter evacuation coverage included.",
  },
  {
    num: "06",
    title: "Responsible & Eco-Friendly Tourism",
    desc: "Carbon-offset trekking, fair-wage porters, and community reinvestment — travel that gives back to Nepal.",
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
      <div className="absolute inset-0 bg-[#08090e]/60" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <p className="heading-label mb-4"><span className="gold-line"/>About Us</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Our Story, Our<br /><em style={{ color: "hsl(var(--brand-gold))" }}>Passion</em>
        </h1>
      </div>
    </section>
  );
}

export default function AboutPage() {
  useScrollReveal([]);
  return (
    <div className="page-enter">
      <HeroBanner />

      {/* ── Story section ─────────────────────── */}
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="sr sr-left relative">
              <div className="overflow-hidden" style={{ height: "clamp(300px, 45vw, 540px)" }}>
                <img src={aboutBg} alt="Our team" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-brand-orange/20 pointer-events-none" />
            </div>
            <div className="sr sr-right">
              <p className="heading-label mb-4"><span className="gold-line"/>Our Philosophy</p>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
                More Than a Travel Agency —<br /><em>We Are Dream Architects</em>
              </h2>
              <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                <p>
                  Founded in 2009 by veteran trekking guide Rajendra Tamang, Holiday Trip Nepal was born 
                  from a simple but powerful belief: that travel, when done right, can transform lives.
                </p>
                <p>
                  Over 15 years, we've grown from a small Kathmandu-based trekking agency into Nepal's 
                  most awarded travel company — but our values remain unchanged. We believe in responsible 
                  tourism, deep cultural respect, and creating journeys that go far beyond the itinerary.
                </p>
                <p>
                  Every expedition we lead is guided by our three core principles: 
                  <span className="text-foreground"> Safety First</span>, 
                  <span className="text-foreground"> Authentic Experiences</span>, and 
                  <span className="text-foreground"> Sustainable Travel</span>.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6">
                {[["5,000+", "Travelers"], ["120+", "Destinations"], ["98%", "Satisfaction"]].map(([n, l]) => (
                  <div key={l} className="border-l border-brand-orange/40 pl-4">
                    <div className="text-3xl font-serif text-foreground">{n}</div>
                    <div className="text-muted-foreground text-[10px] font-sans tracking-[0.18em] uppercase mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Trust Us — 6 pillars ──────────── */}
      <section className="section-pad bg-card">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="heading-label mb-3"><span className="gold-line"/>Why Choose Us</p>
            <h2 className="sr text-4xl md:text-5xl font-serif text-foreground">6 Reasons Travelers Trust Us</h2>
            <p className="text-muted-foreground text-sm mt-4 max-w-xl mx-auto">
              Over 5,000 travelers have placed their Himalayan dreams in our hands. Here's why they keep coming back.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((w, i) => (
              <div key={w.num} className={`sr sr-d${(i % 4) + 1} group border border-border bg-background p-7 hover:border-brand-orange/40 transition-all duration-300 relative overflow-hidden`}>
                <div
                  className="absolute top-4 right-5 font-serif text-foreground/[0.04] leading-none pointer-events-none select-none"
                  style={{ fontSize: "4.5rem", fontWeight: 300 }}
                  aria-hidden
                >
                  {w.num}
                </div>
                <div className="text-brand-orange font-serif text-2xl mb-4">{w.num}</div>
                <h4 className="text-foreground font-serif text-lg mb-2 leading-snug">{w.title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{w.desc}</p>
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Awards & Certifications ───────────── */}
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="heading-label mb-3"><span className="gold-line"/>Recognition</p>
            <h2 className="sr text-4xl md:text-5xl font-serif text-foreground">Awards & Certifications</h2>
            <p className="text-muted-foreground text-sm mt-4 max-w-lg mx-auto">
              Recognised by the world's leading travel authorities for excellence, safety, and sustainability.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {awards.map((a, i) => (
              <div key={a.title} className={`sr sr-d${(i % 4) + 1} flex items-start gap-5 border border-border bg-card p-6 hover:border-brand-gold/40 transition-all duration-300 group`}>
                <div className="text-3xl flex-shrink-0 mt-0.5">{a.icon}</div>
                <div>
                  <h4 className="text-foreground font-serif text-base mb-0.5 group-hover:text-brand-gold transition-colors duration-300">{a.title}</h4>
                  <div className="text-muted-foreground text-[11px] font-sans">{a.org}</div>
                  <div className="text-brand-orange text-[10px] font-sans tracking-[0.15em] uppercase mt-1.5">{a.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Parallax quote ────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: "40vh", minHeight: "320px" }}>
        <div
          className="absolute inset-[-15%]"
          style={{ backgroundImage: `url(${annapurnaImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0 bg-[#08090e]/60" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <p className="text-white/90 font-serif italic text-2xl md:text-4xl max-w-3xl">
            "The mountains are calling, and we make sure you answer safely."
          </p>
          <span className="heading-label mt-4">Rajendra Tamang, Founder</span>
        </div>
      </section>

      {/* ── Client Testimonials ───────────────── */}
      <section className="section-pad bg-card">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="heading-label mb-3"><span className="gold-line"/>Testimonials</p>
            <h2 className="sr text-4xl md:text-5xl font-serif text-foreground">What Our Travelers Say</h2>
            <p className="text-muted-foreground text-sm mt-4 max-w-md mx-auto">
              Real words from real adventurers — verified reviews from 60+ countries.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className={`sr sr-d${i + 1} bg-background border border-border p-7 flex flex-col gap-5 hover:border-brand-orange/30 transition-all duration-300 relative`}>
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, s) => (
                    <svg key={s} width="12" height="12" viewBox="0 0 12 12" fill="hsl(var(--brand-gold))">
                      <path d="M6 1l1.4 2.8L11 4.4l-2.5 2.4.6 3.4L6 8.7l-3.1 1.5.6-3.4L1 4.4l3.6-.6L6 1z"/>
                    </svg>
                  ))}
                </div>
                {/* Quote mark */}
                <div
                  className="absolute top-5 right-6 font-serif text-foreground/[0.05] leading-none pointer-events-none"
                  style={{ fontSize: "5rem", lineHeight: 1 }}
                  aria-hidden
                >
                  "
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed italic flex-1">"{t.quote}"</p>
                <div className="border-t border-border pt-4">
                  <div className="text-foreground font-serif text-sm">{t.name}</div>
                  <div className="text-muted-foreground text-[11px] font-sans mt-0.5">{t.country}</div>
                  <div className="text-brand-orange text-[10px] font-sans tracking-[0.14em] uppercase mt-1">{t.tour}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Social proof strip */}
          <div className="mt-12 border border-border bg-background grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
            {[
              { n: "4.9/5", l: "TripAdvisor Rating",   sub: "Based on 800+ reviews" },
              { n: "60+",   l: "Countries Represented", sub: "Global traveler community" },
              { n: "0",     l: "Safety Incidents",      sub: "In 15 years of operation" },
              { n: "98%",   l: "Would Recommend Us",    sub: "Verified post-tour surveys" },
            ].map((s) => (
              <div key={s.l} className="py-7 px-6 text-center">
                <div className="font-serif text-3xl text-brand-gold">{s.n}</div>
                <div className="text-foreground text-[11px] font-sans tracking-[0.15em] uppercase mt-1">{s.l}</div>
                <div className="text-muted-foreground text-[10px] font-sans mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="text-center mb-16">
            <p className="heading-label mb-3"><span className="gold-line"/>Our Journey</p>
            <h2 className="sr text-4xl md:text-5xl font-serif text-foreground">15 Years of Excellence</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={m.year} className={`sr sr-d${(i % 4) + 1} grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center`}>
                  <div className={`${i % 2 === 1 ? "md:text-right md:order-2" : ""}`}>
                    <span className="text-brand-orange font-serif text-3xl">{m.year}</span>
                  </div>
                  <div className={`${i % 2 === 1 ? "md:order-1" : ""}`}>
                    <p className="text-muted-foreground text-sm leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Experience showcase ───────────────── */}
      <section className="relative overflow-hidden" style={{ height: "50vh", minHeight: "380px" }}>
        <div
          className="absolute inset-[-15%]"
          style={{ backgroundImage: `url(${everestImg})`, backgroundSize: "cover", backgroundPosition: "center 30%" }}
        />
        <div className="absolute inset-0 bg-[#08090e]/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <p className="heading-label mb-4"><span className="gold-line"/>Our Track Record</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mt-2">
            {[
              ["15+", "Years Operating"],
              ["5,000+", "Treks Completed"],
              ["120+", "Routes Covered"],
              ["0", "Safety Incidents"],
            ].map(([n, l]) => (
              <div key={l} className="text-center">
                <div className="font-serif text-white text-4xl md:text-5xl" style={{ color: "hsl(var(--brand-gold))" }}>{n}</div>
                <div className="text-white/50 text-[10px] font-sans tracking-[0.18em] uppercase mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="heading-label mb-3"><span className="gold-line"/>Our Team</p>
            <h2 className="sr text-4xl md:text-5xl font-serif text-foreground">The People Behind Your Journey</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t, i) => (
              <div key={t.name} className={`sr sr-d${i + 1} border border-border bg-card p-7 hover:border-brand-orange/40 transition-all duration-400 group`}>
                <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center mb-5 bg-muted group-hover:border-brand-orange/40 transition-colors">
                  <span className="font-serif text-xl text-foreground">{t.name.charAt(0)}</span>
                </div>
                <h4 className="text-foreground font-serif text-lg mb-0.5">{t.name}</h4>
                <div className="text-brand-orange text-[10px] font-sans tracking-[0.15em] uppercase mb-3">{t.role}</div>
                <div className="space-y-1.5">
                  <div className="text-muted-foreground text-xs">{t.exp} experience</div>
                  <div className="text-muted-foreground text-xs">{t.spec}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────── */}
      <section className="py-20 bg-[hsl(var(--brand-orange))]">
        <div className="container-wide px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-5">Ready to explore Nepal with us?</h2>
          <p className="text-white/70 text-sm max-w-md mx-auto mb-8">Join 5,000+ travelers who've trusted us with their Himalayan dreams.</p>
          <Link to="/contact" className="inline-flex items-center gap-3 bg-white text-brand-orange px-8 py-4 text-[11px] font-sans font-medium tracking-[0.18em] uppercase hover:bg-white/90 transition-colors">
            Get in Touch
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
