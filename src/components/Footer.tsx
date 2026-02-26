const footerLinks = {
  Explore: ["Destinations", "Packages", "Trekking", "Cultural Tours", "Safari"],
  Company: ["About Us", "Our Team", "Testimonials", "Blog", "Careers"],
  Support: ["Contact Us", "FAQ", "Booking Terms", "Privacy Policy", "Safety Guidelines"],
};

const socials = [
  { icon: "📘", label: "Facebook" },
  { icon: "📷", label: "Instagram" },
  { icon: "🐦", label: "Twitter" },
  { icon: "▶️", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer
      className="pt-16 pb-8 border-t border-white/5"
      style={{ background: "#040a14" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="logo-glow w-11 h-11 rounded-full flex items-center justify-center text-lg border-2 border-[#f97316]"
                style={{ background: "linear-gradient(135deg, #1a8fc1, #0a1628)" }}
              >
                🏔️
              </div>
              <div>
                <div
                  className="text-[#f97316] font-bold text-base leading-none"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  Holiday Trip Nepal
                </div>
                <div
                  className="text-[#fbbf24] text-[9px] uppercase tracking-[0.2em]"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  Born to Explore
                </div>
              </div>
            </div>
            <p
              className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              Your trusted partner for unforgettable Himalayan adventures since 2009.
              Explore Nepal with confidence.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-base hover:border-[#f97316]/60 hover:bg-[#f97316]/10 transition-all duration-300"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4
                className="text-white font-bold text-sm uppercase tracking-widest mb-5"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/40 hover:text-[#f97316] text-sm transition-colors duration-200"
                      style={{ fontFamily: "'Raleway', sans-serif" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-white/25 text-xs"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            © 2024 Holiday Trip Nepal. All rights reserved. Born to Explore.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/25 hover:text-white/50 text-xs transition-colors"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
