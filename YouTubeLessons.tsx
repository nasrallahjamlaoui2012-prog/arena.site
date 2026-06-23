import { useState } from "react";
import { PROJECTS } from "../../data/projects";
import SectionTitle from "../ui/SectionTitle";
import Modal from "../ui/Modal";

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const active = PROJECTS.find((p) => p.id === openId);

  return (
    <section id="realisations" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Réalisations"
          title="Quelques projets"
          highlight="dont on est fiers"
          subtitle="Chaque ligne de code raconte une histoire. Voici quelques-unes des nôtres."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setOpenId(p.id)}
              className="group relative text-left rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-all"
              style={{ animation: `fadeUp 0.5s ease-out ${i * 80}ms both` }}
            >
              {/* Visual */}
              <div className={`relative aspect-[4/3] bg-gradient-to-br ${p.gradient} overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
                {/* Browser mockup */}
                <div className="absolute inset-6 bg-bg-900/80 backdrop-blur-sm rounded-lg border border-white/10 group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                  <div className="flex items-center gap-1 px-3 py-2 border-b border-white/10">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                  </div>
                  <div className="flex items-center justify-center h-[calc(100%-1.75rem)] text-6xl">
                    {p.emoji}
                  </div>
                </div>
                <div className="absolute top-4 left-4 text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white/90 border border-white/10">
                  {p.category}
                </div>
              </div>

              {/* Info */}
              <div className="p-5 bg-bg-800/60 backdrop-blur-md">
                <h3 className="font-bold text-white text-lg mb-1 group-hover:text-cyan-300 transition">
                  {p.title}
                </h3>
                <p className="text-sm text-white/55 line-clamp-1">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Modal open={!!active} onClose={() => setOpenId(null)} title={active?.title} maxWidth="max-w-2xl">
        {active && (
          <div>
            <div className={`aspect-[16/9] bg-gradient-to-br ${active.gradient} rounded-xl flex items-center justify-center text-8xl mb-5`}>
              {active.emoji}
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs uppercase tracking-wider px-2 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
                {active.category}
              </span>
            </div>
            <p className="text-white/75 leading-relaxed mb-5">{active.description}</p>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
              <div className="text-xs uppercase tracking-wider text-cyan-300 mb-3">Stack technique</div>
              <div className="flex flex-wrap gap-2">
                {active.tech.map((t) => (
                  <span key={t} className="text-sm font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href="#contact"
                onClick={() => setOpenId(null)}
                className="flex-1 text-center bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition"
              >
                Un projet similaire ?
              </a>
              <button
                onClick={() => setOpenId(null)}
                className="px-5 py-3 rounded-xl border border-white/15 text-white/80 hover:bg-white/5 transition"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
