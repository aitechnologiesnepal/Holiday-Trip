import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import { nepalPackages, internationalPackages, Package } from "@/data/packages";
import heroBg from "@/assets/images_original/hero-bg.jpg";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Clock, CheckCircle2 } from "lucide-react";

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
        <p className="heading-label mb-4"><span className="gold-line"/>Travel Packages</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Journeys Crafted<br /><em style={{ color: "hsl(var(--brand-gold))" }}>For You</em>
        </h1>
      </div>
    </section>
  );
}

function PackageList({ title, items }: { title: string; items: Package[] }) {
  return (
    <div className="mb-24">
      <div className="mb-12 border-b border-border pb-6 flex items-baseline justify-between">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">{title}</h2>
        <span className="text-brand-orange text-xs font-sans tracking-widest uppercase hidden sm:block">{items.length} Tours Available</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((p, i) => (
          <Dialog key={p.title}>
            <DialogTrigger asChild>
              <div
                className={`sr sr-d${(i % 5) + 1} pkg-card bg-card overflow-hidden flex flex-col cursor-pointer group h-full relative`}
              >
                {/* Image Section */}
                <div className="relative overflow-hidden h-64 w-full flex-shrink-0">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Top Left Tag / CTA */}
                  {p.tag && (
                    <div className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-sans tracking-[0.18em] uppercase px-3 py-1.5 shadow-md z-10">
                      {p.tag}
                    </div>
                  )}
                  {/* Top Right Duration Badge */}
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm text-foreground text-[10px] font-sans tracking-wider px-3 py-1.5 flex items-center gap-1.5 rounded-full shadow-sm z-10">
                    <Clock size={12} className="text-brand-orange" />
                    {p.duration}
                  </div>
                  {/* Gradient Overlay for better text readability if needed */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content / Footer Section */}
                <div className="p-6 flex flex-col flex-grow border-t border-border">
                  <div className="flex-grow">
                    <h3 className="text-2xl font-serif text-foreground mb-2 group-hover:text-brand-orange transition-colors">{p.title}</h3>
                    <p className="text-muted-foreground text-xs uppercase tracking-widest mb-4">{p.subtitle}</p>
                    <div className="text-2xl font-serif text-foreground mb-4">
                      {p.price} <span className="text-xs font-sans text-muted-foreground">/ person</span>
                    </div>
                  </div>
                  
                  {/* Buttons */}
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border/50">
                    <Link 
                      to={`/contact?package=${encodeURIComponent(p.title)}`} 
                      className="btn-primary flex-1 py-3 text-[10px] z-20 text-center" 
                      onClick={(e) => e.stopPropagation()}
                    >
                      Book Now
                    </Link>
                    <Link 
                      to={`/itinerary?package=${encodeURIComponent(p.title)}`} 
                      className="btn-outline flex-1 py-3 text-[10px] z-20 text-center" 
                      onClick={(e) => e.stopPropagation()}
                    >
                      Itinerary
                    </Link>
                  </div>
                </div>
              </div>
            </DialogTrigger>
            
            {/* Modal Content */}
            <DialogContent className="max-w-2xl bg-card border-border p-0 overflow-hidden rounded-xl">
              <div className="relative h-64 w-full">
                 <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                 <div className="absolute bottom-6 left-6 right-6">
                    <DialogTitle className="text-3xl md:text-4xl font-serif text-foreground mb-2">{p.title}</DialogTitle>
                    <DialogDescription className="text-brand-orange font-sans tracking-widest uppercase text-xs">
                      {p.duration} • {p.subtitle}
                    </DialogDescription>
                 </div>
              </div>
              <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
                   <div>
                     <p className="text-muted-foreground text-xs uppercase tracking-widest mb-1">Starting From</p>
                     <p className="text-3xl font-serif text-foreground">{p.price}</p>
                   </div>
                   <div className="flex gap-2.5">
                     <Link to={`/itinerary?package=${encodeURIComponent(p.title)}`} className="btn-outline py-2.5 px-4 text-xs font-sans tracking-wider uppercase font-medium">Itinerary</Link>
                     <Link to={`/contact?package=${encodeURIComponent(p.title)}`} className="btn-primary py-2.5 px-4 text-xs font-sans tracking-wider uppercase font-medium">Book This Trip</Link>
                   </div>
                </div>
                
                <h4 className="text-xl font-serif text-foreground mb-4">Package Includes</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {p.includes.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="text-brand-orange mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-muted/30 p-6 rounded-lg border border-border">
                  <h4 className="text-xl font-serif text-foreground mb-3">Perfect Description</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Experience the magic of {p.title} with our carefully curated itinerary. 
                    This {p.duration} journey offers the perfect blend of adventure, culture, and relaxation. 
                    Enjoy premium services, expert guidance, and unforgettable memories tailored just for you.
                    (Detailed daily itinerary provided upon request.)
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}

export default function PackagesPage({ type = "all" }: { type?: "nepal" | "international" | "all" }) {
  useScrollReveal([]);
  return (
    <div className="page-enter">
      <HeroBanner />

      <section className="section-pad bg-background">
        <div className="container-wide">
          {(type === "all" || type === "nepal") && (
            <PackageList title="Nepal Packages" items={nepalPackages} />
          )}
          {(type === "all" || type === "international") && (
            <PackageList title="International Packages" items={internationalPackages} />
          )}

          {/* Custom trip CTA */}
          <div className="sr mt-16 border border-border p-12 text-center bg-card/30 backdrop-blur-sm">
            <p className="heading-label mb-4"><span className="gold-line"/>Custom Journeys</p>
            <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Don't see what you're looking for?
            </h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 leading-relaxed">
              Every traveler is unique. We design fully bespoke itineraries tailored precisely to your 
              interests, fitness level, and travel dates.
            </p>
            <Link to="/contact" className="btn-primary">
              Plan Custom Trip
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

