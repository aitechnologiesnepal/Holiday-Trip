import { useState, useRef, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useAnimations";
import heroBg from "@/assets/hero-bg.jpg";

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
    <section ref={secRef} className="parallax-hero" style={{ height: "50vh", minHeight: "380px" }}>
      <div ref={bgRef} className="parallax-bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="absolute inset-0 bg-[#08090e]/60" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <p className="heading-label mb-4"><span className="gold-line"/>Get In Touch</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Let's Plan Your<br /><em style={{ color: "hsl(var(--brand-gold))" }}>Adventure</em>
        </h1>
      </div>
    </section>
  );
}

const interests = ["Trekking", "Cultural Tours", "Wildlife Safari", "Luxury Travel", "Photography Tour", "Custom Trip"];

export default function ContactPage() {
  useScrollReveal([]);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", destination: "", dates: "", travelers: "", interest: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-enter">
      <HeroBanner />

      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Info sidebar */}
            <div className="lg:col-span-2 sr sr-left">
              <p className="heading-label mb-4"><span className="gold-line"/>Contact Us</p>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
                We'd Love to Hear<br /><em>From You</em>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-10">
                Whether you have a specific destination in mind or just need inspiration, 
                our travel experts are ready to design your perfect Nepal adventure.
              </p>

              <div className="space-y-6">
                {[
                  { label: "Office", value: "Thamel, Kathmandu 44600, Nepal" },
                  { label: "Phone", value: "+977-1-4000000" },
                  { label: "Email", value: "info@holidaytripnepal.com" },
                  { label: "Hours", value: "Mon–Sat 9am – 6pm NPT" },
                ].map((c) => (
                  <div key={c.label} className="border-l border-brand-orange/40 pl-5">
                    <div className="text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-1">{c.label}</div>
                    <div className="text-foreground text-sm">{c.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 md:mt-10 p-6 md:p-7 bg-card border border-border">
                <div className="text-brand-orange text-[11px] font-sans tracking-[0.18em] uppercase mb-2">Response Time</div>
                <div className="text-foreground font-serif text-2xl mb-1">Within 24 Hours</div>
                <div className="text-muted-foreground text-xs">We respond to all enquiries within one business day</div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 sr sr-right">
              {submitted ? (
                <div className="border border-border p-12 text-center">
                  <div className="text-5xl mb-5 font-serif text-brand-gold">✓</div>
                  <h3 className="text-2xl font-serif text-foreground mb-3">Message Received</h3>
                  <p className="text-muted-foreground text-sm">
                    Thank you for reaching out. Our team will respond within 24 hours with a 
                    personalised proposal for your Nepal journey.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { name: "name",  label: "Full Name",   type: "text",  required: true },
                      { name: "email", label: "Email",       type: "email", required: true },
                      { name: "phone", label: "Phone",       type: "tel",   required: false },
                      { name: "travelers", label: "Number of Travelers", type: "number", required: false },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                          {f.label}{f.required && <span className="text-brand-orange ml-1">*</span>}
                        </label>
                        <input
                          type={f.type}
                          name={f.name}
                          value={(form as any)[f.name]}
                          onChange={handle}
                          required={f.required}
                          className="w-full bg-card border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/40"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Interest */}
                  <div>
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Trip Interest
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {interests.map((i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setForm({ ...form, interest: i })}
                          className={`px-4 py-2 text-[11px] font-sans tracking-[0.12em] uppercase border transition-all duration-200 ${
                            form.interest === i
                              ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                              : "border-border text-muted-foreground hover:border-brand-orange/40"
                          }`}
                        >
                          {i}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                        Preferred Destination
                      </label>
                      <input
                        type="text"
                        name="destination"
                        value={form.destination}
                        onChange={handle}
                        placeholder="e.g. Everest Base Camp"
                        className="w-full bg-card border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/40"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                        Travel Dates
                      </label>
                      <input
                        type="text"
                        name="dates"
                        value={form.dates}
                        onChange={handle}
                        placeholder="e.g. March 2025"
                        className="w-full bg-card border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Tell us about your dream trip
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handle}
                      rows={5}
                      placeholder="Share your expectations, fitness level, special requirements..."
                      className="w-full bg-card border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/40 resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    Send Enquiry
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
