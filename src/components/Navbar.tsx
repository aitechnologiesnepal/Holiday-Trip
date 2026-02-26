import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";

const NAV = [
  { label: "Home",         path: "/" },
  { label: "Destinations", path: "/destinations" },
  { label: "Packages",     path: "/packages" },
  { label: "About",        path: "/about" },
  { label: "Contact",      path: "/contact" },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        flexShrink: 0,
        width: 44,
        height: 24,
        borderRadius: 12,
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
          top: 3,
          left: isDark ? 23 : 3,
          width: 16,
          height: 16,
          borderRadius: "50%",
          background: "hsl(var(--brand-orange))",
          transition: "left 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          display: "block",
          pointerEvents: "none",
        }}
      />
    </button>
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
      <div className="container-wide flex items-center justify-between h-16 md:h-20 px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-brand-orange/70 flex items-center justify-center overflow-hidden bg-background/30 backdrop-blur-sm">
            <span className="text-brand-gold font-serif font-bold text-sm md:text-base leading-none">H</span>
          </div>
          <div className="leading-none">
            <span className="block text-foreground font-sans text-xs md:text-sm font-medium tracking-wide">
              Holiday Trip <span className="text-brand-orange">Nepal</span>
            </span>
            <span className="block text-muted-foreground text-[8px] md:text-[9px] tracking-[0.22em] uppercase mt-0.5">
              Born to Explore
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
          {NAV.map((n) => {
            const active = location.pathname === n.path;
            return (
              <Link
                key={n.path}
                to={n.path}
                className={`text-[11px] font-sans font-medium tracking-[0.18em] uppercase transition-colors duration-300 relative group ${
                  active ? "text-brand-orange" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {n.label}
                <span className={`absolute -bottom-0.5 left-0 h-px bg-brand-orange transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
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
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-background/97 backdrop-blur-xl border-t border-border px-5 py-7 flex flex-col gap-4">
          {NAV.map((n) => {
            const active = location.pathname === n.path;
            return (
              <Link
                key={n.path}
                to={n.path}
                className={`text-sm font-sans tracking-[0.15em] uppercase transition-colors py-1 ${
                  active ? "text-brand-orange" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <Link to="/contact" className="btn-primary mt-2 text-center">
            Plan Your Trip
          </Link>
        </div>
      </div>
    </header>
  );
}
