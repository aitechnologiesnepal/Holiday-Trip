import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import { team, milestones, awards, testimonials, whyUs, aboutStats, socialProof, trackRecord } from "@/data/about";
import aboutBg from "@/assets/images_original/about-bg.jpg";
import heroBg  from "@/assets/images_original/hero-bg.jpg";
import annapurnaImg from "@/assets/images_original/hero-mountains.jpg";
import everestImg from "@/assets/images_original/everest.jpg";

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
                  Holiday Trip Nepal Pvt. Ltd. is a travel and tourism company established in 2021, dedicated to providing reliable and professional travel solutions for both domestic and international travelers. With years of industry experience and a passionate team of travel specialists, we focus on delivering high-quality services while building strong and lasting relationships with our clients. Our company believes that travel should be comfortable, enjoyable, and accessible for everyone.
                </p>
                <p>
                  Over the years, we have successfully managed travel experiences for individuals, tourists, and corporate clients through customized tour packages, air ticketing, visa assistance, helicopter tours, corporate travel services, and event management. Through our commitment to customer satisfaction, quality service, and professional support, Holiday Trip Nepal Pvt. Ltd. has built a reputation as a trusted and dependable name in the travel industry.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6">
                {aboutStats.map(({ n, l }) => (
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
              Over 100K+ travelers have trusted us with their journeys. Here's why they keep coming back.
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
            {socialProof.map((s) => (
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
            <h2 className="sr text-4xl md:text-5xl font-serif text-foreground">Excellence Since 2021</h2>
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
            {trackRecord.map(({ n, l }) => (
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
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-5">Ready to travel with us?</h2>
          <p className="text-white/70 text-sm max-w-md mx-auto mb-8">Join 100K+ travelers who've trusted Holiday Trip Nepal Pvt. Ltd. for their journeys.</p>
          <Link to="/contact" className="inline-flex items-center gap-3 bg-white text-brand-orange px-8 py-4 text-[11px] font-sans font-medium tracking-[0.18em] uppercase hover:bg-white/90 transition-colors">
            Get in Touch
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
