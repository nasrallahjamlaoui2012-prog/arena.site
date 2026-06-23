import { useMemo, useState } from "react";
import { DEVELOPMENT_CATEGORIES, DEVELOPMENT_FEATURES, type DevelopmentFeature } from "../../data/developmentFeatures";
import Modal from "../ui/Modal";
import SectionTitle from "../ui/SectionTitle";

type Cat = DevelopmentFeature["category"] | "all";

export default function DevelopmentFeatures() {
  const [cat, setCat] = useState<Cat>("all");
  const [selected, setSelected] = useState<DevelopmentFeature | null>(null);

  const filtered = useMemo(
    () => (cat === "all" ? DEVELOPMENT_FEATURES : DEVELOPMENT_FEATURES.filter((f) => f.category === cat)),
    [cat]
  );

  return (
    <section id="developpement" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Standards de developpement"
          title="Des caracteristiques techniques"
          highlight="vraiment professionnelles"
          subtitle="Chaque projet est livre avec des standards clairs : performance, securite, qualite, architecture, livraison et maintenance."
        />

        {/* Summary strip */}
        <div className="mb-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          <Summary value="12" label="caracteristiques" />
          <Summary value="5" label="domaines cles" />
          <Summary value="95+" label="objectif Lighthouse" />
          <Summary value="99.9%" label="objectif uptime" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {DEVELOPMENT_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id as Cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                cat === c.id
                  ? "bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30"
                  : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10"
              }`}
            >
              <span>{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((feature, i) => (
            <button
              key={feature.id}
              onClick={() => setSelected(feature)}
              className="group relative text-left overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-white/25 hover:bg-white/[0.06] transition-all tilt-card"
              style={{ animation: `fadeUp 0.5s ease-out ${i * 50}ms both` }}
            >
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-cyan-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition" />
              <div className="relative">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="text-4xl">{feature.icon}</div>
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border ${
                    feature.level === "Premium"
                      ? "bg-fuchsia-400/15 text-fuchsia-200 border-fuchsia-400/30"
                      : feature.level === "Avance"
                      ? "bg-cyan-400/15 text-cyan-200 border-cyan-400/30"
                      : "bg-emerald-400/15 text-emerald-200 border-emerald-400/30"
                  }`}>
                    {feature.level}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-5">{feature.short}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {feature.metrics.slice(0, 3).map((metric) => (
                    <span key={metric} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/55">
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-white/35">{feature.category}</span>
                  <span className="text-xs font-semibold text-cyan-300 group-hover:text-white transition">Voir details →</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <FeatureModal feature={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function Summary({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-bg-800/80 backdrop-blur-md p-5 text-center">
      <div className="text-3xl font-bold gradient-text mb-1">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.25em] text-white/45">{label}</div>
    </div>
  );
}

function FeatureModal({ feature, onClose }: { feature: DevelopmentFeature | null; onClose: () => void }) {
  if (!feature) return null;

  return (
    <Modal open={!!feature} onClose={onClose} title={`${feature.icon} ${feature.title}`} maxWidth="max-w-2xl">
      <div className="space-y-6">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-cyan-300 mb-2">
            {feature.category} · {feature.level}
          </div>
          <p className="text-white/70 leading-relaxed">{feature.description}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Block title="Objectifs mesurables" items={feature.metrics} accent="•" />
          <Block title="Livrables inclus" items={feature.deliverables} accent="✓" />
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <h4 className="font-semibold text-white mb-3">Comment nous l'appliquons</h4>
          <ol className="space-y-3 text-sm text-white/65">
            <li className="flex gap-3"><span className="text-cyan-300 font-bold">01</span>Audit ou cadrage technique avant implementation.</li>
            <li className="flex gap-3"><span className="text-cyan-300 font-bold">02</span>Implementation dans le code avec conventions propres.</li>
            <li className="flex gap-3"><span className="text-cyan-300 font-bold">03</span>Validation par checklist, tests et revue humaine.</li>
            <li className="flex gap-3"><span className="text-cyan-300 font-bold">04</span>Documentation et transfert au client ou a l'equipe.</li>
          </ol>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="#contact"
            onClick={onClose}
            className="flex-1 text-center bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-violet-500/30 hover:scale-[1.01] transition"
          >
            Inclure dans mon projet
          </a>
          <button onClick={onClose} className="px-5 py-3 rounded-xl border border-white/15 text-white/70 hover:bg-white/5 transition">
            Fermer
          </button>
        </div>
      </div>
    </Modal>
  );
}

function Block({ title, items, accent }: { title: string; items: string[]; accent: string }) {
  return (
    <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
      <h4 className="text-sm font-semibold text-white mb-3">{title}</h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-white/65">
            <span className="text-cyan-300 mt-0.5">{accent}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}