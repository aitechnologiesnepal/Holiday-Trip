import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV = [
  { label: "Home",         path: "/" },
  { label: "Destinations", path: "/destinations" },
  { label: "Packages",     path: "/packages" },
  { label: "About",        path: "/about" },
  { label: "Contact",      path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // close mobile menu on route change
  useEffect(() => { setOpen(false); }, [location]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "nav-scrolled" : "bg-transparent"}`}
    >
      <div className="container-wide flex items-center justify-between h-20 px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full border border-brand-orange/70 flex items-center justify-center overflow-hidden">
            <span className="text-brand-gold font-serif font-bold text-base leading-none">H</span>
          </div>
          <div className="leading-none">
            <span className="block text-white font-sans text-sm font-medium tracking-wide">
              Holiday Trip <span className="text-brand-orange">Nepal</span>
            </span>
            <span className="block text-muted-foreground text-[9px] tracking-[0.22em] uppercase mt-0.5">
              Born to Explore
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => {
            const active = location.pathname === n.path;
            return (
              <Link
                key={n.path}
                to={n.path}
                className={`text-[11px] font-sans font-medium tracking-[0.18em] uppercase transition-colors duration-300 relative group ${
                  active ? "text-brand-orange" : "text-white/70 hover:text-white"
                }`}
              >
                {n.label}
                <span className={`absolute -bottom-0.5 left-0 h-px bg-brand-orange transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link to="/contact" className="hidden lg:block btn-primary text-[11px] py-3 px-6">
          Plan Your Trip
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-8 h-8 flex flex-col justify-center gap-1.5 group"
          aria-label="Menu"
        >
          <span className={`block h-px bg-white transition-all duration-300 ${open ? "w-full rotate-45 translate-y-2.5" : "w-full"}`} />
          <span className={`block h-px bg-white transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3/4"}`} />
          <span className={`block h-px bg-white transition-all duration-300 ${open ? "w-full -rotate-45 -translate-y-2.5" : "w-1/2"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-[rgba(8,13,22,0.97)] backdrop-blur-xl border-t border-white/5 px-6 py-8 flex flex-col gap-5">
          {NAV.map((n) => (
            <Link
              key={n.path}
              to={n.path}
              className="text-white/70 hover:text-white text-sm font-sans tracking-[0.15em] uppercase transition-colors"
            >
              {n.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary mt-2 justify-center text-center">
            Plan Your Trip
          </Link>
        </div>
      </div>
    </header>
  );
}
