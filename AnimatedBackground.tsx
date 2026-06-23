import { useState } from "react";
import { SERVICES, type Service } from "../../data/services";
import SectionTitle from "../ui/SectionTitle";
import Modal from "../ui/Modal";
import { useToast } from "../../hooks/useToast";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(null);
  const active = SERVICES.find((s) => s.id === openId);

  return (
    <section id="services" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Nos services"
          title="Tout ce dont vous avez besoin pour"
          highlight="exister en ligne"
          subtitle="De la simple landing page à l'application SaaS complète, nous gérons l'intégralité de votre projet digital."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              className="tilt-card group relative bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-7 overflow-hidden hover:border-white/20 transition-all"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Glow */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-700`} />

              <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center shadow-lg mb-5`}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d={s.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h3 className="relative text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="relative text-white/60 text-sm leading-relaxed mb-4">{s.description}</p>

              {/* Quick info */}
              <div className="relative flex items-center gap-3 text-xs text-white/55 mb-4 pb-4 border-b border-white/5">
                <span className="flex items-center gap-1">
                  <span className="text-cyan-400">€</span>
                  <span>dès <strong className="text-white">{s.startingPrice.toLocaleString()}{s.currency}</strong></span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="text-violet-400">⏱</span>
                  {s.deliveryTime}
                </span>
              </div>

              <ul className="relative space-y-2 mb-6">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="text-cyan-400">✓</span> {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setOpenId(s.id)}
                className="relative w-full py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-gradient-to-r hover:from-cyan-400 hover:via-violet-500 hover:to-fuchsia-500 hover:border-transparent transition-all"
              >
                En savoir plus →
              </button>
            </div>
          ))}
        </div>
      </div>

      <ServiceModal service={active} onClose={() => setOpenId(null)} />
    </section>
  );
}

/* ============================================================
   Detailed service modal — with tabs
   ============================================================ */

type Tab = "overview" | "deliverables" | "process" | "examples" | "faq";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Vue d'ensemble", icon: "✨" },
  { id: "deliverables", label: "Livrables", icon: "📦" },
  { id: "process", label: "Processus", icon: "🛠" },
  { id: "examples", label: "Exemples", icon: "💼" },
  { id: "faq", label: "FAQ", icon: "❓" },
];

function ServiceModal({ service, onClose }: { service: Service | undefined; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>("overview");
  const { push } = useToast();

  if (!service) return null;

  function handleQuote() {
    if (!service) return;
    onClose();
    push("success", `Demande de devis pour "${service.title}" enregistrée !`);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 500);
  }

  return (
    <Modal open={!!service} onClose={onClose} maxWidth="max-w-3xl">
      {/* === HEADER === */}
      <div className="-m-6 mb-0 relative overflow-hidden">
        <div className={`relative h-44 bg-gradient-to-br ${service.gradient} p-6 flex items-end`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.2),transparent_50%)]" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition flex items-center justify-center"
            aria-label="Fermer"
          >
            ✕
          </button>
          <div className="relative flex items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shrink-0`}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d={service.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/80 mb-1">
                Service · {service.shortTitle}
              </div>
              <h3 className="text-2xl font-bold text-white leading-tight">{service.title}</h3>
            </div>
          </div>
        </div>

        {/* Key info bar */}
        <div className="grid grid-cols-3 bg-bg-700/50 border-y border-white/5 divide-x divide-white/5">
          <Meta value={`dès ${service.startingPrice.toLocaleString()}${service.currency}`} label="À partir de" highlight />
          <Meta value={service.deliveryTime} label="Délai" />
          <Meta value={`${service.deliverables.length}`} label="Livrables inclus" />
        </div>
      </div>

      <div className="pt-5">
        {/* === TABS === */}
        <div className="flex gap-1 mb-5 overflow-x-auto pb-1 -mx-1 px-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap ${
                tab === t.id
                  ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-lg"
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* === TAB CONTENT === */}
        <div className="min-h-[280px]">
          {tab === "overview" && <OverviewTab service={service} />}
          {tab === "deliverables" && <DeliverablesTab service={service} />}
          {tab === "process" && <ProcessTab service={service} />}
          {tab === "examples" && <ExamplesTab service={service} />}
          {tab === "faq" && <FaqTab service={service} />}
        </div>

        {/* === ACTIONS === */}
        <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
          <button
            onClick={handleQuote}
            className="flex-1 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.01] transition flex items-center justify-center gap-2"
          >
            <span>📩</span> Demander un devis personnalisé
          </button>
          <a
            href="mailto:hello@codecraft.studio?subject=Demande&nbsp;:&nbsp;{encodeURIComponent(service.title)}"
            className="px-5 py-3.5 rounded-xl border border-white/15 text-white/80 hover:bg-white/5 transition text-sm flex items-center gap-2"
          >
            ✉ Email
          </a>
        </div>
      </div>
    </Modal>
  );
}

/* ============================================================
   Tab components
   ============================================================ */

