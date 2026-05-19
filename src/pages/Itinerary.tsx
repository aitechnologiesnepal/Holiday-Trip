import { useRef, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import { nepalPackages, internationalPackages, Package } from "@/data/packages";
import { generateItinerary } from "@/data/itineraries";
import heroDefaultBg from "@/assets/images_original/hero-bg.jpg";
import { Clock, DollarSign, CheckCircle2, ChevronRight, MapPin, Compass, Utensils, Home } from "lucide-react";

function HeroBanner({ title, img }: { title: string; img: string }) {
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
    <section ref={secRef} className="parallax-hero" style={{ height: "55vh", minHeight: "420px" }}>
      <div ref={bgRef} className="parallax-bg" style={{ backgroundImage: `url(${img || heroDefaultBg})` }} />
      <div className="absolute inset-0 bg-[#08090e]/60" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <p className="heading-label mb-4"><span className="gold-line"/>Tour Itinerary</p>
        <h1 className="heading-xl text-white text-4xl md:text-6xl max-w-4xl leading-tight">
          {title}<br /><em style={{ color: "hsl(var(--brand-gold))" }}>Day-by-Day Journey</em>
        </h1>
      </div>
    </section>
  );
}

export default function ItineraryPage() {
  useScrollReveal([]);
  const location = useLocation();
  
  // Parse package title from URL query parameter (?package=...)
  const queryParams = new URLSearchParams(location.search);
  const packageTitle = queryParams.get("package") || "Everest Base Camp Tour";

  // Find the package details
  const allPackages = [...nepalPackages, ...internationalPackages];
  const pkg = allPackages.find(p => p.title.toLowerCase() === packageTitle.toLowerCase()) || allPackages[0];

  if (!pkg) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-background p-6">
        <h2 className="text-3xl font-serif text-foreground mb-4">Itinerary Not Found</h2>
        <p className="text-muted-foreground text-sm mb-8">We could not locate the requested package details.</p>
        <Link to="/packages" className="btn-primary">Return to Packages</Link>
      </div>
    );
  }

  const daysList = generateItinerary(pkg.title, pkg.duration, pkg.includes);

  return (
    <div className="page-enter">
      <HeroBanner title={pkg.title} img={pkg.img} />

      <section className="section-pad bg-background">
        <div className="container-wide">
          
          {/* Back button navigation */}
          <div className="mb-10 sr">
            <Link to="/packages" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-brand-orange transition-colors uppercase tracking-widest font-sans">
              <ChevronRight className="rotate-180" size={14} /> Back to Packages
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Left Column: Vertical Timeline */}
            <div className="lg:col-span-2 space-y-12">
              <div className="sr mb-10">
                <span className="text-[10px] font-sans tracking-[0.18em] uppercase text-brand-orange mb-2 block">Chronological Route</span>
                <h2 className="text-3xl md:text-4xl font-serif text-foreground">Detailed Daily Guide</h2>
                <div className="h-px bg-border mt-4 w-full" />
              </div>

              {/* Day-by-Day Timeline List */}
              <div className="relative pl-6 md:pl-10 space-y-12">
                {/* Timeline vertical bar */}
                <div className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-brand-orange/20" />

                {daysList.map((day, idx) => (
                  <div key={day.day} className="sr sr-d2 relative">
                    {/* Circle Node Node */}
                    <div className="absolute left-[-23px] md:left-[-35px] top-1.5 w-6 h-6 rounded-full bg-background border-2 border-brand-orange flex items-center justify-center z-10 shadow-sm">
                      <span className="text-[8px] font-sans font-bold text-brand-orange">0{day.day}</span>
                    </div>

                    <div className="p-6 md:p-8 bg-card border border-border hover:border-brand-orange/30 transition-colors">
                      <span className="text-[9px] font-sans tracking-widest text-brand-orange uppercase mb-1 block">Day 0{day.day} Agenda</span>
                      <h3 className="text-2xl font-serif text-foreground mb-4">{day.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {day.desc}
                      </p>

                      {/* Day meta tags (Accommodation, Meals, Altitude) */}
                      <div className="flex flex-wrap gap-4 pt-4 border-t border-border/60 text-xs">
                        <div className="flex items-center gap-1.5 text-foreground/90">
                          <Home size={14} className="text-brand-orange/80" />
                          <span className="text-muted-foreground font-sans">Lodging:</span>
                          <span className="font-sans font-medium">{day.accommodation}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-foreground/90">
                          <Utensils size={14} className="text-brand-orange/80" />
                          <span className="text-muted-foreground font-sans">Meals:</span>
                          <span className="font-sans font-medium">{day.meals}</span>
                        </div>
                        {day.maxAltitude && (
                          <div className="flex items-center gap-1.5 text-foreground/90">
                            <Compass size={14} className="text-brand-orange/80" />
                            <span className="text-muted-foreground font-sans">Altitude:</span>
                            <span className="font-sans font-medium">{day.maxAltitude}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Sticky Summary & Inclusions */}
            <div className="lg:col-span-1 space-y-8 sticky top-32">
              
              {/* Package Summary Card */}
              <div className="sr sr-d3 bg-card border border-border p-6 md:p-8 relative overflow-hidden flex flex-col justify-between">
                <div>
                  <span className="text-brand-orange text-[10px] font-sans tracking-[0.18em] uppercase mb-4 block">
                    {pkg.subtitle}
                  </span>
                  <h3 className="text-3xl font-serif text-foreground mb-6">Trip Details</h3>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between py-3 border-b border-border/80">
                      <div className="flex items-center gap-2.5 text-muted-foreground text-sm font-sans">
                        <Clock size={16} className="text-brand-orange" />
                        Duration
                      </div>
                      <span className="text-foreground text-sm font-sans font-medium">{pkg.duration}</span>
                    </div>
                    
                    <div className="flex items-center justify-between py-3 border-b border-border/80">
                      <div className="flex items-center gap-2.5 text-muted-foreground text-sm font-sans">
                        <DollarSign size={16} className="text-brand-orange" />
                        Starting From
                      </div>
                      <span className="text-foreground text-base font-serif font-bold">{pkg.price}</span>
                    </div>
                  </div>

                  <h4 className="text-lg font-serif text-foreground mb-4">What's Included</h4>
                  <ul className="space-y-3 mb-8">
                    {pkg.includes.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                        <CheckCircle2 size={14} className="text-brand-orange mt-0.5 flex-shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 mt-4">
                  <Link to={`/contact?package=${encodeURIComponent(pkg.title)}`} className="btn-primary w-full text-center py-3.5 text-[10px] font-medium tracking-[0.18em] uppercase block">
                    Book This Journey
                  </Link>
                  <Link to="/contact" className="btn-outline w-full text-center py-3.5 text-[10px] font-medium tracking-[0.18em] uppercase block">
                    Request customization
                  </Link>
                </div>
              </div>

              {/* Safety notice block */}
              <div className="sr sr-d4 p-6 bg-card border border-border text-left">
                <span className="text-brand-orange text-[9px] font-sans tracking-[0.15em] uppercase mb-2 block font-medium">Safety Standard</span>
                <h4 className="text-lg font-serif text-foreground mb-2">Wilderness Safety</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  All alpine operations include experienced rescue sherpas, full oxygen tanks, 
                  satellite trackers, and immediate helicopter evacuation stand-bys.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
