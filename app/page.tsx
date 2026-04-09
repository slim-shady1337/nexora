"use client";

import { useState, useEffect } from "react";

const TYPED_WORDS = ["ERP sisteme.", "MES rješenja.", "Web aplikacije.", "Mobilne aplikacije.", "vaše poslovanje."];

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
        setCi(c => c + 1);
      } else if (!del) {
        setDel(true);
      } else if (del && ci > 0) {
        setText(word.slice(0, ci - 1));
        setCi(c => c - 1);
      } else {
        setDel(false);
        setWi(i => (i + 1) % TYPED_WORDS.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [ci, del, wi]);
  
  return text;
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-16 transition-all duration-300 ${
      scrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
    }`}>
      <a href="#" className="flex items-center gap-2.5 no-underline">
        <div className="w-8 h-8 rounded-lg border border-red-500/30 bg-red-500/10 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-sm bg-gradient-to-br from-red-500 to-red-700" />
        </div>
        <span className="font-display font-bold text-lg tracking-wider text-white">Nexora</span>
      </a>
      
      <div className="hidden md:flex items-center gap-8">
        {["Usluge", "Tehnologije", "O nama", "Kontakt"].map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="nav-link text-gray-400 hover:text-red-500 text-sm font-medium tracking-wide no-underline transition-colors"
          >
            {l}
          </a>
        ))}
      </div>
      
      <div className="flex gap-2.5">
        <button className="border border-white/10 text-gray-400 font-medium text-xs px-5 py-2.5 rounded-lg bg-transparent hover:border-red-500/40 hover:text-red-500 hover:bg-red-500/5 transition-all">
          Podrška
        </button>
        <button className="btn-primary text-white font-bold text-xs px-5 py-2.5 rounded-lg border-none cursor-pointer">
          Pokreni projekat →
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  const typed = useTyping();

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 md:px-10 pt-24 pb-20 overflow-hidden grid-bg">
      {/* Background effects */}
      <div className="absolute top-1/4 left-[20%] w-[400px] h-[400px] rounded-full bg-gradient-to-r from-red-500/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[320px] h-[320px] rounded-full bg-gradient-to-l from-red-500/10 to-transparent pointer-events-none" />
      <div className="absolute top-20 right-10 w-px h-16 bg-gradient-to-b from-red-500 to-transparent" />
      <div className="absolute top-20 right-10 w-16 h-px bg-gradient-to-l from-red-500 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-7 border border-red-500/25 bg-red-500/10 text-red-500 font-mono text-[11px] py-2 px-5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block animate-pulse" />
          Nexora — Softverska rješenja novog doba
        </div>

        <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-tight mb-6">
          <span className="gradient-text-white">Gradimo</span>
          <br />
          <span className="gradient-text-red">{typed}</span>
          <span className="text-red-500 inline-block w-[3px] h-8 md:h-12 bg-red-500 ml-1 animate-pulse" />
        </h1>

        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
          Od kompleksnih ERP/MES sistema do modernih web i mobilnih rješenja — Nexora transformiše vaše poslovne procese.
        </p>

        <div className="flex gap-3.5 justify-center flex-wrap">
          <a
            href="#kontakt"
            className="btn-primary text-white font-bold text-sm px-8 py-3.5 rounded-xl no-underline inline-block"
          >
            Pokreni projekat →
          </a>
          <a
            href="#usluge"
            className="border border-white/10 text-gray-400 bg-transparent font-medium text-sm px-8 py-3.5 rounded-xl no-underline hover:border-red-500/40 hover:text-red-500 hover:bg-red-500/5 transition-all"
          >
            Pogledaj usluge
          </a>
        </div>

        <div className="flex gap-3 justify-center mt-14 flex-wrap">
          {[
            { v: ".NET", l: "Framework" },
            { v: "ERP+", l: "Enterprise grade" },
            { v: "24/7", l: "Podrška" },
          ].map(s => (
            <div
              key={s.l}
              className="border border-white/10 bg-white/5 rounded-xl py-3.5 px-7 text-center min-w-[100px] hover:border-red-500/30 transition-all"
            >
              <div className="font-display font-bold text-xl text-red-500">{s.v}</div>
              <div className="text-[11px] text-gray-500 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}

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

function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="usluge" className="py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// USLUGE</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-3.5 leading-tight text-white">
            Šta gradimo{" "}
            <span className="gradient-text-red">za vas</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl">Tri ključne oblasti u kojima Nexora isporučuje rezultate.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-5">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`bg-white/5 border rounded-2xl p-8 flex flex-col transition-all duration-300 cursor-default ${
                hovered === i ? "border-red-500/40 -translate-y-1 shadow-lg shadow-red-500/10" : "border-white/10"
              }`}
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
                {svc.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="text-red-500">▸</span>
                    <span className="text-gray-400">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="text-red-500 text-sm font-medium no-underline flex items-center gap-1.5 hover:gap-3 transition-all">
                Saznaj više <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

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

function Technologies() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="tehnologije" className="py-24 px-6 md:px-10 border-y border-white/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div>
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// TEHNOLOGIJE</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-5 text-white">
            Precizan stack.<br />
            <span className="text-red-500">Provjereni alati.</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-4">
            Koristimo industrijski standard tehnologije kombinirane s modernim pristupom razvoju.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-9">
            Naša .NET infrastruktura za enterprise rješenja kombinirana s Next.js frontom osigurava brzinu i stabilnost.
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
        
        <div className="grid grid-cols-3 gap-2.5">
          {TECH.map((t, i) => (
            <div
              key={t.n}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`border rounded-xl p-2.5 font-mono transition-all cursor-default ${
                hovered === i ? "border-red-500 bg-red-500/10" : "border-white/10 bg-white/5"
              }`}
            >
              <div className="text-[10px] text-gray-500 mb-1">{t.c}</div>
              <div className={`text-xs font-medium ${hovered === i ? "text-red-500" : "text-gray-400"}`}>{t.n}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", t: "Analiza & Dizajn", d: "Detaljno razumijevanje vaših poslovnih potreba i UX dizajna." },
  { n: "02", t: "Agilni razvoj", d: "Iterativni razvoj s redovnim demo verzijama i prilagodbama." },
  { n: "03", t: "Testiranje & QA", d: "Sveobuhvatno testiranje performansi, sigurnosti i UX-a." },
  { n: "04", t: "Isporuka & Podrška", d: "Deployment, obuka korisnika i kontinuirana podrška." },
];

function Process() {
  return (
    <section id="o-nama" className="py-24 px-6 md:px-10 grid-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// KAKO RADIMO</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Proces koji{" "}
            <span className="gradient-text-red">isporučuje rezultate</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <div key={s.n} className="border border-white/10 bg-white/5 rounded-xl p-7 relative">
              <div className="font-mono font-bold text-5xl text-red-500/10 mb-5 leading-none">{s.n}</div>
              <h3 className="font-display font-bold text-base mb-2.5 text-white">{s.t}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", type: "erp" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "", type: "erp" });
  };

  return (
    <section id="kontakt" className="py-24 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20">
        <div>
          <span className="font-mono text-[11px] text-red-500 tracking-wider block mb-3">// KONTAKT</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-5 text-white">
            Počnimo<br />
            <span className="gradient-text-red">razgovor.</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-10">
            Imate ideju, problem koji treba rješiti, ili samo pitanje? Javite nam se — bez obaveza.
          </p>
          <div className="flex flex-col gap-6">
            {[
              { icon: "◈", label: "Email", val: "info@nexora.ba" },
              { icon: "◉", label: "Lokacija", val: "Bosna i Hercegovina" },
              { icon: "◎", label: "Radno vrijeme", val: "Pon–Pet, 08:00–16:00" },
            ].map(c => (
              <div key={c.label} className="flex items-center gap-4">
                <span className="text-2xl text-red-500">{c.icon}</span>
                <div>
                  <div className="text-[11px] font-mono text-gray-500 mb-0.5">{c.label}</div>
                  <div className="text-sm text-gray-400">{c.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white/5 rounded-2xl p-9 border border-red-500/20 shadow-[inset_0_0_30px_rgba(195,45,49,0.02)]">
          {sent ? (
            <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-center">
              <span className="text-5xl text-red-500">◈</span>
              <h3 className="font-display font-bold text-2xl text-white">Poruka primljena!</h3>
              <p className="text-gray-400">Javit ćemo se u roku od 24 sata.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { id: "name", label: "Ime i prezime", ph: "Vaše ime", type: "text" },
                  { id: "email", label: "Email", ph: "vas@email.com", type: "email" },
                ].map(f => (
                  <div key={f.id}>
                    <label className="text-[11px] font-mono text-gray-500 block mb-2">{f.label}</label>
                    <input
                      type={f.type}
                      required
                      placeholder={f.ph}
                      value={form[f.id as keyof typeof form] as string}
                      onChange={e => setForm({ ...form, [f.id]: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none bg-black/50 border border-white/10 text-white focus:border-red-500/40 transition-all"
                    />
                  </div>
                ))}
              </div>
              
              <div>
                <label className="text-[11px] font-mono text-gray-500 block mb-2">Vrsta projekta</label>
                <select
                  value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none bg-black/50 border border-white/10 text-white cursor-pointer focus:border-red-500/40 transition-all"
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
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none bg-black/50 border border-white/10 text-white resize-none focus:border-red-500/40 transition-all"
                />
              </div>
              
              <button
                type="submit"
                className="btn-primary text-white font-bold text-sm px-6 py-3.5 rounded-xl border-none cursor-pointer mt-1"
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

function Footer() {
  return (
    <footer className="py-7 px-6 md:px-10 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
      <div className="flex items-center gap-2.5">
        <div className="w-6.5 h-6.5 rounded-md border border-red-500/25 bg-red-500/10 flex items-center justify-center">
          <div className="w-2 h-2 rounded-sm bg-gradient-to-br from-red-500 to-red-700" />
        </div>
        <span className="font-display font-bold text-base tracking-wider text-gray-500">Nexora</span>
      </div>
      <p className="text-xs text-gray-500">© {new Date().getFullYear()} Nexora. Sva prava zadržana.</p>
      <div className="flex gap-6">
        {["LinkedIn", "GitHub", "Email"].map(l => (
          <a key={l} href="#" className="text-gray-500 text-xs no-underline hover:text-red-500 transition-colors">
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Nav />
      <Hero />
      <Services />
      <Technologies />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}