function OverviewTab({ service }: { service: Service }) {
  return (
    <div className="space-y-5">
      <p className="text-white/80 leading-relaxed">{service.longDescription}</p>

      {/* Ideal for */}
      <div className="flex items-start gap-3 p-4 bg-cyan-400/5 border border-cyan-400/20 rounded-xl">
        <span className="text-2xl">🎯</span>
        <div>
          <div className="text-xs uppercase tracking-wider text-cyan-300 mb-1">Idéal pour</div>
          <p className="text-sm text-white/80">{service.ideal}</p>
        </div>
      </div>

      {/* Quick features */}
      <div>
        <h4 className="text-sm uppercase tracking-wider text-cyan-300 mb-3">Points forts</h4>
        <ul className="grid sm:grid-cols-2 gap-2">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-white/80 p-2.5 bg-white/5 rounded-lg">
              <span className="text-emerald-400">✓</span> {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div>
        <h4 className="text-sm uppercase tracking-wider text-cyan-300 mb-3">Technologies utilisées</h4>
        <div className="flex flex-wrap gap-2">
          {service.technologies.map((t) => (
            <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Guarantees */}
      <div>
        <h4 className="text-sm uppercase tracking-wider text-cyan-300 mb-3">Nos garanties</h4>
        <ul className="space-y-2">
          {service.guarantees.map((g) => (
            <li key={g} className="flex items-start gap-2.5 text-sm text-white/75">
              <span className="text-yellow-400 mt-0.5">★</span> {g}
            </li>
          ))}
        </ul>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 pt-3">
        {service.stats.map((s) => (
          <div key={s.label} className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-xl font-bold gradient-text">{s.value}</div>
            <div className="text-[10px] uppercase tracking-wider text-white/50 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeliverablesTab({ service }: { service: Service }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm uppercase tracking-wider text-cyan-300">
          Ce qui est inclus dans cette offre
        </h4>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 font-semibold">
          {service.deliverables.length} livrables
        </span>
      </div>
      <ul className="space-y-2">
        {service.deliverables.map((d, i) => (
          <li
            key={d}
            className="flex items-start gap-3 p-3 bg-white/[0.03] border border-white/10 rounded-xl hover:bg-white/5 transition group"
          >
            <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-white text-xs font-bold flex items-center justify-center group-hover:scale-110 transition">
              ✓
            </span>
            <div className="flex-1">
              <div className="text-sm text-white/85">{d}</div>
            </div>
            <span className="text-[10px] text-white/30 font-mono shrink-0 pt-1">
              #{String(i + 1).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProcessTab({ service }: { service: Service }) {
  return (
    <div>
      <h4 className="text-sm uppercase tracking-wider text-cyan-300 mb-5">
        Notre méthode en {service.process.length} étapes
      </h4>
      <ol className="relative space-y-4 pl-1">
        {/* Vertical line */}
        <span className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/40 via-violet-500/40 to-fuchsia-500/40" />
        {service.process.map((step) => (
          <li key={step.number} className="relative flex gap-4 pl-2">
            <div className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-violet-500/30 z-10">
              {step.number}
            </div>
            <div className="flex-1 pb-2">
              <h5 className="font-semibold text-white mb-1">{step.title}</h5>
              <p className="text-sm text-white/65 leading-relaxed">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ExamplesTab({ service }: { service: Service }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm uppercase tracking-wider text-cyan-300">
          Sites personnels réalisés
        </h4>
        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
          ✓ Vrais clients
        </span>
      </div>

      <div className="space-y-3">
        {service.examples.map((ex) => (
          <div
            key={ex.name}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/5 transition"
          >
            {/* Decorative gradient corner */}
            <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${service.gradient} opacity-15 blur-3xl group-hover:opacity-30 transition`} />

            <div className="relative p-4 flex gap-4">
              {/* Emoji square with brand color */}
              <div
                className={`shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-2xl shadow-lg`}
              >
                {ex.emoji}
              </div>

              <div className="flex-1 min-w-0">
                {/* Header: name + type tag */}
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="min-w-0">
                    <h5 className="font-bold text-white text-base truncate">{ex.name}</h5>
                    {ex.owner && (
                      <div className="text-[11px] text-white/50 truncate">par {ex.owner}</div>
                    )}
                  </div>
                  {ex.type && (
                    <span className="shrink-0 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-semibold">
                      {ex.type}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs text-white/65 leading-relaxed mb-2">
                  {ex.description}
                </p>

                {/* Fake personal URL */}
                {ex.url && (
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/70 group-hover:text-cyan-300 group-hover:border-cyan-400/30 transition">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18" strokeLinecap="round" />
                    </svg>
                    {ex.url}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 p-4 bg-white/5 border border-white/10 rounded-xl text-center">
        <p className="text-sm text-white/65">
          🚀 Plus de <strong className="text-white">{service.stats[0].value}</strong>{" "}
          sites personnels réalisés.
        </p>
        <a
          href="#realisations"
          className="inline-block mt-2 text-cyan-300 text-sm hover:text-cyan-200 hover:underline"
        >
          Voir toutes les réalisations →
        </a>
      </div>
    </div>
  );
}

function FaqTab({ service }: { service: Service }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div>
      <h4 className="text-sm uppercase tracking-wider text-cyan-300 mb-4">
        Questions fréquentes
      </h4>
      <div className="space-y-2">
        {service.faq.map((item, i) => {
          const open = openIdx === i;
          return (
            <div
              key={item.question}
              className={`border rounded-xl overflow-hidden transition-all ${
                open ? "border-cyan-400/30 bg-cyan-400/5" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <button
                onClick={() => setOpenIdx(open ? null : i)}
                className="w-full flex items-center gap-3 text-left p-4 hover:bg-white/5 transition"
              >
                <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition ${
                  open
                    ? "bg-gradient-to-br from-cyan-400 to-violet-500 text-white"
                    : "bg-white/10 text-white/60"
                }`}>
                  {open ? "−" : "+"}
                </span>
                <span className="flex-1 font-medium text-white text-sm">{item.question}</span>
              </button>
              {open && (
                <div className="px-4 pb-4 pl-13 text-sm text-white/70 leading-relaxed">
                  <div className="ml-9">{item.answer}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Meta({ value, label, highlight }: { value: string; label: string; highlight?: boolean }) {
  return (
    <div className="p-3 text-center">
      <div className={`text-sm font-bold ${highlight ? "text-emerald-300" : "text-white"}`}>{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-white/50 mt-0.5">{label}</div>
    </div>
  );
}
