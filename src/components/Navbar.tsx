import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon } from "lucide-react";
import holidayLogo from "@/assets/holidayLogo.png";

const NAV = [
  { label: "Home",         path: "/" },
  { label: "Destinations", path: "/destinations" },
  { 
    label: "Packages",     
    path: "/packages",
    dropdown: [
      { label: "Nepal Packages", path: "/packages/nepal" },
      { label: "International Packages", path: "/packages/international" },
    ]
  },

  { 
    label: "Gallery & Program",     
    path: "/gallery",
    dropdown: [
      { label: "Gallery", path: "/gallery" },
      { label: "Program", path: "/program" },
    ]
  },
    { label: "Services",     path: "/services" },
    { label: "About",        path: "/about" },

  // { label: "Contact",      path: "/contact" },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className="flex items-center gap-2.5">
      <Sun 
        size={14} 
        className={`transition-colors duration-300 ${!isDark ? "text-brand-orange" : "text-foreground/30"}`} 
      />
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        style={{
          flexShrink: 0,
          width: 40,
          height: 20,
          borderRadius: 10,
          border: `1px solid ${isDark ? "hsl(28 88% 52% / 0.4)" : "hsl(var(--border))"}`,
          background: isDark ? "hsl(28 88% 52% / 0.15)" : "hsl(var(--muted))",
          position: "relative",
          cursor: "pointer",
          transition: "background 0.3s ease, border-color 0.3s ease",
          padding: 0,
          outline: "none",
          display: "inline-block",
          verticalAlign: "middle",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 2,
            left: isDark ? 22 : 2,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "hsl(var(--brand-orange))",
            transition: "left 0.3s cubic-bezier(0.34,1.56,0.64,1)",
            display: "block",
            pointerEvents: "none",
          }}
        />
      </button>
      <Moon 
        size={14} 
        className={`transition-colors duration-300 ${isDark ? "text-brand-orange" : "text-foreground/30"}`} 
      />
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const location                = useLocation();
  const { theme }               = useTheme();
  const isLight                 = theme === "light";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-scrolled" : isLight ? "bg-white/85 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container-wide flex items-center justify-between h-24 md:h-28 px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-4 group flex-shrink-0">
          <img
            src={holidayLogo}
            alt="Holiday Trip Nepal - Born to Explore"
            className="h-12 md:h-16 w-auto object-contain drop-shadow-sm"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
          {NAV.map((n) => {
            const active = location.pathname === n.path || (n.dropdown?.some(d => location.pathname === d.path));
            return (
              <div key={n.path} className="relative group">
                <Link
                  to={n.path}
                  className={`text-[11px] font-sans font-medium tracking-[0.18em] uppercase transition-colors duration-300 py-6 flex items-center gap-1.5 ${
                    active ? "text-brand-orange" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {n.label}
                  {n.dropdown && (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="opacity-70 group-hover:opacity-100 transition-transform duration-300 group-hover:rotate-180">
                      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                  <span className={`absolute bottom-4 left-0 h-px bg-brand-orange transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
                </Link>

                {n.dropdown && (
                  <div className="absolute top-[85%] left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 z-50">
                    <div className="bg-background/95 backdrop-blur-md border border-border shadow-xl min-w-[220px] flex flex-col py-2">
                      {n.dropdown.map(d => (
                        <Link 
                          key={d.path} 
                          to={d.path}
                          className={`px-5 py-3 text-[10px] font-sans font-medium tracking-[0.15em] uppercase hover:bg-muted/50 hover:text-brand-orange transition-colors ${location.pathname === d.path ? "text-brand-orange bg-muted/20" : "text-foreground/80"}`}
                        >
                          {d.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right side: toggle + CTA */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5">
          <ThemeToggle />
          <Link to="/contact" className="btn-primary text-[11px] py-3 px-6">
            Plan Your Trip
          </Link>
        </div>

        {/* Mobile: toggle + hamburger */}
        <div className="lg:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="w-8 h-8 flex flex-col justify-center gap-1.5 flex-shrink-0"
            aria-label="Menu"
          >
            <span className={`block h-px bg-foreground transition-all duration-300 ${open ? "w-6 rotate-45 translate-y-[9px]" : "w-6"}`} />
            <span className={`block h-px bg-foreground transition-all duration-300 ${open ? "w-0 opacity-0" : "w-4"}`} />
            <span className={`block h-px bg-foreground transition-all duration-300 ${open ? "w-6 -rotate-45 -translate-y-[9px]" : "w-5"}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-[80vh]" : "max-h-0"}`}>
        <div className="bg-background/97 backdrop-blur-xl border-t border-border px-5 py-7 flex flex-col gap-4 overflow-y-auto">
          {NAV.map((n) => {
            const active = location.pathname === n.path || (n.dropdown?.some(d => location.pathname === d.path));
            return (
              <div key={n.path} className="flex flex-col">
                <Link
                  to={n.path}
                  onClick={() => !n.dropdown && setOpen(false)}
                  className={`text-sm font-sans tracking-[0.15em] uppercase transition-colors py-1 ${
                    active ? "text-brand-orange" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
                {n.dropdown && (
                  <div className="flex flex-col pl-4 mt-2 gap-2 border-l border-border ml-2">
                    {n.dropdown.map(d => (
                      <Link
                        key={d.path}
                        to={d.path}
                        onClick={() => setOpen(false)}
                        className={`text-xs font-sans tracking-[0.15em] uppercase transition-colors py-1 ${
                          location.pathname === d.path ? "text-brand-orange" : "text-foreground/60 hover:text-foreground"
                        }`}
                      >
                        {d.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 text-center">
            Plan Your Trip
          </Link>
        </div>
      </div>
    </header>
  );
}
