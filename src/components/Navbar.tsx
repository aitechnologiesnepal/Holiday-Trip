import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Home", "Destinations", "Packages", "About", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a1628]/90 backdrop-blur-md shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="logo-glow w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold border-2 border-[#f97316]"
            style={{ background: "linear-gradient(135deg, #1a8fc1, #0a1628)" }}
          >
            🏔️
          </div>
          <div className="leading-tight">
            <div className="text-[#f97316] font-bold text-lg leading-none" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700 }}>
              Holiday Trip Nepal
            </div>
            <div className="text-[#fbbf24] text-[10px] uppercase tracking-[0.2em]" style={{ fontFamily: "'Raleway', sans-serif" }}>
              Born to Explore
            </div>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white/80 hover:text-[#f97316] text-sm font-medium uppercase tracking-wider relative group transition-colors duration-300"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#f97316] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Book Now */}
        <div className="hidden md:block">
          <a
            href="#packages"
            className="btn-magnetic px-6 py-2.5 rounded-full text-white font-semibold text-sm uppercase tracking-wider shadow-lg"
            style={{
              background: "linear-gradient(135deg, #f97316, #fbbf24)",
              fontFamily: "'Raleway', sans-serif",
            }}
          >
            Book Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a1628]/95 backdrop-blur-md px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white/80 hover:text-[#f97316] text-base font-medium uppercase tracking-wider transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#packages"
            className="mt-2 text-center px-6 py-2.5 rounded-full text-white font-semibold text-sm uppercase tracking-wider"
            style={{ background: "linear-gradient(135deg, #f97316, #fbbf24)" }}
            onClick={() => setMenuOpen(false)}
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}
