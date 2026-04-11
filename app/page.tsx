"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// CUSTOM CURSOR
// ─────────────────────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────────────────────
// CUSTOM CURSOR - Optimizovana verzija
// ─────────────────────────────────────────────────────────────────────────────
// Ultra-brza verzija (prati miš skoro savršeno)
function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const ringX = useRef(0);
  const ringY = useRef(0);

  useEffect(() => {
    document.body.style.cursor = "none";
    
    const onMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      
      // Cursor prati odmah (bez kašnjenja)
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX.current}px, ${mouseY.current}px, 0) translate(-50%, -50%)`;
      }
    };
    
    let animationId: number;
    const animateRing = () => {
      // Ring ima minimalno kašnjenje
      ringX.current += (mouseX.current - ringX.current) * 0.25;
      ringY.current += (mouseY.current - ringY.current) * 0.25;
      
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.current}px, ${ringY.current}px, 0) translate(-50%, -50%)`;
      }
      
      animationId = requestAnimationFrame(animateRing);
    };
    
    window.addEventListener("mousemove", onMouseMove);
    animateRing();
    
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationId);
      document.body.style.cursor = "";
    };
  }, []);

  // Hover efekti
  useEffect(() => {
    const handleMouseOver = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = "20px";
        cursorRef.current.style.height = "20px";
      }
      if (ringRef.current) {
        ringRef.current.style.width = "48px";
        ringRef.current.style.height = "48px";
        ringRef.current.style.borderColor = "rgba(0,255,135,0.8)";
      }
    };
    
    const handleMouseOut = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = "8px";
        cursorRef.current.style.height = "8px";
      }
      if (ringRef.current) {
        ringRef.current.style.width = "32px";
        ringRef.current.style.height = "32px";
        ringRef.current.style.borderColor = "rgba(0,255,135,0.4)";
      }
    };
    
    const interactiveElements = document.querySelectorAll("a, button, .btn-green, .btn-ghost, .hero-cta-p, .hero-cta-s, .svc-link, .form-submit");
    
    interactiveElements.forEach(el => {
      el.addEventListener("mouseenter", handleMouseOver);
      el.addEventListener("mouseleave", handleMouseOut);
    });
    
    return () => {
      interactiveElements.forEach(el => {
        el.removeEventListener("mouseenter", handleMouseOver);
        el.removeEventListener("mouseleave", handleMouseOut);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-2 h-2 rounded-full bg-[#00ff87] pointer-events-none z-[9999]"
        style={{
          top: 0,
          left: 0,
          transition: "width 0.15s ease-out, height 0.15s ease-out",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={ringRef}
        className="fixed w-8 h-8 rounded-full border border-[#00ff87]/40 pointer-events-none z-[9998]"
        style={{
          top: 0,
          left: 0,
          transition: "width 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1), height 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1), border-color 0.15s ease",
        }}
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PODACI
// ─────────────────────────────────────────────────────────────────────────────

const TYPED_WORDS = ["ERP sisteme.", "MES rješenja.", "Web aplikacije.", "Mobilne aplikacije.", "vaše poslovanje."];
const LONGEST_WORD = "Mobilne aplikacije.";

const SERVICES = [
  {
    icon: "⬡",
    tag: "ENTERPRISE",
    title: "ERP & MES Sistemi",
    desc: "Kompletna ili modularna implementacija poslovnih sistema po mjeri. Upravljanje resursima, procesima i izvještavanjem na jednoj platformi.",
    features: ["Modularni pristup", "Custom workflow engine", "Real-time monitoring", "Izvještaji & Business Intelligence"],
  },
  {
    icon: "◈",
    tag: "WEB",
    title: "Web Aplikacije",
    desc: "Moderne, brze i vizualno upečatljive web stranice i aplikacije. Od korporativnih prezentacija do kompleksnih web platformi.",
    features: ["Futuristički UI/UX dizajn", "SEO optimizacija", "Mobilna responsivnost", "Headless CMS integracija"],
  },
  {
    icon: "◎",
    tag: "MOBILE",
    title: "Mobilne Aplikacije",
    desc: "Native i cross-platform mobilna rješenja koja proširuju vaš biznis. Intuitivno iskustvo, performanse i sigurnost na prvom mjestu.",
    features: ["iOS & Android", "Cross-platform razvoj", "Push notifikacije", "Offline podrška"],
  },
];

const TECH = [
  { cat: "Backend", name: ".NET Framework" },
  { cat: "IDE", name: "Visual Studio" },
  { cat: "Baza", name: "SQL Server" },
  { cat: "Web", name: "Next.js" },
  { cat: "Jezik", name: "TypeScript" },
  { cat: "UI", name: "React" },
  { cat: "Stilovi", name: "Tailwind CSS" },
  { cat: "API", name: "REST / GraphQL" },
  { cat: "Cloud", name: "Azure / AWS" },
  { cat: "Hosting", name: "Vercel / Docker" },
  { cat: "Verzije", name: "Git / GitHub" },
  { cat: "Dizajn", name: "Figma" },
];

const STEPS = [
  { num: "01", title: "Analiza & Dizajn", desc: "Detaljno razumijevanje poslovnih potreba, definisanje arhitekture i UX dizajna prije prve linije koda." },
  { num: "02", title: "Agilni razvoj", desc: "Iterativni razvoj s redovnim demo verzijama. Uvijek imate uvid u napredak i mogućnost prilagodbe." },
  { num: "03", title: "Testiranje & QA", desc: "Sveobuhvatno testiranje performansi, sigurnosti i korisničkog iskustva. Nulta tolerancija prema bugovima." },
  { num: "04", title: "Isporuka & Podrška", desc: "Deployment, obuka korisnika i kontinuirana podrška. Vaš uspjeh je naš uspjeh — dugoročno." },
];

const MARQUEE_ITEMS = [".NET Framework", "Visual Studio", "SQL Server", "Next.js", "React", "TypeScript", "Tailwind CSS", "Azure Cloud", "REST API", "Docker", "Figma", "GitHub"];

// ─────────────────────────────────────────────────────────────────────────────
// TYPING HOOK
// ─────────────────────────────────────────────────────────────────────────────
function useTyping() {
  const [text, setText] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = TYPED_WORDS[wi];
    const delay = del ? 40 : ci === word.length ? 1800 : 80;

    const t = setTimeout(() => {
      if (!del && ci < word.length) {
        setText(word.slice(0, ci + 1));
        setCi((c) => c + 1);
      } else if (!del) {
        setDel(true);
      } else if (del && ci > 0) {
        setText(word.slice(0, ci - 1));
        setCi((c) => c - 1);
      } else {
        setDel(false);
        setWi((i) => (i + 1) % TYPED_WORDS.length);
      }
    }, delay);

    return () => clearTimeout(t);
  }, [ci, del, wi]);

  return text;
}

// ─────────────────────────────────────────────────────────────────────────────
// LOADER (zelena tema)
// ─────────────────────────────────────────────────────────────────────────────
function LoadingScreen({ onReady }: { onReady: () => void }) {
  const [progress, setProgress] = useState(0);
  const [assembled, setAssembled] = useState(false);
  const hasTriggered = useRef(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setAssembled(true), 250);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      const step = p < 60 ? Math.random() * 6 + 2 : p < 90 ? Math.random() * 2 + 0.5 : Math.random() * 0.8 + 0.1;
      p = Math.min(p + step, 100);
      setProgress(p);
      if (p >= 100) clearInterval(iv);
    }, 100);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (progress >= 100 && !hasTriggered.current) {
      hasTriggered.current = true;
      setTimeout(() => onReady(), 400);
    }
  }, [progress, onReady]);

  return (
    <div className="fixed inset-0 z-[200] bg-[#050505] flex flex-col items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(0,255,135,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,135,0.03) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative w-14 h-14 mb-5">
        {[
          { top: 0, left: 0, tx: "-10px", ty: "-10px", op: 1.0, d: 0 },
          { top: 0, right: 0, tx: "10px", ty: "-10px", op: 0.6, d: 80 },
          { bottom: 0, left: 0, tx: "-10px", ty: "10px", op: 0.6, d: 160 },
          { bottom: 0, right: 0, tx: "10px", ty: "10px", op: 0.25, d: 240 },
        ].map(({ top, left, right, bottom, tx, ty, op, d }, i) => (
          <div
            key={i}
            className="absolute w-6 h-6 rounded-sm bg-[#00ff87]"
            style={{
              top, left, right, bottom,
              opacity: assembled ? op : 0,
              transform: assembled ? "translate(0,0)" : `translate(${tx},${ty})`,
              transition: `opacity 0.4s ease ${d}ms, transform 0.45s ease ${d}ms`,
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-2.5 h-2.5 bg-[#050505] rounded-sm" />
        </div>
      </div>
      <div className="overflow-hidden mb-10">
        <span
          className="font-bold text-xl tracking-[0.3em] text-white block"
          style={{
            transform: assembled ? "translateY(0)" : "translateY(110%)",
            opacity: assembled ? 1 : 0,
            transition: "all 0.55s ease 0.35s",
          }}
        >
          NEXORA
        </span>
      </div>
      <div className="w-52 flex flex-col gap-2.5 items-center">
        <div className="w-full h-px bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-[#00ff87]"
            style={{ width: `${progress}%`, transition: "width 0.12s ease-out" }}
          />
        </div>
        <div className="w-full flex items-center justify-between">
          <span className="font-mono text-[10px] text-gray-600 tracking-widest uppercase">Učitavanje</span>
          <span className="font-mono text-[10px] text-gray-500">{Math.floor(progress)}%</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REVEAL CURTAIN
// ─────────────────────────────────────────────────────────────────────────────
function RevealCurtain({ onGone }: { onGone: () => void }) {
  const [flying, setFlying] = useState(false);
  const isGone = useRef(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const complete = useCallback(() => {
    if (isGone.current) return;
    isGone.current = true;
    document.body.style.overflow = "";
    setFlying(true);
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(onGone, 600);
  }, [onGone]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => { if (!isGone.current) { e.preventDefault(); complete(); } };
    const onTouchMove = (e: TouchEvent) => { if (!isGone.current) { e.preventDefault(); complete(); } };
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isGone.current && (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " " || e.key === "PageUp" || e.key === "PageDown")) {
        e.preventDefault();
        complete();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [complete]);

  return (
    <div
      className="fixed inset-0 z-[150] bg-[#050505] flex flex-col items-center justify-end pb-12 select-none cursor-pointer"
      onClick={complete}
      style={{
        transform: flying ? "translateY(-105%)" : "translateY(0)",
        transition: flying ? "transform 0.6s cubic-bezier(0.4,0,0.2,1)" : "none",
      }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(0,255,135,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,135,0.03) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      <div className="flex flex-col items-center gap-3 z-10 pointer-events-none">
        <div style={{ animation: "arrowBounce 1.5s ease-in-out infinite" }} className="flex flex-col items-center gap-1">
          <div style={{ width: 0, height: 0, borderLeft: "6px solid transparent", borderRight: "6px solid transparent", borderBottom: "7px solid rgba(0,255,135,0.8)" }} />
          <div className="w-px h-5 bg-[#00ff87]/60" />
        </div>
        <p className="font-mono text-[11px] text-gray-500 tracking-widest">SCROLL / KLIKNI ZA ULAZ</p>
      </div>
      <style>{`
        @keyframes arrowBounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO CANVAS PARTICLES
// ─────────────────────────────────────────────────────────────────────────────
function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;
    let pts: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let mouseX = 0, mouseY = 0;
    let animationId: number;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      init();
    };

    const init = () => {
      pts = [];
      const n = Math.min(80, Math.floor((W * H) / 12000));
      for (let i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.5,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          p.vx += (dx / d) * 0.04;
          p.vy += (dy / d) * 0.04;
        }
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > 0.8) {
          p.vx = (p.vx / spd) * 0.8;
          p.vy = (p.vy / spd) * 0.8;
        }
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(0,255,135,${(1 - d / 140) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,255,135,0.4)";
        ctx.fill();
      });
      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", handleMouseMove);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[10000] px-5 md:px-12 h-[68px] flex items-center justify-between transition-all duration-400 ${scrolled ? "top-3 left-4 right-4 h-[58px] bg-[#050505]/85 border border-white/10 rounded-2xl backdrop-blur-xl" : "bg-transparent"}`}>
        <a href="#" className="flex items-center gap-2.5 font-extrabold text-lg tracking-[0.08em]">
          <div className="w-8 h-8 rounded-lg border border-[#00ff87]/20 bg-[#00ff87]/10 flex items-center justify-center relative">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#00ff87]" />
          </div>
          Nexora
        </a>
        <div className="hidden md:flex items-center gap-9">
          {["Usluge", "Tehnologije", "Proces", "Kontakt"].map((l) => (
            <a key={l} href={`#${l.toLowerCase() === "proces" ? "process" : l.toLowerCase()}`} className="text-white/50 text-[13px] font-medium tracking-wide hover:text-white transition-colors relative after:content-[''] after:absolute after:bottom-[-3px] after:left-0 after:w-0 after:h-px after:bg-[#00ff87] after:transition-all after:duration-300 hover:after:w-full">
              {l}
            </a>
          ))}
        </div>
        <div className="hidden md:flex gap-2.5">
          <button className="px-5 py-2 rounded-lg text-[13px] font-semibold border border-white/10 text-white/50 bg-transparent hover:border-[#00ff87]/30 hover:text-[#00ff87] transition-all">Podrška</button>
          <a href="#kontakt" className="px-[22px] py-2.5 rounded-lg text-[13px] font-bold bg-[#00ff87] text-[#050505] hover:bg-white transition-all">Pokreni projekat →</a>
        </div>
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </nav>
      <div className={`fixed inset-0 z-[9999] bg-[#050505]/97 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-transform duration-400 md:hidden ${mobileOpen ? "translate-y-0" : "-translate-y-full"}`}>
        {["Usluge", "Tehnologije", "Proces", "Kontakt"].map((l) => (
          <a key={l} href={`#${l.toLowerCase() === "proces" ? "process" : l.toLowerCase()}`} className="text-white/60 text-5xl font-extrabold tracking-tight hover:text-[#00ff87] transition-colors" onClick={() => setMobileOpen(false)}>
            {l}
          </a>
        ))}
        <a href="#kontakt" className="mt-4 px-9 py-4 rounded-xl text-base font-bold bg-[#00ff87] text-[#050505]" onClick={() => setMobileOpen(false)}>Pokreni projekat →</a>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────────────────────────────────────────
function Hero() {
  const typed = useTyping();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-5 pt-24 pb-16">
      <HeroCanvas />
      <div className="relative z-10 text-center max-w-[1000px] w-full">
        <div className="inline-flex items-center gap-2 border border-[#00ff87]/20 bg-[#00ff87]/10 text-[#00ff87] font-mono text-[11px] px-5 py-2 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff87] animate-pulse" />
          Nexora — Softverska rješenja novog doba
        </div>
        <h1 className="text-[clamp(52px,10vw,130px)] font-extrabold leading-[0.92] tracking-[-0.03em] mb-3">
          <span className="block bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">Gradimo</span>
          <span className="relative block text-[#00ff87] min-h-[1.2em]" style={{ textShadow: "0 0 80px rgba(0,255,135,0.3)" }}>
            <span className="invisible whitespace-nowrap">{LONGEST_WORD}</span>
            <span className="absolute inset-0 flex items-center justify-center whitespace-nowrap">
              {typed}
              <span className="inline-block w-[3px] h-[0.75em] bg-[#00ff87] rounded-full ml-1 align-middle animate-blink" />
            </span>
          </span>
        </h1>
        <p className="text-white/45 text-[clamp(14px,1.6vw,17px)] max-w-[520px] mx-auto my-6 leading-relaxed">
          Od kompleksnih ERP/MES sistema do modernih web i mobilnih rješenja — precizno inženjerstvo koje transformiše poslovanje.
        </p>
        <div className="flex gap-3.5 justify-center flex-wrap">
          <a href="#kontakt" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-[15px] font-bold bg-[#00ff87] text-[#050505] hover:bg-white hover:translate-y-[-2px] transition-all">Pokreni projekat →</a>
          <a href="#usluge" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-[15px] font-semibold border border-white/10 text-white/60 hover:border-[#00ff87]/30 hover:text-[#00ff87] hover:translate-y-[-2px] transition-all">Istraži usluge</a>
        </div>
        <div className="flex gap-4 justify-center mt-14 flex-wrap">
          {[{ v: ".NET", l: "Framework" }, { v: "ERP+", l: "Enterprise" }, { v: "24/7", l: "Podrška" }, { v: "100%", l: "Custom" }].map((s) => (
            <div key={s.l} className="text-center px-6 py-4 border border-white/10 rounded-xl bg-white/5 min-w-[100px] hover:border-[#00ff87]/30 transition-all">
              <div className="text-[22px] font-extrabold text-[#00ff87] font-mono">{s.v}</div>
              <div className="text-[11px] text-white/35 mt-1 tracking-wide">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#00ff87] animate-scrollLine" />
        <div className="font-mono text-[9px] text-white/25 tracking-[0.15em]">SCROLL</div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MARQUEE
// ─────────────────────────────────────────────────────────────────────────────
function Marquee() {
  return (
    <div className="py-5 border-y border-white/10 bg-[#0a0a0a] overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
      <div className="flex whitespace-nowrap animate-marquee">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 px-10 text-xs font-semibold text-white/25 tracking-[0.1em] uppercase border-r border-white/10 last:border-r-0">
            <span className="w-1 h-1 rounded-full bg-[#00ff87]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES SECTION
// ─────────────────────────────────────────────────────────────────────────────
function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="usluge" className="py-20 md:py-32 px-5 md:px-20">
      <div className="max-w-[1200px] mx-auto">
        <span className="font-mono text-[11px] text-[#00ff87] tracking-[0.15em] block mb-3">// USLUGE</span>
        <h2 className="text-[clamp(36px,5vw,64px)] font-extrabold leading-[1] tracking-[-0.02em] mb-4">Šta <span className="text-[#00ff87]">gradimo</span><br />za vas</h2>
        <p className="text-white/45 text-[clamp(14px,1.5vw,16px)] max-w-lg">Tri ključne oblasti u kojima Nexora isporučuje rezultate koji nadmašuju očekivanja.</p>
        <div className="grid md:grid-cols-3 gap-4 mt-14">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="border border-white/10 bg-[#0a0a0a] rounded-2xl p-6 md:p-9 transition-all duration-400 relative overflow-hidden"
              style={{
                transform: hovered === i ? "translateY(-6px)" : "none",
                borderColor: hovered === i ? "rgba(0,255,135,0.3)" : "",
                boxShadow: hovered === i ? "0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,255,135,0.1)" : "",
              }}
            >
              <div className="flex justify-between items-start mb-5">
                <span className="text-3xl">{svc.icon}</span>
                <span className="font-mono text-[10px] border border-[#00ff87]/20 bg-[#00ff87]/10 text-[#00ff87] px-3 py-1 rounded-md tracking-wide">{svc.tag}</span>
              </div>
              <h3 className="text-xl font-bold mb-2.5">{svc.title}</h3>
              <p className="text-white/45 text-[13px] leading-relaxed mb-5 flex-1">{svc.desc}</p>
              <ul className="list-none mb-6 space-y-1.5">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[13px] text-white/45"><span className="w-1 h-1 rounded-full bg-[#00ff87]" />{f}</li>
                ))}
              </ul>
              <a href="#kontakt" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#00ff87] hover:gap-3 transition-all">Saznaj više →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STATS SECTION
// ─────────────────────────────────────────────────────────────────────────────
function Stats() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const hasAnimated = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const targets = [50, 99, 5, 24];
          const suffixes = ["+", "%", "+", "/7"];
          const duration = 1800;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const p = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - p, 4);
            setCounts(targets.map((t) => Math.round(t * ease)));
            if (p < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { val: counts[0], suffix: "+", label: "ZAVRŠENIH PROJEKATA" },
    { val: counts[1], suffix: "%", label: "ZADOVOLJNIH KLIJENATA" },
    { val: counts[2], suffix: "+", label: "GODINA ISKUSTVA" },
    { val: counts[3], suffix: "/7", label: "TEHNIČKA PODRŠKA" },
  ];

  return (
    <div ref={ref} className="py-16 md:py-24 px-5 md:px-20 bg-[#0a0a0a] border-y border-white/10 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,255,135,0.04),transparent_70%)] pointer-events-none" />
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-px">
        {stats.map((s, i) => (
          <div key={s.label} className="text-center py-10 px-6 border-r border-white/10 last:border-r-0 even:border-r-0 md:even:border-r border-white/10">
            <div className="text-[clamp(40px,5vw,64px)] font-extrabold text-[#00ff87] font-mono leading-none">
              {s.val}{s.suffix}
            </div>
            <div className="text-[13px] text-white/40 mt-2.5 tracking-wide">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TECH SECTION
// ─────────────────────────────────────────────────────────────────────────────
function Technologies() {
  return (
    <section id="tehnologije" className="py-20 md:py-32 px-5 md:px-20">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-10 md:gap-24 items-center">
        <div>
          <span className="font-mono text-[11px] text-[#00ff87] tracking-[0.15em] block mb-3">// TEHNOLOGIJE</span>
          <h2 className="text-[clamp(36px,5vw,64px)] font-extrabold leading-[1] tracking-[-0.02em] mb-4">Precizan stack.<br /><span className="text-[#00ff87]">Provjereni alati.</span></h2>
          <p className="text-white/45 text-[clamp(14px,1.5vw,16px)] max-w-lg mb-9">Svaki alat u našem stacku izabran je s razlogom — sigurnost, skalabilnost i brzina isporuke. .NET infrastruktura + modern web stack.</p>
          <div className="flex gap-8">
            <div><div className="text-[clamp(28px,4vw,40px)] font-extrabold text-[#00ff87] font-mono">10+</div><div className="text-xs text-white/35 mt-1 tracking-wide">TECH PARTNERSTAVA</div></div>
            <div className="w-px bg-white/10" />
            <div><div className="text-[clamp(28px,4vw,40px)] font-extrabold text-[#00ff87] font-mono">100%</div><div className="text-xs text-white/35 mt-1 tracking-wide">CUSTOM RJEŠENJA</div></div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {TECH.map((t, i) => (
            <div key={t.name} className="border border-white/10 bg-white/5 rounded-xl p-3 transition-all hover:border-[#00ff87] hover:bg-[#00ff87]/10 hover:-translate-y-0.5">
              <div className="font-mono text-[9px] text-white/25 tracking-[0.1em] uppercase mb-1">{t.cat}</div>
              <div className="text-[13px] font-semibold text-white/65 group-hover:text-[#00ff87]">{t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PROCESS SECTION
// ─────────────────────────────────────────────────────────────────────────────
function Process() {
  return (
    <section id="process" className="py-20 md:py-32 px-5 md:px-20 pt-0">
      <div className="max-w-[1200px] mx-auto">
        <span className="font-mono text-[11px] text-[#00ff87] tracking-[0.15em] block mb-3">// KAKO RADIMO</span>
        <h2 className="text-[clamp(36px,5vw,64px)] font-extrabold leading-[1] tracking-[-0.02em] mb-4">Proces koji <span className="text-[#00ff87]">isporučuje</span><br />rezultate</h2>
        <div className="grid md:grid-cols-4 gap-0 mt-14 border border-white/10 rounded-2xl overflow-hidden">
          {STEPS.map((s, i) => (
            <div key={s.num} className="p-6 md:p-10 border-r border-white/10 last:border-r-0 hover:bg-white/5 transition-all">
              <div className="font-mono text-5xl font-bold text-[#00ff87]/10 leading-none mb-5">{s.num}</div>
              <div className="w-6 h-0.5 bg-[#00ff87] mb-4 transition-all duration-300 group-hover:w-9" />
              <h3 className="text-[clamp(15px,1.5vw,17px)] font-bold mb-2.5">{s.title}</h3>
              <p className="text-[13px] text-white/40 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT SECTION
// ─────────────────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", type: "erp", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", type: "erp", message: "" });
    }, 4000);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm outline-none bg-white/5 border border-white/10 text-white focus:border-[#00ff87]/40 transition-all placeholder:text-white/20 font-sans";

  return (
    <section id="kontakt" className="py-20 md:py-32 px-5 md:px-20 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-10 md:gap-24">
        <div>
          <span className="font-mono text-[11px] text-[#00ff87] tracking-[0.15em] block mb-3">// KONTAKT</span>
          <h2 className="text-[clamp(36px,5vw,64px)] font-extrabold leading-[1] tracking-[-0.02em] mb-4">Počnimo <span className="text-[#00ff87]">razgovor.</span></h2>
          <p className="text-white/45 text-[15px] leading-relaxed max-w-md mb-8">Imate ideju, problem koji treba rješiti, ili samo pitanje? Javite nam se — bez obaveza, bez žurbe.</p>
          <div className="space-y-6">
            {[
              { icon: "✉", label: "Email", val: "info@nexora.ba" },
              { icon: "◉", label: "Lokacija", val: "Bosna i Hercegovina" },
              { icon: "◎", label: "Radno vrijeme", val: "Pon–Pet, 08:00–16:00" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg border border-[#00ff87]/20 bg-[#00ff87]/10 flex items-center justify-center text-lg">{c.icon}</div>
                <div>
                  <div className="font-mono text-[10px] text-white/30 tracking-[0.1em] uppercase mb-1">{c.label}</div>
                  <div className="text-sm text-white/65">{c.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10">
          {sent ? (
            <div className="flex flex-col items-center justify-center min-h-[320px] gap-4 text-center">
              <div className="text-5xl text-[#00ff87] animate-pop">◈</div>
              <h3 className="text-2xl font-bold">Poruka primljena!</h3>
              <p className="text-white/45 text-sm">Javit ćemo se u roku od 24 sata.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="font-mono text-[10px] text-white/30 tracking-[0.1em] uppercase block mb-2">Ime i prezime</label><input type="text" required placeholder="Vaše ime" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} /></div>
                <div><label className="font-mono text-[10px] text-white/30 tracking-[0.1em] uppercase block mb-2">Email</label><input type="email" required placeholder="vas@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} /></div>
              </div>
              <div><label className="font-mono text-[10px] text-white/30 tracking-[0.1em] uppercase block mb-2">Vrsta projekta</label><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={`${inputClass} appearance-none cursor-pointer`}>
                <option value="erp">ERP / MES sistem</option><option value="web">Web stranica / aplikacija</option><option value="mobile">Mobilna aplikacija</option><option value="support">Podrška / Nadogradnja</option><option value="other">Ostalo</option>
              </select></div>
              <div><label className="font-mono text-[10px] text-white/30 tracking-[0.1em] uppercase block mb-2">Poruka</label><textarea rows={4} required placeholder="Opišite vaš projekat..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} /></div>
              <button type="submit" className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#00ff87] text-[#050505] hover:bg-white transition-all mt-2">Pošalji poruku →</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-7 px-5 md:px-20 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-md border border-[#00ff87]/20 bg-[#00ff87]/10 flex items-center justify-center"><div className="w-2 h-2 rounded-sm bg-[#00ff87]" /></div>
        <span className="font-bold text-base tracking-[0.08em] text-white/40">Nexora</span>
      </div>
      <p className="text-xs text-white/25">© 2025 Nexora. Sva prava zadržana.</p>
      <div className="flex gap-7"><a href="#" className="text-xs text-white/30 hover:text-[#00ff87] transition-colors">LinkedIn</a><a href="#" className="text-xs text-white/30 hover:text-[#00ff87] transition-colors">GitHub</a><a href="#" className="text-xs text-white/30 hover:text-[#00ff87] transition-colors">Email</a></div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HOME PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function Home() {
  const [phase, setPhase] = useState<"loading" | "revealing" | "done">("loading");

  useEffect(() => {
    // Dodaj globalne CSS animacije
    const style = document.createElement("style");
    style.textContent = `
      @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
      @keyframes scrollLine { 0%,100% { opacity: 0; transform: scaleY(0); transform-origin: top; } 50% { opacity: 1; transform: scaleY(1); } }
      @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      @keyframes pop { 0% { transform: scale(0); } 100% { transform: scale(1); } }
      .animate-blink { animation: blink 1s step-end infinite; }
      .animate-scrollLine { animation: scrollLine 2s ease-in-out infinite; }
      .animate-marquee { animation: marquee 28s linear infinite; }
      .animate-pop { animation: pop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
      html { scroll-behavior: smooth; }
    `;
    document.head.appendChild(style);
    return () => { style.remove(); };
  }, []);

  return (
    <main className="bg-[#050505] text-white font-['Syne',sans-serif] min-h-screen">
      <CustomCursor />  {/* DODAJ OVDJE */}
      {phase === "loading" && <LoadingScreen onReady={() => setPhase("revealing")} />}
      {phase === "revealing" && <RevealCurtain onGone={() => setPhase("done")} />}
      <div style={{ visibility: phase === "loading" ? "hidden" : "visible" }}>
        <Nav />
        <Hero />
        <Marquee />
        <Services />
        <Stats />
        <Technologies />
        <Process />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}