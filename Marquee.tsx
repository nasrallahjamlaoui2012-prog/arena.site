import { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { useToast } from "../../hooks/useToast";
import { useAuth } from "../../hooks/useAuth";

const BUDGETS = ["< 1 000 €", "1 000 — 3 000 €", "3 000 — 10 000 €", "10 000 — 30 000 €", "> 30 000 €"];
const TYPES = ["Site vitrine", "Landing page", "E-commerce", "Application web", "App mobile", "Refonte"];

const LS_KEY = "codecraft_leads";

export default function Contact() {
  const [type, setType] = useState<string>("Site vitrine");
  const [budget, setBudget] = useState<string>(BUDGETS[1]);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { push } = useToast();
  const { user } = useAuth();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(e.currentTarget);

    const lead = {
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      company: String(data.get("company") || ""),
      type,
      budget,
      message: String(data.get("message") || ""),
    };

    // Save in localStorage (mini DB)
    try {
      const all = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
      all.unshift(lead);
      localStorage.setItem(LS_KEY, JSON.stringify(all));
    } catch {
      /* ignore */
    }

    // Simulate API
    await new Promise((r) => setTimeout(r, 900));

    setLoading(false);
    setSent(true);
    push("success", "Message envoyé ! Nous vous répondons sous 24h.");
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Démarrons"
          title="Parlez-nous de"
          highlight="votre projet"
          subtitle="Réponse garantie sous 24h ouvrées. Premier rendez-vous gratuit et sans engagement."
        />

        <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Info side */}
          <div className="lg:col-span-5 space-y-5">
            <InfoCard
              icon="✉"
              label="Email"
              value="hello@codecraft.studio"
              href="mailto:hello@codecraft.studio"
              gradient="from-cyan-400 to-blue-500"
            />
            <InfoCard
              icon="☎"
              label="Téléphone"
              value="+33 1 23 45 67 89"
              href="tel:+33123456789"
              gradient="from-violet-500 to-fuchsia-500"
            />
            <InfoCard
              icon="📍"
              label="Bureau"
              value="12 rue du Code, Paris"
              href="#"
              gradient="from-fuchsia-500 to-pink-500"
            />
            <InfoCard
              icon="⏰"
              label="Horaires"
              value="Lun — Ven · 9h — 19h"
              gradient="from-emerald-500 to-cyan-500"
            />

            <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-cyan-400/10 via-violet-500/10 to-fuchsia-500/10 border border-white/10">
              <div className="text-3xl mb-2">🎁</div>
              <div className="font-bold text-white mb-1">Premier RDV offert</div>
              <p className="text-sm text-white/65">
                30 minutes de conseil gratuit pour cadrer votre projet.
              </p>
            </div>
          </div>

          {/* Form side */}
          <div className="lg:col-span-7">
            <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-7 lg:p-9 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-fuchsia-500/5 pointer-events-none" />

              {sent ? (
                <div className="relative text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message reçu !</h3>
                  <p className="text-white/70 max-w-md mx-auto">
                    Merci pour votre confiance. Notre équipe analyse votre demande
                    et vous recontactera sous 24 heures.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm text-cyan-300 hover:text-cyan-200"
                  >
                    ← Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-5">
                  {user && (
                    <div className="flex items-center gap-3 p-3 bg-cyan-400/10 border border-cyan-400/20 rounded-xl text-xs mb-2">
                      <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${user.avatarColor} flex items-center justify-center text-white text-[10px] font-bold`}>
                        {user.avatar}
                      </div>
                      <span className="text-white/80">
                        Connecté en tant que <strong className="text-white">{user.name}</strong> — formulaire pré-rempli
                      </span>
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Nom complet *" name="name" defaultValue={user?.name} />
                    <Field label="Entreprise" name="company" required={false} />
                    <Field label="Email *" name="email" type="email" defaultValue={user?.email} />
                    <Field label="Téléphone" name="phone" type="tel" required={false} />
                  </div>

                  {/* Type chips */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/55 mb-2.5">
                      Type de projet
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setType(t)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                            type === t
                              ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white"
                              : "bg-white/5 border border-white/10 text-white/65 hover:bg-white/10"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/55 mb-2.5">
                      Budget estimé
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                            budget === b
                              ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white"
                              : "bg-white/5 border border-white/10 text-white/65 hover:bg-white/10"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/55 mb-2">
                      Décrivez votre projet *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Parlez-nous de vos objectifs, votre cible, vos contraintes..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/35 focus:outline-none focus:border-cyan-400/50 transition resize-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs text-white/55">
                    <input type="checkbox" required className="mt-0.5 accent-violet-500" />
                    <span>
                      J'accepte que mes données soient utilisées pour traiter ma
                      demande (RGPD).
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-4 rounded-xl font-bold tracking-wide shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.01] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <circle cx="12" cy="12" r="10" opacity="0.25" />
                          <path d="M22 12a10 10 0 01-10 10" />
                        </svg>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer ma demande
                        <span>→</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  label,
  value,
  href,
  gradient,
}: {
  icon: string;
  label: string;
  value: string;
  href?: string;
  gradient: string;
}) {
  const Comp: any = href ? "a" : "div";
  return (
    <Comp
      href={href}
      className="group flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-white/25 transition-all"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xl shadow-lg`}>
        {icon}
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-white/45 mb-0.5">{label}</div>
        <div className="font-semibold text-white group-hover:text-cyan-300 transition">{value}</div>
      </div>
    </Comp>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = true,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-wider text-white/55 mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/35 focus:outline-none focus:border-cyan-400/50 transition"
      />
    </div>
  );
}
