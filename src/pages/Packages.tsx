import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import everestImg  from "@/assets/everest.jpg";
import kathmanduImg from "@/assets/kathmandu.jpg";
import annapurnaImg from "@/assets/annapurna.jpg";
import heroBg      from "@/assets/hero-bg.jpg";

const packages = [
  {
    title: "Nepal Highlights",
    subtitle: "A Classic Introduction",
    duration: "7 Days / 6 Nights",
    price: "$799",
    img: kathmanduImg,
    tag: null,
    includes: [
      "Kathmandu Valley cultural tour",
      "Pokhara lakeside stay",
      "Guided UNESCO Heritage visits",
      "3-star boutique accommodation",
      "Daily breakfast & select dinners",
      "All airport transfers & transport",
    ],
    itinerary: ["Kathmandu arrival & orientation", "Swayambhunath & Boudhanath", "Patan Durbar Square", "Fly to Pokhara", "Phewa Lake & Sarangkot sunrise", "Annapurna viewpoint excursion", "Departure"],
  },
  {
    title: "Everest Base Camp",
    subtitle: "The Ultimate Pilgrimage",
    duration: "14 Days / 13 Nights",
    price: "$1,899",
    img: everestImg,
    tag: "Most Popular",
    includes: [
      "Lukla return flights included",
      "Certified Sherpa mountain guide",
      "Porter service throughout trek",
      "All tea house lodging on route",
      "Full board meals during trek",
      "EBC trekking permit & TIMS card",
    ],
    itinerary: ["Fly Kathmandu→Lukla, trek to Phakding", "Trek to Namche Bazaar", "Acclimatization day", "Tengboche Monastery", "Dingboche", "Lobuche", "Gorak Shep & EBC", "Kala Patthar sunrise", "Return descent", "Return to Lukla"],
  },
  {
    title: "Grand Nepal",
    subtitle: "The Complete Experience",
    duration: "21 Days / 20 Nights",
    price: "$3,299",
    img: annapurnaImg,
    tag: "Premium",
    includes: [
      "Everest Base Camp trek",
      "Annapurna Poon Hill trek",
      "Chitwan Wildlife Safari (2 nights)",
      "Private guide & porter service",
      "4-star & luxury lodge accommodation",
      "All-inclusive meals & beverages",
    ],
    itinerary: ["Kathmandu heritage tour", "EBC trek (7 days)", "Return to Pokhara", "Poon Hill trek (3 days)", "Chitwan safari", "Kathmandu final day", "Departure"],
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
        <p className="heading-label mb-4"><span className="gold-line"/>Travel Packages</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Journeys Crafted<br /><em style={{ color: "hsl(var(--brand-gold))" }}>For You</em>
        </h1>
      </div>
    </section>
  );
}

export default function PackagesPage() {
  useScrollReveal([]);
  return (
    <div className="page-enter">
      <HeroBanner />

      <section className="section-pad bg-background">
        <div className="container-wide">
          <div className="space-y-6">
            {packages.map((p, i) => (
              <div
                key={p.title}
                className={`sr sr-d${i+1} pkg-card ${p.tag === "Most Popular" ? "featured" : ""} bg-card overflow-hidden`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Image */}
                  <div className="relative overflow-hidden h-64 lg:h-auto">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                    {p.tag && (
                      <div className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-sans tracking-[0.18em] uppercase px-3 py-1">
                        {p.tag}
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="p-6 md:p-8 lg:col-span-2">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 h-full">
                      {/* Main info */}
                      <div className="lg:col-span-3">
                        <span className="text-muted-foreground text-[11px] font-sans tracking-[0.2em] uppercase">{p.subtitle}</span>
                        <h3 className="text-3xl font-serif text-foreground mt-1 mb-2">{p.title}</h3>
                        <span className="text-brand-orange text-[11px] font-sans tracking-[0.15em] uppercase">{p.duration}</span>

                        <ul className="mt-5 space-y-2">
                          {p.includes.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-muted-foreground text-sm">
                              <span className="text-brand-green mt-0.5 flex-shrink-0">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Price & CTA */}
                      <div className="lg:col-span-2 flex flex-col justify-between lg:border-l border-t lg:border-t-0 border-border lg:pl-8 pt-6 lg:pt-0">
                        <div>
                          <div className="text-muted-foreground text-[10px] font-sans tracking-[0.18em] uppercase mb-1">From</div>
                          <div className="text-5xl font-serif text-foreground">{p.price}</div>
                          <div className="text-muted-foreground text-xs font-sans mt-1">per person</div>
                        </div>

                        <div className="mt-6 space-y-3">
                          <Link to="/contact" className="btn-primary w-full justify-center">
                            Book Now
                          </Link>
                          <Link to="/contact" className="btn-outline w-full justify-center text-[10px]">
                            Request Itinerary
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Custom trip CTA */}
          <div className="sr mt-16 border border-border p-12 text-center">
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
