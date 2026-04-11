"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// PODACI — mijenjaj samo ove nizove kad treba nešto promijeniti
// ─────────────────────────────────────────────────────────────────────────────

// Riječi koje se izmjenjuju u hero animaciji
const TYPED_WORDS = [
  "ERP sisteme.",
  "MES rješenja.",
  "Web aplikacije.",
  "Mobilne aplikacije.",
  "vaše poslovanje.",
];

// NAJDUŽA riječ — koristi se kao "sjenka" da kontejner uvijek bude iste visine
// Promijeni ovo ako dodaješ dužu riječ u TYPED_WORDS!
const LONGEST_WORD = "Mobilne aplikacije.";

// Usluge — svaki objekt = jedna kartica
const SERVICES = [
  {
    icon: "⬡",
    tag: "Enterprise",
    title: "ERP & MES Sistemi",
    desc: "Kompletna ili modularna implementacija poslovnih sistema po mjeri. Upravljanje resursima, procesima i izvještavanjem.",
    features: ["Modularni pristup", "Custom workflow", "Real-time monitoring", "Izvještaji & BI"],
  },
  {
    icon: "◈",
    tag: "Web",
    title: "Web Aplikacije",
    desc: "Moderne, brze i vizualno upečatljive web stranice i aplikacije. Od korporativnih prezentacija do kompleksnih web platformi.",
    features: ["Futuristički UI/UX", "SEO optimizacija", "Mobilna responsivnost", "Headless CMS"],
  },
  {
    icon: "◎",
    tag: "Mobile",
    title: "Mobilne Aplikacije",
    desc: "Native i cross-platform mobilna rješenja. Intuitivno korisničko iskustvo, performanse i sigurnost.",
    features: ["iOS & Android", "Cross-platform", "Push notifikacije", "Offline podrška"],
  },
];

// Tech stack badgevi
const TECH = [
  { n: ".NET Framework", c: "Backend" },
  { n: "Visual Studio", c: "IDE" },
  { n: "SQL Server", c: "Baza" },
  { n: "Next.js", c: "Web" },
  { n: "TypeScript", c: "Jezik" },
  { n: "React", c: "UI" },
  { n: "Tailwind CSS", c: "Stilovi" },
  { n: "REST API", c: "Integracija" },
  { n: "Azure / Cloud", c: "Hosting" },
  { n: "Git / GitHub", c: "Verzije" },
  { n: "Figma", c: "Dizajn" },
  { n: "Docker", c: "DevOps" },
];

// Koraci procesa
const STEPS = [
  { n: "01", t: "Analiza & Dizajn",    d: "Detaljno razumijevanje vaših poslovnih potreba i UX dizajna." },
  { n: "02", t: "Agilni razvoj",        d: "Iterativni razvoj s redovnim demo verzijama i prilagodbama." },
  { n: "03", t: "Testiranje & QA",      d: "Sveobuhvatno testiranje performansi, sigurnosti i UX-a." },
  { n: "04", t: "Isporuka & Podrška",   d: "Deployment, obuka korisnika i kontinuirana podrška." },
];

