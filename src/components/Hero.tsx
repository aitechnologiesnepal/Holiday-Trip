import { useEffect, useRef, useMemo } from "react";

// Generate stars once
function generateStars(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: Math.random() * 55,
    left: Math.random() * 100,
    size: Math.random() * 2.5 + 0.8,
    dur: (Math.random() * 3 + 2).toFixed(1),
    delay: (Math.random() * 4).toFixed(1),
  }));
}

export default function Hero() {
  const starsData = useMemo(() => generateStars(120), []);
  const planeRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const mtn1Ref = useRef<HTMLDivElement>(null);
  const mtn2Ref = useRef<HTMLDivElement>(null);
  const palmRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animId: number;
    const onScroll = () => {
      animId = requestAnimationFrame(() => {
        const sy = window.scrollY;
        if (starsRef.current) starsRef.current.style.transform = `translateY(${sy * 0.1}px)`;
        if (sunRef.current) sunRef.current.style.transform = `translateY(${sy * 0.2}px)`;
        if (cloudRef.current) cloudRef.current.style.transform = `translateY(${sy * 0.15}px)`;
        if (mtn1Ref.current) mtn1Ref.current.style.transform = `translateY(${sy * 0.35}px)`;
        if (mtn2Ref.current) mtn2Ref.current.style.transform = `translateY(${sy * 0.5}px)`;
        if (palmRef.current) palmRef.current.style.transform = `translateY(${sy * 0.65}px)`;
        if (waveRef.current) waveRef.current.style.transform = `translateY(${sy * 0.8}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden hero-sky"
      style={{ isolation: "isolate" }}
    >
      {/* Stars Layer */}
      <div
        ref={starsRef}
        className="absolute inset-0 pointer-events-none"
        style={{ willChange: "transform" }}
      >
        {starsData.map((s) => (
          <div
            key={s.id}
            className="star absolute rounded-full bg-white"
            style={
              {
                top: `${s.top}%`,
                left: `${s.left}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                "--twinkle-dur": `${s.dur}s`,
                "--twinkle-delay": `${s.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Clouds */}
      <div
        ref={cloudRef}
        className="absolute pointer-events-none"
        style={{ top: "18%", left: 0, right: 0, willChange: "transform" }}
      >
        <span className="absolute text-6xl opacity-30" style={{ left: "10%", top: 0 }}>☁️</span>
        <span className="absolute text-4xl opacity-20" style={{ left: "30%", top: "30px" }}>☁️</span>
        <span className="absolute text-5xl opacity-25" style={{ right: "15%", top: "10px" }}>☁️</span>
        <span className="absolute text-3xl opacity-20" style={{ right: "35%", top: "40px" }}>☁️</span>
      </div>

      {/* Sun */}
      <div
        ref={sunRef}
        className="absolute pointer-events-none"
        style={{ top: "8%", left: "50%", transform: "translateX(-50%)", willChange: "transform" }}
      >
        <div
          className="sun-pulse w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center text-4xl md:text-5xl"
          style={{
            background: "radial-gradient(circle, #fbbf24, #f97316)",
          }}
        >
          ☀️
        </div>
      </div>

      {/* Airplane */}
      <div
        ref={planeRef}
        className="plane-fly absolute pointer-events-none"
        style={{ top: "22%", left: 0, willChange: "transform" }}
      >
        <span className="text-3xl md:text-4xl">✈️</span>
      </div>

      {/* Mountain Layer 1 (Far — blue tones) */}
      <div
        ref={mtn1Ref}
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ willChange: "transform" }}
      >
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full" style={{ height: "50vh" }}>
          <defs>
            <linearGradient id="mtn1grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a8fc1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0d2040" stopOpacity="1" />
            </linearGradient>
          </defs>
          <polygon
            points="0,320 0,200 80,100 160,180 260,50 380,150 500,80 620,180 720,60 840,170 960,90 1080,180 1200,70 1320,160 1440,100 1440,320"
            fill="url(#mtn1grad)"
          />
        </svg>
      </div>

      {/* Mountain Layer 2 (Near — green tones) */}
      <div
        ref={mtn2Ref}
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ willChange: "transform" }}
      >
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="w-full" style={{ height: "38vh" }}>
          <defs>
            <linearGradient id="mtn2grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2d7a3a" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0a1628" stopOpacity="1" />
            </linearGradient>
          </defs>
          <polygon
            points="0,240 0,160 120,80 240,140 360,60 480,130 600,50 720,140 840,70 960,150 1080,60 1200,130 1320,80 1440,120 1440,240"
            fill="url(#mtn2grad)"
          />
        </svg>
      </div>

      {/* Palm Trees */}
      <div
        ref={palmRef}
        className="absolute bottom-16 left-0 right-0 pointer-events-none flex justify-between px-8"
        style={{ willChange: "transform" }}
      >
        <span className="palm-sway text-5xl md:text-6xl">🌴</span>
        <span className="palm-sway-r text-4xl md:text-5xl">🌴</span>
        <span className="palm-sway text-3xl md:text-4xl" style={{ position: "absolute", right: "12%" }}>🌴</span>
        <span className="palm-sway-r text-4xl md:text-5xl" style={{ position: "absolute", left: "18%" }}>🌿</span>
      </div>

      {/* Waves */}
      <div
        ref={waveRef}
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ willChange: "transform" }}
      >
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full wave-1" style={{ height: "80px" }}>
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="rgba(255,255,255,0.08)"
          />
        </svg>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full wave-2 absolute bottom-0" style={{ height: "60px" }}>
          <path
            d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z"
            fill="rgba(26,143,193,0.15)"
          />
        </svg>
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full wave-3 absolute bottom-0" style={{ height: "50px" }}>
          <path
            d="M0,25 C200,0 400,50 600,25 C800,0 1000,50 1200,25 C1300,12 1380,35 1440,25 L1440,50 L0,50 Z"
            fill="rgba(45,122,58,0.2)"
          />
        </svg>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 pb-32">
        <div
          className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.3em] mb-6 border border-[#f97316]/50"
          style={{
            background: "rgba(249,115,22,0.15)",
            color: "#f97316",
            fontFamily: "'Raleway', sans-serif",
            animation: "fadeUp 0.8s ease 0.2s both",
          }}
        >
          ✈️ Born to Explore
        </div>

        <h1
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6 max-w-5xl"
          style={{
            fontFamily: "'Playfair Display', serif",
            textShadow: "0 0 60px rgba(26,143,193,0.4), 0 4px 20px rgba(0,0,0,0.5)",
            animation: "fadeUp 0.8s ease 0.4s both",
          }}
        >
          Explore Beyond{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #f97316, #fbbf24)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            The Horizon
          </span>
        </h1>

        <p
          className="text-white/70 text-base md:text-xl max-w-xl mb-10 tracking-wide"
          style={{
            fontFamily: "'Raleway', sans-serif",
            animation: "fadeUp 0.8s ease 0.6s both",
          }}
        >
          Discover the majestic beauty of Nepal — from soaring Himalayan peaks to
          ancient temples and wild jungles. Your adventure starts here.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4"
          style={{ animation: "fadeUp 0.8s ease 0.8s both" }}
        >
          <a
            href="#packages"
            className="btn-magnetic px-8 py-4 rounded-full text-white font-bold text-sm uppercase tracking-widest shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #f97316, #fbbf24)",
              boxShadow: "0 8px 30px rgba(249,115,22,0.5)",
              fontFamily: "'Raleway', sans-serif",
            }}
          >
            View Packages
          </a>
          <a
            href="#destinations"
            className="btn-magnetic px-8 py-4 rounded-full text-white font-bold text-sm uppercase tracking-widest border-2 border-white/40 hover:border-white/70 transition-colors backdrop-blur-sm"
            style={{
              fontFamily: "'Raleway', sans-serif",
              background: "rgba(255,255,255,0.08)",
            }}
          >
            Explore Destinations
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/40 text-xs uppercase tracking-widest" style={{ fontFamily: "'Raleway', sans-serif" }}>
          Scroll
        </span>
        <div
          className="w-px h-10 bg-gradient-to-b from-[#f97316] to-transparent"
          style={{ animation: "scrollBounce 2s ease-in-out infinite" }}
        />
      </div>
    </section>
  );
}
