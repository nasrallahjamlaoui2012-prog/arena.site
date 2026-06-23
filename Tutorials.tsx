import { useState } from "react";
import { PLANS } from "../../data/pricing";
import SectionTitle from "../ui/SectionTitle";
import { useToast } from "../../hooks/useToast";

export default function Pricing() {
  const [billing, setBilling] = useState<"once" | "subscription">("once");
  const { push } = useToast();

  function handleSelect(planName: string) {
    push("success", `Plan "${planName}" sélectionné · Redirection vers le contact`);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 500);
  }

  return (
    <section id="tarifs" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Tarifs transparents"
          title="Des formules"
          highlight="adaptées à chaque projet"
          subtitle="Pas de surprise, pas de coûts cachés. Choisissez la formule qui vous correspond."
        />

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full">
            <button
              onClick={() => setBilling("once")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                billing === "once" ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white" : "text-white/60"
              }`}
            >
              Paiement unique
            </button>
            <button
              onClick={() => setBilling("subscription")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition flex items-center gap-2 ${
                billing === "subscription" ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white" : "text-white/60"
              }`}
            >
              Abonnement mensuel
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((p) => {
            const price =
              billing === "subscription" ? Math.round((p.price * 0.8) / 12) : p.price;
            const period = billing === "subscription" ? "mois" : p.period;

            return (
              <div
                key={p.id}
                className={`relative rounded-2xl overflow-hidden transition-all ${
                  p.featured
                    ? "border-2 border-transparent bg-gradient-to-b from-cyan-400/20 via-violet-500/10 to-fuchsia-500/20 scale-[1.02] shadow-2xl shadow-violet-500/20"
                    : "border border-white/10 bg-white/[0.03] backdrop-blur-md hover:border-white/20"
                }`}
              >
                {p.featured && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-fuchsia-500/5 pointer-events-none" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white text-xs font-bold shadow-lg shadow-violet-500/50">
                      ⭐ POPULAIRE
                    </div>
                  </>
                )}

                <div className="relative p-8">
                  <h3 className="text-2xl font-bold text-white">{p.name}</h3>
                  <p className="text-white/55 text-sm mt-1">{p.tagline}</p>

                  <div className="mt-6 mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-white">{p.currency}{price.toLocaleString()}</span>
                      <span className="text-white/50 text-sm">/{period}</span>
                    </div>
                    {billing === "subscription" && (
                      <p className="text-xs text-emerald-300 mt-1">Économisez 20% en mensualisant</p>
                    )}
                  </div>

                  <button
                    onClick={() => handleSelect(p.name)}
                    className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all ${
                      p.featured
                        ? "bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/40 hover:shadow-violet-500/60 hover:scale-[1.02]"
                        : "bg-white/5 border border-white/15 text-white hover:bg-white/10"
                    }`}
                  >
                    {p.cta}
                  </button>

                  <ul className="mt-8 space-y-3">
                    {p.features.map((f) => (
                      <li key={f.label} className={`flex items-start gap-2.5 text-sm ${f.included ? "text-white/80" : "text-white/30 line-through"}`}>
                        <span className={f.included ? "text-cyan-400" : "text-white/30"}>
                          {f.included ? "✓" : "—"}
                        </span>
                        {f.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center mt-12 text-sm text-white/50">
          Besoin d'une formule sur-mesure ?{" "}
          <a href="#contact" className="text-cyan-300 hover:underline">Contactez-nous →</a>
        </p>
      </div>
    </section>
  );
}
