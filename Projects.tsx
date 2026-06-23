import { useEffect, useState } from "react";
import Button from "../ui/Button";

const ROTATING = [
  "élégants",
  "performants",
  "modernes",
  "responsives",
  "sur-mesure",
  "ultra-rapides",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const word = ROTATING[idx];
    let t: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (text.length < word.length) {
        t = setTimeout(() => setText(word.slice(0, text.length + 1)), 90);
      } else {
        t = setTimeout(() => setPhase("pausing"), 1400);
      }
    } else if (phase === "pausing") {
      t = setTimeout(() => setPhase("deleting"), 200);
    } else {
      if (text.length > 0) {
        t = setTimeout(() => setText(text.slice(0, -1)), 45);
      } else {
        setIdx((i) => (i + 1) % ROTATING.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, idx]);

  function copyEmail() {
    navigator.clipboard?.writeText("hello@codecraft.studio");
  }

  return (
    <section id="accueil" className="relative min-h-screen flex items-center pt-28 pb-20 z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left */}
          <div className="lg:col-span-7">
            <div className="fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-xs text-white/80 mb-7">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Disponibles pour de nouveaux projets · 2026
            </div>

            <h1 className="fade-up d-100 text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold tracking-tight leading-[1.02] text-white">
              Des sites web<br />
              <span className="gradient-text cursor-blink">{text || "\u00A0"}</span>
              <br />
              <span className="text-white/90">qui font</span>{" "}
              <span className="relative inline-block">
                la différence.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8 Q 50 2, 100 6 T 198 4"
                    stroke="url(#g1)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="50%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="fade-up d-200 mt-8 text-lg sm:text-xl text-white/65 max-w-2xl leading-relaxed">
              Nous concevons et développons des sites vitrines, e-commerce et
              applications web sur-mesure avec <span className="text-cyan-300 font-mono">HTML</span>,{" "}
              <span className="text-violet-300 font-mono">CSS</span>,{" "}
              <span className="text-fuchsia-300 font-mono">JavaScript</span> et
              tous les langages modernes.
            </p>

            <div className="fade-up d-300 mt-10 flex flex-wrap gap-4">
              <Button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                icon={<ArrowIcon />}
              >
                Démarrer un projet
              </Button>
              <Button
                variant="ghost"
                onClick={() => document.getElementById("realisations")?.scrollIntoView({ behavior: "smooth" })}
                icon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                }
              >
                Voir nos réalisations
              </Button>
            </div>

            {/* Mini stats */}
            <div className="fade-up d-400 mt-14 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["180+", "Projets"],
                ["98%", "Satisfaction"],
                ["12+", "Ans"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="text-3xl font-bold gradient-text">{v}</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Code mockup */}
          <div className="lg:col-span-5 fade-up d-500">
            <div className="relative">
              {/* Floating code window */}
              <div className="float relative bg-bg-800/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-bg-700/50">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="ml-3 text-xs text-white/40 font-mono">~/codecraft/index.html</div>
                  <button
                    onClick={copyEmail}
                    className="ml-auto text-xs text-white/40 hover:text-cyan-300"
                    title="Copier l'email"
                  >
                    ⧉ copier
                  </button>
                </div>
                <pre className="p-5 text-xs sm:text-sm font-mono text-white/90 overflow-x-auto leading-relaxed">
{`<!DOCTYPE html>
<html lang="fr">
  <head>
    <title>`}<span className="text-cyan-300">Mon nouveau site</span>{`</title>
  </head>
  <body>
    <`}<span className="text-violet-300">main</span>{` class="`}<span className="text-amber-300">hero</span>{`">
      <`}<span className="text-violet-300">h1</span>{`>Bienvenue 👋</`}<span className="text-violet-300">h1</span>{`>
      <`}<span className="text-violet-300">button</span>{` onclick="`}<span className="text-emerald-300">contact()</span>{`">
        Démarrons ensemble
      </`}<span className="text-violet-300">button</span>{`>
    </`}<span className="text-violet-300">main</span>{`>
    <`}<span className="text-violet-300">script</span>{` src="`}<span className="text-amber-300">app.js</span>{`"></`}<span className="text-violet-300">script</span>{`>
  </body>
</html>`}
                </pre>
              </div>

              {/* Floating tags */}
              <div className="absolute -top-5 -right-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-semibold shadow-lg shadow-cyan-500/40 float" style={{ animationDelay: "1s" }}>
                ⚡ Lighthouse 99
              </div>
              <div className="absolute -bottom-5 -left-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-xs font-semibold shadow-lg shadow-violet-500/40 float" style={{ animationDelay: "2s" }}>
                🚀 Déployé en 7 jours
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] uppercase tracking-[0.3em]">Découvrir</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
