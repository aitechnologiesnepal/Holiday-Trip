import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";

const cols = [
  {
    title: "Explore",
    links: ["Everest Base Camp", "Annapurna Circuit", "Kathmandu Valley", "Chitwan Safari", "Pokhara Lakeside"],
  },
  {
    title: "Services",
    links: ["Custom Trekking", "Cultural Tours", "Wildlife Safari", "Luxury Lodges", "Photography Tours"],
  },
  {
    title: "Company",
    links: ["About Us", "Our Team", "Testimonials", "Sustainability", "Careers"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-wide px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-full border border-brand-orange/70 flex items-center justify-center bg-background">
                <span className="text-brand-gold font-serif font-bold text-base">H</span>
              </div>
              <div>
                <span className="block text-foreground font-sans text-sm font-medium">
                  Holiday Trip <span className="text-brand-orange">Nepal</span>
                </span>
                <span className="block text-muted-foreground text-[9px] tracking-[0.22em] uppercase mt-0.5">
                  Born to Explore
                </span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-8">
              Nepal's premier travel company crafting extraordinary Himalayan journeys since 2009.
              Trusted by 5,000+ adventurers worldwide.
            </p>
            <div className="flex gap-3">
              {["FB", "IG", "YT", "TW"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 border border-border flex items-center justify-center text-[10px] text-muted-foreground hover:border-brand-orange hover:text-brand-orange transition-all duration-300 font-sans tracking-wider"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h5 className="text-foreground text-[11px] font-sans font-medium tracking-[0.2em] uppercase mb-5">
                {col.title}
              </h5>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">© 2024 Holiday Trip Nepal. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
              <a key={t} href="#" className="text-muted-foreground hover:text-foreground/60 text-xs transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
