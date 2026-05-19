import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useAnimations";
import { cols, socialIcons, legalLinks } from "@/data/footer";
import holidayLogo from "@/assets/holidayLogo.png";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-wide px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <img
                src={holidayLogo}
                alt="Holiday Trip Nepal - Born to Explore"
                className="h-12 md:h-16 w-auto object-contain drop-shadow-sm"
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-8">
              Nepal's premier travel company crafting extraordinary Himalayan journeys since 2009.
              Trusted by 5,000+ adventurers worldwide.
            </p>
            <div className="flex gap-3">
              {socialIcons.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 border border-brand-orange flex items-center justify-center text-brand-orange hover:bg-brand-orange hover:text-white transition-all duration-300"
                >
                  <Icon size={16} />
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
            {legalLinks.map((t) => (
              <a key={t} href="#" className="text-muted-foreground hover:text-foreground/60 text-xs transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
