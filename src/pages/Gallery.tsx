import { useState, useRef, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useAnimations";
import { galleryItems, galleryCategories, GalleryItem } from "@/data/gallery";
import heroBg from "@/assets/images_original/bhaktapur durbar square.jpg";
import { X, ZoomIn, MapPin } from "lucide-react";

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
        <p className="heading-label mb-4"><span className="gold-line"/>Visual Gallery</p>
        <h1 className="heading-xl text-white text-5xl md:text-7xl">
          Captured<br /><em style={{ color: "hsl(var(--brand-gold))" }}>Moments & Memories</em>
        </h1>
      </div>
    </section>
  );
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Trigger scroll reveals when active category updates
  useScrollReveal([activeCategory]);

  const filteredItems = activeCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="page-enter">
      <HeroBanner />

      <section className="section-pad bg-background">
        <div className="container-wide">
          {/* Header intro */}
          <div className="text-center max-w-3xl mx-auto mb-16 sr">
            <p className="heading-label mb-4"><span className="gold-line"/>Born to Explore</p>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
              Our Photogenic <em>Nepal Journeys</em>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Explore actual photography from our high-altitude wilderness treks, wild animal safaris, 
              local cultural street festivals, and bespoke corporate events in Kathmandu's premium venues.
            </p>
          </div>

          {/* Dynamic Categories Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14 sr sr-d1">
            {galleryCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-5 py-2.5 text-[10px] font-sans font-medium tracking-[0.18em] uppercase border transition-all duration-300 ${
                  activeCategory === c.id
                    ? "border-brand-orange bg-brand-orange text-white"
                    : "border-border text-muted-foreground hover:border-brand-orange/40 hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Gallery Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={`sr sr-d${(idx % 4) + 1} group cursor-pointer relative bg-card border border-border overflow-hidden flex flex-col`}
                style={{ contentVisibility: "auto" }}
              >
                {/* Image Container with Zoom */}
                <div className="relative overflow-hidden aspect-[4/3] bg-muted/20">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Subtle overlay hover effect */}
                  <div className="absolute inset-0 bg-[#08090e]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 rounded-full bg-background/85 backdrop-blur-sm border border-border text-brand-orange transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn size={18} />
                    </div>
                  </div>
                  {/* Location Tag */}
                  <div className="absolute bottom-3 left-3 bg-background/90 backdrop-blur-sm px-2.5 py-1 border border-border text-[9px] font-sans font-medium tracking-wider uppercase text-foreground flex items-center gap-1">
                    <MapPin size={10} className="text-brand-orange" />
                    {item.location}
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-5 flex-grow flex flex-col justify-between border-t border-border bg-card">
                  <h3 className="text-lg font-serif text-foreground group-hover:text-brand-orange transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-[9px] font-sans tracking-widest text-muted-foreground uppercase mt-2.5">
                    {item.category}
                  </div>
                </div>

                {/* Dynamic corner outline accent */}
                <div className="absolute inset-0 border border-brand-orange/0 group-hover:border-brand-orange/15 pointer-events-none transition-colors duration-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox / Modal */}
      {lightboxItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-background/95 backdrop-blur-md animate-fade-in"
          onClick={() => setLightboxItem(null)}
        >
          <div 
            className="relative w-full max-w-5xl bg-card border border-border shadow-2xl overflow-hidden flex flex-col lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 p-2 text-foreground/80 bg-background/80 hover:bg-background border border-border hover:text-brand-orange transition-colors"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {/* Lightbox Image */}
            <div className="w-full lg:w-3/5 bg-black/40 flex items-center justify-center min-h-[300px] max-h-[70vh]">
              <img
                src={lightboxItem.img}
                alt={lightboxItem.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Lightbox Details Panel */}
            <div className="w-full lg:w-2/5 p-8 flex flex-col justify-between bg-card border-t lg:border-t-0 lg:border-l border-border">
              <div>
                <div className="flex items-center gap-1.5 text-brand-orange text-[10px] font-sans tracking-[0.18em] uppercase mb-4">
                  <span className="gold-line" />
                  {lightboxItem.category}
                </div>
                <h2 className="text-3xl font-serif text-foreground leading-tight mb-4">
                  {lightboxItem.title}
                </h2>
                
                <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-sans mb-6">
                  <MapPin size={12} className="text-brand-orange" />
                  {lightboxItem.location}
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {lightboxItem.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-border/80 flex items-center justify-between">
                <span className="text-[10px] font-sans tracking-widest text-muted-foreground uppercase">
                  Holiday Trip Nepal
                </span>
                <button
                  onClick={() => setLightboxItem(null)}
                  className="btn-outline py-2.5 px-5 text-[9px]"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