// ─────────────────────────────────────────────────────────────────────────────
// HOOK: Typing animacija
// ─────────────────────────────────────────────────────────────────────────────
function useTyping() {
  const [text, setText]   = useState("");
  const [wi,   setWi]     = useState(0);     // index trenutne riječi
  const [ci,   setCi]     = useState(0);     // index trenutnog slova
  const [del,  setDel]    = useState(false); // da li brišemo

  useEffect(() => {
    const word  = TYPED_WORDS[wi];
    // Brzine: brisanje=40ms, pauza na kraju=1800ms, tipkanje=80ms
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
// LOADER — assembling animacija + progress bar (automatski prelazi na curtain)
// ─────────────────────────────────────────────────────────────────────────────
function LoadingScreen({ onReady }: { onReady: () => void }) {
  const [progress, setProgress] = useState(0);
  const [assembled, setAssembled] = useState(false);
  const hasTriggered = useRef(false);

  // Blokiraj scroll dok je loader aktivan
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Logo se sklapa 250ms nakon mounta
  useEffect(() => {
    const t = setTimeout(() => setAssembled(true), 250);
    return () => clearTimeout(t);
  }, []);

  // Progress bar — simulira učitavanje
  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      const step =
        p < 60
          ? Math.random() * 6 + 2
          : p < 90
          ? Math.random() * 2 + 0.5
          : Math.random() * 0.8 + 0.1;
      p = Math.min(p + step, 100);
      setProgress(p);
      if (p >= 100) clearInterval(iv);
    }, 100);
    return () => clearInterval(iv);
  }, []);

  // Kada progress dođe do 100%, pozovi onReady automatski (nakon kratke pauze)
  useEffect(() => {
    if (progress >= 100 && !hasTriggered.current) {
      hasTriggered.current = true;
      const t = setTimeout(() => {
        onReady();
      }, 400); // mala pauza da se vidi 100%
      return () => clearTimeout(t);
    }
  }, [progress, onReady]);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Grid pozadina */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(220,38,38,0.05) 1px,transparent 1px)," +
            "linear-gradient(90deg,rgba(220,38,38,0.05) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Logo assembly */}
      <div className="relative w-14 h-14 mb-5">
        {[
          { top: 0, left: 0, tx: "-10px", ty: "-10px", op: 1.0, d: 0 },
          { top: 0, right: 0, tx: "10px", ty: "-10px", op: 0.6, d: 80 },
          { bottom: 0, left: 0, tx: "-10px", ty: "10px", op: 0.6, d: 160 },
          { bottom: 0, right: 0, tx: "10px", ty: "10px", op: 0.25, d: 240 },
        ].map(({ top, left, right, bottom, tx, ty, op, d }, i) => (
          <div
            key={i}
            className="absolute w-6 h-6 rounded-sm bg-red-600"
            style={{
              top,
              left,
              right,
              bottom,
              opacity: assembled ? op : 0,
              transform: assembled ? "translate(0,0)" : `translate(${tx},${ty})`,
              transition: `opacity 0.4s ease ${d}ms, transform 0.45s ease ${d}ms`,
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-2.5 h-2.5 bg-black rounded-sm" />
        </div>
      </div>

      {/* Wordmark */}
      <div className="overflow-hidden mb-10">
        <span
          className="font-display font-bold text-xl tracking-[0.3em] text-white block"
          style={{
            transform: assembled ? "translateY(0)" : "translateY(110%)",
            opacity: assembled ? 1 : 0,
            transition: "all 0.55s ease 0.35s",
          }}
        >
          NEXORA
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-52 flex flex-col gap-2.5 items-center">
        <div className="w-full h-px bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, rgb(185,28,28), rgb(239,68,68))",
              transition: "width 0.12s ease-out",
            }}
          />
        </div>
        <div className="w-full flex items-center justify-between">
          <span className="font-mono text-[10px] text-gray-600 tracking-widest uppercase">
            Učitavanje
          </span>
          <span className="font-mono text-[10px] text-gray-500">
            {Math.floor(progress)}%
          </span>
        </div>
      </div>

      {/* Opcionalno: mali hint da će uskoro biti moguć scroll (nije klikabilan) */}
      {progress >= 100 && (
        <div className="absolute bottom-10 flex flex-col items-center gap-3 animate-pulse">
          <p className="font-mono text-[11px] text-gray-500 tracking-widest">
            Pripremam stranicu...
          </p>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REVEAL CURTAIN — nestaje na bilo kakav scroll ili klik
// ─────────────────────────────────────────────────────────────────────────────
function RevealCurtain({ onGone }: { onGone: () => void }) {
  const [flying, setFlying] = useState(false);
  const isGone = useRef(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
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
    const onWheel = (e: WheelEvent) => {
      if (isGone.current) return;
      e.preventDefault();
      complete();
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isGone.current) return;
      e.preventDefault();
      complete();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (isGone.current) return;
      if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " " || e.key === "PageUp" || e.key === "PageDown") {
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
      className="fixed inset-0 z-[150] bg-black flex flex-col items-center justify-end pb-12 select-none cursor-pointer"
      onClick={complete}
      style={{
        transform: flying ? "translateY(-105%)" : "translateY(0)",
        transition: flying ? "transform 0.6s cubic-bezier(0.4,0,0.2,1)" : "none",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(220,38,38,0.05) 1px,transparent 1px)," +
            "linear-gradient(90deg,rgba(220,38,38,0.05) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="flex flex-col items-center gap-3 z-10 pointer-events-none">
        <div style={{ animation: "arrowBounce 1.5s ease-in-out infinite" }} className="flex flex-col items-center gap-1">
          <div style={{
            width: 0, height: 0,
            borderLeft: "6px solid transparent",
            borderRight: "6px solid transparent",
            borderBottom: "7px solid rgba(239,68,68,0.8)",
          }} />
          <div className="w-px h-5 bg-red-500/60" />
        </div>
        <p className="font-mono text-[11px] text-gray-500 tracking-widest">
          SCROLL / KLIKNI ZA ULAZ
        </p>
      </div>
      <style>{`
        @keyframes arrowBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled,        setScrolled]        = useState(false);
  const [mobileMenuOpen,  setMobileMenuOpen]  = useState(false);

  useEffect(() => {
    // Promijeni izgled nakon 60px scroll-a
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/*
       * NAVBAR LOGIKA:
       * scrolled=false → puna širina, vrh stranice, transparentan bg
       * scrolled=true  → floating pill sa blur-om, odmaknut od rubova
       */}
      <nav
        className={`
          fixed z-50 flex items-center justify-between h-16
          transition-all duration-400
          ${scrolled
            // FLOATING: zaobljene ivice, blur, border — "lebdi" 
            ? "top-3 left-3 right-3 md:top-4 md:left-4 md:right-4 px-5 md:px-8 rounded-2xl border border-red-500/30 bg-black/85 backdrop-blur-xl shadow-lg shadow-black/50"
            // NORMALAN: full-width pri vrhu, transparentan
            : "top-0 left-0 right-0 px-6 md:px-10 bg-transparent"
          }
        `}
      >
        <a href="#" className="flex items-center gap-2.5 no-underline">
          <div className="w-8 h-8 rounded-lg border border-red-500/30 bg-red-500/10 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-sm bg-gradient-to-br from-red-500 to-red-700" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider text-white">Nexora</span>
        </a>

        {/* Desktop linkovi */}
        <div className="hidden md:flex items-center gap-8">
          {["Usluge", "Tehnologije", "O nama", "Kontakt"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-gray-400 hover:text-red-500 text-sm font-medium tracking-wide no-underline transition-colors"
            >
              {l}
            </a>
          ))}
        </div>

        {/* Desktop CTA dugmad */}
        <div className="hidden md:flex gap-2.5">
          <button className="border border-white/10 text-gray-400 font-medium text-xs px-5 py-2.5 rounded-lg bg-transparent hover:border-red-500/40 hover:text-red-500 transition-all">
            Podrška
          </button>
          <a
            href="#kontakt"
            className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-5 py-2.5 rounded-lg no-underline transition-all flex items-center"
          >
            Pokreni projekat →
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Otvori meni"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile meni dropdown */}
      <div
        className={`
          fixed z-40 rounded-2xl border border-red-500/30 bg-black/95 backdrop-blur-xl
          transition-all duration-300 overflow-hidden md:hidden
          ${mobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}
          ${scrolled ? "top-[72px] left-3 right-3" : "top-16 left-4 right-4"}
        `}
      >
        <div className="flex flex-col p-4 gap-3">
          {["Usluge", "Tehnologije", "O nama", "Kontakt"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-gray-400 hover:text-red-500 text-sm font-medium py-2 no-underline transition-colors border-b border-white/5 last:border-0"
              onClick={() => setMobileMenuOpen(false)}
            >
              {l}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <button className="border border-white/10 text-gray-400 font-medium text-xs px-5 py-2.5 rounded-lg bg-transparent w-full">
              Podrška
            </button>
            <a
              href="#kontakt"
              className="bg-red-600 text-white font-bold text-xs px-5 py-2.5 rounded-lg no-underline text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pokreni projekat →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────────────────────
function Hero() {
  const typed = useTyping();

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 md:px-10 pt-24 pb-20 overflow-hidden grid-bg">
      {/* Glow efekti u pozadini */}
      <div className="absolute top-1/4 left-[20%] w-[400px] h-[400px] rounded-full bg-gradient-to-r from-red-500/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[320px] h-[320px] rounded-full bg-gradient-to-l from-red-500/10 to-transparent pointer-events-none" />
      {/* Kutni ukras */}
      <div className="absolute top-20 right-10 w-px h-16 bg-gradient-to-b from-red-500 to-transparent hidden md:block" />
      <div className="absolute top-20 right-10 w-16 h-px bg-gradient-to-l from-red-500 to-transparent hidden md:block" />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Animated badge */}
        <div className="inline-flex items-center gap-2 mb-7 border border-red-500/25 bg-red-500/10 text-red-500 font-mono text-[11px] py-2 px-5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block animate-pulse" />
          Nexora — Softverska rješenja novog doba
        </div>

        {/*
         * ── H1 SA TYPING ANIMACIJOM ──
         *
         * PROBLEM koji je bio: kontejner mijenja visinu dok se tekst tipka/briše → layout shift
         * RJEŠENJE: "ghost" tehnika
         *
         * Unutar <span className="relative block"> postoje dva elementa:
         * 1. GHOST span (invisible) — prikazuje NAJDUŽU moguću riječ bez vidljivosti.
         *    Jedina mu svrha je da zauzme prostor i fiksira visinu+širinu kontejnera.
         *    Korisnik ga ne vidi (visibility:hidden ne, nego invisible Tailwind klasa = opacity 0).
         *
         * 2. REAL span (absolute) — stvarni typing tekst, pozicioniran exact iznad ghosta.
         *    paddingBottom: "0.2em" → sprječava da slova j, g, p, y, q budu odrezana
         *    (descenders = dijelovi slova koji idu ispod baseline-a)
         *
         * whitespace-nowrap → tekst nikad ne prelazi u drugi red = nema layout shifta
         */}
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-8 md:mb-6">
          {/* "Gradimo" — gornji dio */}
          <span className="gradient-text-white block mb-2 md:mb-3 leading-tight">
            Gradimo
          </span>

          {/* Typing kontejner */}
          <span
            className="relative block leading-none"
            style={{ paddingBottom: "0.2em" /* prostor za descenders */ }}
          >
            {/* ─── GHOST (sjenka za sizing) ─── */}
            <span
              className="invisible whitespace-nowrap select-none pointer-events-none leading-none"
              aria-hidden="true"
            >
              {LONGEST_WORD}
            </span>

            {/* ─── PRAVI typing tekst ─── */}
            <span
              className="gradient-text-red absolute inset-0 flex items-center justify-center whitespace-nowrap leading-none"
              style={{ paddingBottom: "0.2em" }}
            >
              {typed}
              {/*
               * KURSOR — inline-block span, NE div!
               * width: 3px, height: 0.75em = proporcionalan veličini fonta
               * align-middle = vertikalno centriran uz slova
               * animation blink = trepći
               */}
              <span
                className="inline-block ml-[0.12em] bg-red-500 rounded-full align-middle flex-shrink-0"
                style={{
                  width:     "3px",
                  height:    "0.75em",
                  animation: "blink 1s step-end infinite",
                }}
              />
            </span>
          </span>
        </h1>

        {/* Podnaslov */}
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
          Od kompleksnih ERP/MES sistema do modernih web i mobilnih rješenja
          <br className="hidden sm:block" />
          — Nexora transformiše vaše poslovne procese.
        </p>

        {/* CTA dugmad */}
        <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
          <a
            href="#kontakt"
            className="bg-red-600 hover:bg-red-500 text-white font-bold text-sm px-7 sm:px-8 py-3.5 rounded-xl no-underline inline-block transition-all"
          >
            Pokreni projekat →
          </a>
          <a
            href="#usluge"
            className="border border-white/10 text-gray-400 bg-transparent font-medium text-sm px-7 sm:px-8 py-3.5 rounded-xl no-underline hover:border-red-500/40 hover:text-red-500 hover:bg-red-500/5 transition-all"
          >
            Pogledaj usluge
          </a>
        </div>

        {/* Stats kartice */}
        <div className="flex gap-3 justify-center mt-12 sm:mt-14 flex-wrap">
          {[
            { v: ".NET", l: "Framework" },
            { v: "ERP+", l: "Enterprise grade" },
            { v: "24/7", l: "Podrška" },
          ].map((s) => (
            <div
              key={s.l}
              className="border border-white/10 bg-white/5 rounded-xl py-3 sm:py-3.5 px-5 sm:px-7 text-center hover:border-red-500/30 transition-all"
            >
              <div className="font-display font-bold text-lg sm:text-xl text-red-500">{s.v}</div>
              <div className="text-[11px] text-gray-500 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Fade prema dole */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      {/* Keyframes ovdje jer su u komponenti koja se uvijek renderuje */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────────────────────
function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="usluge" className="py-20 sm:py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-14">
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// USLUGE</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mb-3.5 leading-tight text-white">
            Šta gradimo{" "}
            <span className="gradient-text-red">za vas</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl">
            Tri ključne oblasti u kojima Nexora isporučuje rezultate.
          </p>
        </div>

        {/* Grid kartica: 1 kolona na mob, 2 na sm, 3 na md+ */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`
                bg-white/5 border rounded-2xl p-6 md:p-8 flex flex-col
                transition-all duration-300 cursor-default
                ${hovered === i
                  ? "border-red-500/40 -translate-y-1 shadow-lg shadow-red-500/10"
                  : "border-white/10"}
              `}
            >
              <div className="flex justify-between items-start mb-5">
                <span className="text-4xl text-red-500">{svc.icon}</span>
                <span className="border border-red-500/40 bg-red-500/10 text-red-500 font-mono text-[10px] py-1 px-3 rounded-md">
                  {svc.tag}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-white">{svc.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">{svc.desc}</p>
              <ul className="list-none flex flex-col gap-2 mb-6">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="text-red-500 flex-shrink-0">▸</span>
                    <span className="text-gray-400">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#kontakt"
                className="text-red-500 text-sm font-medium no-underline flex items-center gap-1.5 hover:gap-3 transition-all"
              >
                Saznaj više <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TECHNOLOGIES
// ─────────────────────────────────────────────────────────────────────────────
function Technologies() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="tehnologije" className="py-20 sm:py-24 px-6 md:px-10 border-y border-white/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-20 items-center">
        {/* Lijeva strana — tekst */}
        <div>
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// TEHNOLOGIJE</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-tight mb-5 text-white">
            Precizan stack.<br />
            <span className="text-red-500">Provjereni alati.</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-4">
            Koristimo industrijski standard tehnologije kombinirane s modernim pristupom razvoju.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-9">
            Naša .NET infrastruktura za enterprise rješenja kombinirana s Next.js frontom
            osigurava brzinu i stabilnost.
          </p>
          <div className="flex items-center gap-8">
            <div>
              <div className="font-display font-bold text-3xl text-red-500">10+</div>
              <div className="text-xs text-gray-500 mt-1">Tech partnerstava</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="font-display font-bold text-3xl text-red-500">100%</div>
              <div className="text-xs text-gray-500 mt-1">Custom rješenja</div>
            </div>
          </div>
        </div>

        {/* Desna strana — tech grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {TECH.map((t, i) => (
            <div
              key={t.n}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`
                border rounded-xl p-2 sm:p-2.5 font-mono transition-all cursor-default
                ${hovered === i
                  ? "border-red-500 bg-red-500/10"
                  : "border-white/10 bg-white/5"}
              `}
            >
              <div className="text-[10px] text-gray-500 mb-1">{t.c}</div>
              <div className={`text-[11px] sm:text-xs font-medium leading-tight ${hovered === i ? "text-red-500" : "text-gray-400"}`}>
                {t.n}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PROCESS
// ─────────────────────────────────────────────────────────────────────────────
function Process() {
  return (
    <section id="o-nama" className="py-20 sm:py-24 px-6 md:px-10 grid-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// KAKO RADIMO</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white">
            Proces koji{" "}
            <span className="gradient-text-red">isporučuje rezultate</span>
          </h2>
        </div>

        {/* Grid: 1 kol mob, 2 kol sm, 4 kol md+ */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {STEPS.map((s) => (
            <div key={s.n} className="border border-white/10 bg-white/5 rounded-xl p-6 md:p-7 relative">
              <div className="font-mono font-bold text-5xl text-red-500/10 mb-5 leading-none select-none">
                {s.n}
              </div>
              <h3 className="font-display font-bold text-base mb-2.5 text-white">{s.t}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", type: "erp" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "", type: "erp" });
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm outline-none bg-black/50 border border-white/10 text-white focus:border-red-500/40 transition-all placeholder:text-gray-600";

  return (
    <section id="kontakt" className="py-20 sm:py-24 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-20">
        {/* Lijeva strana */}
        <div>
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// KONTAKT</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-tight mb-5 text-white">
            Počnimo<br />
            <span className="gradient-text-red">razgovor.</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-10">
            Imate ideju, problem koji treba rješiti, ili samo pitanje?
            Javite nam se — bez obaveza.
          </p>
          <div className="flex flex-col gap-6">
            {[
              { icon: "◈", label: "Email",          val: "info@nexora.ba" },
              { icon: "◉", label: "Lokacija",        val: "Bosna i Hercegovina" },
              { icon: "◎", label: "Radno vrijeme",   val: "Pon–Pet, 08:00–16:00" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4">
                <span className="text-2xl text-red-500 flex-shrink-0">{c.icon}</span>
                <div>
                  <div className="text-[11px] font-mono text-gray-500 mb-0.5">{c.label}</div>
                  <div className="text-sm text-gray-400">{c.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desna strana — forma */}
        <div className="bg-white/5 rounded-2xl p-6 sm:p-9 border border-red-500/20">
          {sent ? (
            <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-center">
              <span className="text-5xl text-red-500">◈</span>
              <h3 className="font-display font-bold text-2xl text-white">Poruka primljena!</h3>
              <p className="text-gray-400">Javit ćemo se u roku od 24 sata.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { id: "name",  label: "Ime i prezime", ph: "Vaše ime",     type: "text"  },
                  { id: "email", label: "Email",          ph: "vas@email.com", type: "email" },
                ].map((f) => (
                  <div key={f.id}>
                    <label className="text-[11px] font-mono text-gray-500 block mb-2">{f.label}</label>
                    <input
                      type={f.type}
                      required
                      placeholder={f.ph}
                      value={form[f.id as keyof typeof form] as string}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="text-[11px] font-mono text-gray-500 block mb-2">Vrsta projekta</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className={inputClass + " cursor-pointer"}
                >
                  <option value="erp">ERP / MES sistem</option>
                  <option value="web">Web stranica / aplikacija</option>
                  <option value="mobile">Mobilna aplikacija</option>
                  <option value="support">Podrška / Nadogradnja</option>
                  <option value="other">Ostalo</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-mono text-gray-500 block mb-2">Poruka</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Opišite vaš projekat..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={inputClass + " resize-none"}
                />
              </div>

              <button
                type="submit"
                className="bg-red-600 hover:bg-red-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl border-none cursor-pointer mt-1 transition-all w-full"
              >
                Pošalji poruku →
              </button>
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
    <footer className="py-7 px-6 md:px-10 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-md border border-red-500/25 bg-red-500/10 flex items-center justify-center">
          <div className="w-2 h-2 rounded-sm bg-gradient-to-br from-red-500 to-red-700" />
        </div>
        <span className="font-display font-bold text-base tracking-wider text-gray-500">Nexora</span>
      </div>
      <p className="text-xs text-gray-500">© {new Date().getFullYear()} Nexora. Sva prava zadržana.</p>
      <div className="flex gap-6">
        {["LinkedIn", "GitHub", "Email"].map((l) => (
          <a key={l} href="#" className="text-gray-500 text-xs no-underline hover:text-red-500 transition-colors">
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HOME — state machine
// ─────────────────────────────────────────────────────────────────────────────
/*
 * FAZE:
 * "loading"   → LoadingScreen prikazan, sadržaj SKRIVEN (visibility:hidden)
 * "revealing" → RevealCurtain na vrhu, sadržaj VIDLJIV ispod
 * "done"      → normalna stranica, ništa posebno
 *
 * ZAŠTO visibility:hidden a ne display:none?
 * Sa display:none, DOM se ne renderuje → kad se RevealCurtain ukloni, browser
 * mora renderovati sve odjednom → treptanje/flash.
 * Sa visibility:hidden, sve je renderovano (pa i fotke se počinju loadovati),
 * samo nije vidljivo. Tranzicija iz loading→revealing je instant, bez flash-a.
 */
export default function Home() {
  const [phase, setPhase] = useState<"loading" | "revealing" | "done">("loading");

  return (
    <main className="bg-black min-h-screen">
      {/* LOADER */}
      {phase === "loading" && (
        <LoadingScreen onReady={() => setPhase("revealing")} />
      )}

      {/* CURTAIN */}
      {phase === "revealing" && (
        <RevealCurtain onGone={() => setPhase("done")} />
      )}

      {/* SADRŽAJ */}
      <div style={{ visibility: phase === "loading" ? "hidden" : "visible" }}>
        <Nav />
        <Hero />
        <Services />
        <Technologies />
        <Process />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
