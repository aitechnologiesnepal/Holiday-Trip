import { useState, useRef, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useAnimations";
import { programTypes, sampleItinerary, programInclusions, ItineraryDay } from "@/data/program";
import heroBg from "@/assets/images_original/Cultural program organized in hyatt.jpg";
import { Calendar, MapPin, Award, CheckCircle, Shield, Briefcase, FileText } from "lucide-react";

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
        <p className="heading-label mb-4"><span className="gold-line"/>Curated Travel</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Experiential<br /><em style={{ color: "hsl(var(--brand-gold))" }}>Travel Programs</em>
        </h1>
      </div>
    </section>
  );
}

export default function ProgramPage() {
  useScrollReveal([]);
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", programType: "prog-mice", travelers: "", dates: "", message: ""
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

      {/* Program Categories Section */}
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="text-center max-w-3xl mx-auto mb-20 sr">
            <p className="heading-label mb-4"><span className="gold-line"/>Tailored Itineraries</p>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
              Our Signature <em>Program Models</em>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We design meticulously detailed travel plans. Whether you are leading a large-scale corporate event 
              or navigating high-altitude desert plateaus, our plans offer unmatched luxury, security, and cultural depth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {programTypes.map((prog, idx) => (
              <div 
                key={prog.id}
                className={`sr sr-d${(idx % 2) + 1} flex flex-col bg-card border border-border overflow-hidden`}
              >
                {/* Image header with overlay text */}
                <div className="relative overflow-hidden aspect-[16/9] bg-muted/20">
                  <img
                    src={prog.img}
                    alt={prog.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-103"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#08090e]/40" />
                  <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 border border-border text-[9px] font-sans font-medium tracking-[0.18em] uppercase text-foreground">
                    {prog.tag}
                  </span>
                </div>

                {/* Details list */}
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-serif text-foreground mb-4">
                      {prog.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {prog.summary}
                    </p>
                    <ul className="space-y-3.5 mb-8">
                      {prog.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-foreground/90">
                          <CheckCircle size={14} className="text-brand-orange mt-0.5 flex-shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a 
                    href="#proposal-form" 
                    onClick={() => setForm({ ...form, programType: prog.id })}
                    className="btn-outline w-full text-center"
                  >
                    Select & Customize
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Timeline Section */}
      <section className="section-pad bg-muted/20 border-t border-b border-border">
        <div className="container-wide">
          <div className="text-center max-w-3xl mx-auto mb-20 sr">
            <p className="heading-label mb-4"><span className="gold-line"/>Program Demonstration</p>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
              The Royal Nepal <em>Experiential Journey</em>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              To illustrate our standard of luxury planning, explore this detailed sample 6-day program, 
              crafted for discerning guests seeking high-altitude views and authentic cultural connections.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto pl-6 md:pl-0">
            {/* Center spine line for desktop, left line for mobile */}
            <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-brand-orange/20 -translate-x-1/2" />

            <div className="space-y-16">
              {sampleItinerary.map((day, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div 
                    key={day.day} 
                    className={`relative flex flex-col md:flex-row items-stretch ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Circle Node Marker */}
                    <div className="absolute left-[-15px] md:left-1/2 top-0 w-[30px] h-[30px] rounded-full bg-background border-2 border-brand-orange flex items-center justify-center z-10 -translate-x-1/2 shadow-sm">
                      <span className="text-[10px] font-sans font-bold text-brand-orange">0{day.day}</span>
                    </div>

                    {/* Content Card Side */}
                    <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${isEven ? "md:pr-14 text-left md:text-right" : "md:pl-14 text-left"} sr sr-d1`}>
                      <span className="inline-block text-[10px] font-sans tracking-[0.18em] uppercase text-brand-orange mb-2 bg-brand-orange/5 px-2.5 py-1 border border-brand-orange/25">
                        Day {day.day} Program
                      </span>
                      <h4 className="text-2xl font-serif text-foreground mb-1">
                        {day.title}
                      </h4>
                      <div className="flex items-center gap-1.5 justify-start md:justify-start lg:justify-start text-xs font-sans text-muted-foreground mb-4">
                        <MapPin size={11} className="text-brand-orange" />
                        {day.subtitle}
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {day.description}
                      </p>
                      
                      {/* Highlight segment */}
                      <div className={`p-4 bg-card border border-border inline-block text-left w-full ${isEven ? "md:ml-auto" : ""}`}>
                        <div className="text-[9px] font-sans tracking-[0.15em] uppercase text-brand-gold mb-1 font-medium flex items-center gap-1.5">
                          <Award size={11} />
                          Featured Highlight
                        </div>
                        <p className="text-foreground/95 text-xs font-sans italic leading-relaxed">
                          "{day.highlight}"
                        </p>
                      </div>
                    </div>

                    {/* Blank spacer side */}
                    <div className="hidden md:block w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Program Inclusions Section */}
      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programInclusions.map((inc, i) => (
              <div 
                key={inc.title}
                className={`sr sr-d${i + 1} p-6 border border-border hover:border-brand-orange/30 bg-card/60 transition-colors flex flex-col justify-between`}
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mb-5">
                    {i === 0 && <Calendar size={16} />}
                    {i === 1 && <Briefcase size={16} />}
                    {i === 2 && <MapPin size={16} />}
                    {i === 3 && <Shield size={16} />}
                  </div>
                  <h4 className="text-xl font-serif text-foreground mb-3">{inc.title}</h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">{inc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customized Proposal Form Section */}
      <section id="proposal-form" className="section-pad bg-muted/10 border-t border-border">
        <div className="container-wide max-w-4xl">
          <div className="text-center max-w-3xl mx-auto mb-14 sr">
            <p className="heading-label mb-4"><span className="gold-line"/>Request Proposal</p>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
              Create Your <em>Custom Program</em>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Share your travel group size, preferred themes, and calendar dates with us. 
              Our designers will craft a detailed itinerary and digital program proposal within 24 hours.
            </p>
          </div>

          <div className="glass-card border border-border p-8 md:p-12 sr sr-d2 relative overflow-hidden">
            {submitted ? (
              <div className="text-center py-8 animate-fade-in">
                <div className="w-16 h-16 bg-brand-gold/15 border border-brand-gold/45 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl text-brand-gold">
                  ✓
                </div>
                <h3 className="text-3xl font-serif text-foreground mb-4">Request Logged Successfully</h3>
                <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed mb-6">
                  Thank you for submitting your custom program parameters. A senior travel concierge has been 
                  assigned to your request and will provide your custom program itinerary shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline text-[10px]"
                >
                  Create New Request
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Full Name <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handle}
                      required
                      placeholder="e.g. Robert Vance"
                      className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/30"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Company Name / Group
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handle}
                      placeholder="e.g. Vance Corporate Travel"
                      className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Email Address <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handle}
                      required
                      placeholder="e.g. robert@example.com"
                      className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/30"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Phone Number <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handle}
                      required
                      placeholder="e.g. +1 555-019-2834"
                      className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="sm:col-span-1">
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Program Focus <span className="text-brand-orange">*</span>
                    </label>
                    <select
                      name="programType"
                      value={form.programType}
                      onChange={handle}
                      required
                      className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors"
                    >
                      <option value="prog-mice">MICE & Incentive</option>
                      <option value="prog-culture">Heritage Immersion</option>
                      <option value="prog-alpine">Alpine Trekking</option>
                      <option value="prog-desert">Mustang 4x4 Off-Road</option>
                    </select>
                  </div>
                  <div className="sm:col-span-1">
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Group Size <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="number"
                      name="travelers"
                      value={form.travelers}
                      onChange={handle}
                      required
                      min={1}
                      placeholder="e.g. 15"
                      className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/30"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                      Travel Timeline
                    </label>
                    <input
                      type="text"
                      name="dates"
                      value={form.dates}
                      onChange={handle}
                      placeholder="e.g. October 2026"
                      className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-sans tracking-[0.18em] uppercase text-muted-foreground mb-2">
                    Custom Requests & Event Objectives
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    rows={4}
                    placeholder="Specify special dietary profiles, team building goals, luxury upgrades..."
                    className="w-full bg-background border border-border text-foreground text-sm px-4 py-3 focus:outline-none focus:border-brand-orange/60 transition-colors placeholder:text-muted-foreground/30 resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center mt-2.5">
                  Submit Proposal Parameters
                  <FileText size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
