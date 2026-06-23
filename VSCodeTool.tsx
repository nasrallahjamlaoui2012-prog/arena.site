import { PROCESS, STATS } from "../../data/process";
import SectionTitle from "../ui/SectionTitle";

export default function Process() {
  return (
    <section id="process" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Notre méthode"
          title="Un processus"
          highlight="éprouvé en 5 étapes"
          subtitle="Méthodologie agile, transparence totale et livraison sans surprise."
        />

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="grid lg:grid-cols-5 gap-6 lg:gap-4">
            {PROCESS.map((step, i) => (
              <div
                key={step.number}
                className="relative tilt-card group"
                style={{ animation: `fadeUp 0.6s ease-out ${i * 120}ms both` }}
              >
                {/* Number bubble */}
                <div className="relative mx-auto w-24 h-24 mb-5">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 opacity-20 group-hover:opacity-40 blur-xl transition" />
                  <div className="relative w-24 h-24 rounded-full bg-bg-800 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/50 transition">
                    <span className="font-bold text-3xl gradient-text">{step.number}</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/40">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                      <path d={step.icon} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <span className="inline-block text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                    ⏱ {step.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="bg-bg-800/60 backdrop-blur-md p-8 text-center hover:bg-bg-700/60 transition">
              <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">{s.value}</div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/55">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
