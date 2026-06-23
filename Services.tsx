import { useMemo, useState } from "react";
import { EXPERTISE_GUARANTEES, EXPERTISE_METRICS, EXPERTISE_PILLARS, EXPERTISE_WORKFLOW } from "../../data/expertise";
import { CATEGORIES, LANGUAGES } from "../../data/languages";
import Modal from "../ui/Modal";
import SectionTitle from "../ui/SectionTitle";

type Language = (typeof LANGUAGES)[number];
type CategoryId = Language["category"];

const TEAM_BY_CATEGORY: Record<CategoryId, { lead: string; role: string; mission: string; review: string }> = {
  frontend: {
    lead: "Lina - Lead Front-end",
    role: "Interface, UX, accessibilite, performance visuelle",
    mission: "Transformer une maquette en experience fluide, rapide et responsive.",
    review: "Revue UI, Lighthouse, accessibilite clavier, responsive mobile-first",
  },
  backend: {
    lead: "Nadir - Lead Back-end",
    role: "API, securite, logique metier, architecture serveur",
    mission: "Construire des fondations robustes, testables et pretes a evoluer.",
    review: "Revue securite, tests API, structure de donnees, gestion erreurs",
  },
  mobile: {
    lead: "Sofia - Lead Mobile",
    role: "Applications iOS, Android, cross-platform, offline mode",
    mission: "Creer des apps mobiles rapides, elegantes et publiables sur les stores.",
    review: "Revue store-ready, accessibilite mobile, performances, crash logs",
  },
  database: {
    lead: "Ilyas - Data Engineer",
    role: "Schema, requetes, index, migrations, sauvegardes",
    mission: "Modeliser les donnees pour qu'elles restent fiables et rapides.",
    review: "Revue SQL, index, contraintes, backups, plan d'execution",
  },
  devops: {
    lead: "Maya - DevOps Engineer",
    role: "Deploiement, CI/CD, cloud, monitoring, securite infra",
    mission: "Mettre les projets en ligne avec stabilite, securite et observabilite.",
    review: "Revue pipeline, logs, uptime, rollback, secrets, couts cloud",
  },
};

const LANGUAGE_USE_CASES: Record<string, string[]> = {
  html: ["Pages SEO", "Landing pages", "Accessibilite", "Emails HTML"],
  css: ["Design systems", "Animations", "Responsive", "Dark mode"],
  javascript: ["Interactions", "APIs navigateur", "Dashboards", "Automations front"],
  typescript: ["Applications fiables", "SaaS", "APIs typees", "Monorepos"],
  react: ["SPA", "Dashboards", "E-commerce", "Interfaces complexes"],
  vue: ["Sites rapides", "Nuxt", "Back-offices", "Prototypes produit"],
  nodejs: ["APIs REST", "Temps reel", "Microservices", "Webhooks"],
  python: ["Automation", "Data", "IA", "FastAPI / Django"],
  php: ["Laravel", "WordPress", "CMS", "E-commerce"],
  java: ["Enterprise", "Spring Boot", "Services bancaires", "Backends robustes"],
  csharp: [".NET", "APIs enterprise", "Windows apps", "Azure"],
  go: ["Microservices", "CLI", "Performance", "Cloud native"],
  swift: ["Apps iOS", "iPadOS", "Widgets", "Apple ecosystem"],
  kotlin: ["Apps Android", "Compose", "APIs JVM", "Multiplatform"],
  flutter: ["iOS + Android", "MVP mobile", "UI rapide", "Desktop apps"],
  reactnative: ["Mobile JS", "Apps cross-platform", "Expo", "Push notifications"],
  postgresql: ["Relationnel", "JSONB", "Full-text", "Analytics SQL"],
  mongodb: ["Documents", "Prototypes", "Catalogues", "Donnees flexibles"],
  mysql: ["CMS", "WordPress", "E-commerce", "Applications classiques"],
  docker: ["Conteneurs", "Environnements reproductibles", "CI", "Deploiement"],
  aws: ["S3", "Lambda", "EC2", "RDS", "CloudFront"],
  git: ["Versionning", "Branches", "Pull requests", "CI/CD"],
};

const CATEGORY_DELIVERABLES: Record<CategoryId, string[]> = {
  frontend: ["Composants reutilisables", "Responsive mobile-first", "Tests accessibilite", "Core Web Vitals"],
  backend: ["API documentee", "Authentification", "Tests unitaires", "Logs et monitoring"],
  mobile: ["Build iOS/Android", "Navigation mobile", "Push notifications", "Preparation store"],
  database: ["Schema propre", "Migrations", "Index optimises", "Sauvegardes"],
  devops: ["Pipeline CI/CD", "Dockerfile", "Deploiement cloud", "Monitoring uptime"],
};

const CATEGORY_STACK: Record<CategoryId, string[]> = {
  frontend: ["Vite", "Tailwind", "Testing Library", "Lighthouse"],
  backend: ["OpenAPI", "JWT", "Redis", "Sentry"],
  mobile: ["Expo", "Firebase", "App Store", "Play Console"],
  database: ["Prisma", "Migrations", "Backups", "Query planner"],
  devops: ["GitHub Actions", "Docker", "Cloudflare", "Vercel / AWS"],
};

function getLanguageData(lang: Language) {
  const team = TEAM_BY_CATEGORY[lang.category];
  const useCases = LANGUAGE_USE_CASES[lang.id] || ["Projet web", "Prototype", "Maintenance", "Optimisation"];
  const deliverables = CATEGORY_DELIVERABLES[lang.category];
  const stack = CATEGORY_STACK[lang.category];
  const seniority = lang.level >= 92 ? "Expert" : lang.level >= 85 ? "Senior" : lang.level >= 75 ? "Confirme" : "Operationnel";
  const projectCount = Math.round(lang.years * (lang.level / 10));

  return { team, useCases, deliverables, stack, seniority, projectCount };
}

export default function Languages() {
  const [cat, setCat] = useState<string>("all");
  const [selected, setSelected] = useState<Language | null>(null);

  const filtered = useMemo(
    () => (cat === "all" ? LANGUAGES : LANGUAGES.filter((l) => l.category === cat)),
    [cat]
  );

  const stats = useMemo(() => {
    const categories = new Set(LANGUAGES.map((l) => l.category)).size;
    const avg = Math.round(LANGUAGES.reduce((sum, l) => sum + l.level, 0) / LANGUAGES.length);
    const years = LANGUAGES.reduce((sum, l) => sum + l.years, 0);
    return { total: LANGUAGES.length, categories, avg, years };
  }, []);

  return (
    <section id="langages" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Notre expertise"
          title="Tous les langages,"
          highlight="une seule equipe"
          subtitle="Une equipe unique couvre la strategie, l'interface, le back-end, le mobile, la data et le deploiement pour livrer des projets complets sans friction."
        />

        {/* Expertise data */}
        <div className="mb-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-300">
                Donnees d'expertise
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Une seule equipe, mais plusieurs poles specialises
              </h3>
              <p className="text-white/65 leading-relaxed mb-6">
                Chaque projet passe par les memes standards : cadrage, design,
                developpement, validation et livraison. Les poles collaborent
                ensemble pour eviter les coupures entre design, code et mise en ligne.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                {EXPERTISE_METRICS.map((m) => (
                  <div key={m.label} className="bg-bg-800/80 p-4 text-center">
                    <div className="text-2xl font-bold gradient-text">{m.value}</div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/45 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 lg:p-8">
              <div className="mb-4 text-xs uppercase tracking-[0.3em] text-cyan-300">
                Workflow commun
              </div>
              <div className="space-y-3">
                {EXPERTISE_WORKFLOW.map((step) => (
                  <div key={step.step} className="flex gap-3">
                    <div className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                      {step.step}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{step.title}</div>
                      <div className="text-xs text-white/55 leading-relaxed">{step.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Expertise pillars */}
        <div className="mb-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXPERTISE_PILLARS.map((pillar) => (
            <div key={pillar.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06] hover:border-white/25 transition">
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition" />
              <div className="relative">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="text-3xl">{pillar.icon}</div>
                  <span className="text-[10px] uppercase tracking-wider rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 px-2 py-1">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-4">{pillar.summary}</p>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/35 mb-2">Responsable</div>
                <div className="text-sm text-white/80 mb-4">{pillar.owner}</div>
                <div className="flex flex-wrap gap-1.5">
                  {pillar.includes.slice(0, 4).map((item) => (
                    <span key={item} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/55">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="mb-12 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
          <div className="text-xs uppercase tracking-[0.3em] text-emerald-300 mb-4">
            Garanties de notre expertise
          </div>
          <div className="grid md:grid-cols-5 gap-3">
            {EXPERTISE_GUARANTEES.map((item) => (
              <div key={item} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-sm text-white/70 leading-relaxed">
                <span className="text-emerald-300">✓</span> {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          <Stat value={`${stats.total}+`} label="Technologies maitrisees" />
          <Stat value={`${stats.categories}`} label="Poles d'expertise" />
          <Stat value={`${stats.avg}%`} label="Maitrise moyenne" />
          <Stat value={`${stats.years}+`} label="Annees cumulees" />
        </div>

        <div className="mb-12 grid md:grid-cols-5 gap-3">
          {Object.entries(TEAM_BY_CATEGORY).map(([key, team]) => (
            <div key={key} className="bg-white/[0.03] border border-white/10 rounded-xl p-4 hover:bg-white/[0.06] transition">
              <div className="text-[10px] uppercase tracking-[0.25em] text-cyan-300 mb-2">{key}</div>
              <div className="font-semibold text-white text-sm mb-1">{team.lead}</div>
              <p className="text-xs text-white/55 leading-relaxed">{team.role}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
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

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((lang, i) => {
            const data = getLanguageData(lang);
            return (
              <button
                key={lang.id}
                onClick={() => setSelected(lang)}
                className="group relative text-left bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-white/25 transition-all overflow-hidden tilt-card"
                style={{ animation: `fadeUp 0.5s ease-out ${i * 40}ms both` }}
              >
                <div
                  className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: lang.color }}
                />

                <div className="relative flex items-center gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shadow-lg"
                    style={{ background: lang.bgColor, color: lang.color, border: `1px solid ${lang.color}40` }}
                  >
                    {lang.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">{lang.name}</div>
                    <div className="text-[10px] uppercase tracking-wider text-white/40">
                      {data.seniority} · {lang.years} ans
                    </div>
                  </div>
                </div>

                <p className="relative text-xs text-white/60 leading-relaxed mb-4 min-h-[2.5rem]">
                  {lang.description}
                </p>

                <div className="relative mb-4 flex flex-wrap gap-1.5">
                  {data.useCases.slice(0, 3).map((item) => (
                    <span key={item} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/55">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="relative mb-4">
                  <div className="flex justify-between text-[10px] text-white/50 mb-1.5 uppercase tracking-wider">
                    <span>Maitrise</span>
                    <span style={{ color: lang.color }}>{lang.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 group-hover:shadow-lg"
                      style={{
                        width: `${lang.level}%`,
                        background: `linear-gradient(90deg, ${lang.color}, ${lang.color}aa)`,
                        boxShadow: `0 0 12px ${lang.color}80`,
                      }}
                    />
                  </div>
                </div>

                <div className="relative flex items-center justify-between pt-3 border-t border-white/5">
                  <span className="text-[10px] uppercase tracking-wider text-white/40">Equipe dediee</span>
                  <span className="text-xs font-semibold text-cyan-300 group-hover:text-white transition">Voir fiche →</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-white/50 text-sm">
            Un autre langage ? <a href="#contact" className="text-cyan-300 hover:underline">Parlons-en →</a>
          </p>
        </div>
      </div>

      <LanguageModal language={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-bg-800/80 backdrop-blur-md p-5 text-center">
      <div className="text-3xl font-bold gradient-text mb-1">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.25em] text-white/45">{label}</div>
    </div>
  );
}

function LanguageModal({ language, onClose }: { language: Language | null; onClose: () => void }) {
  if (!language) return null;
  const data = getLanguageData(language);

  return (
    <Modal open={!!language} onClose={onClose} title={`${language.name} · fiche expertise`} maxWidth="max-w-2xl">
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg shrink-0"
            style={{ background: language.bgColor, color: language.color, border: `1px solid ${language.color}55` }}
          >
            {language.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] uppercase tracking-[0.3em] text-cyan-300 mb-1">
              {language.category} · {data.seniority}
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{language.name}</h3>
            <p className="text-white/65 leading-relaxed">{language.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Metric label="Maitrise" value={`${language.level}%`} color={language.color} />
          <Metric label="Experience" value={`${language.years} ans`} color={language.color} />
          <Metric label="Projets" value={`${data.projectCount}+`} color={language.color} />
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <div className="text-xs uppercase tracking-[0.25em] text-cyan-300 mb-3">Une seule equipe</div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Info label="Responsable" value={data.team.lead} />
            <Info label="Role" value={data.team.role} />
            <Info label="Mission" value={data.team.mission} />
            <Info label="Controle qualite" value={data.team.review} />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Cas d'utilisation</h4>
          <div className="flex flex-wrap gap-2">
            {data.useCases.map((item) => (
              <span key={item} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/75">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <ListBlock title="Livrables" items={data.deliverables} accent="✓" />
          <ListBlock title="Outils associes" items={data.stack} accent="•" />
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#contact"
            onClick={onClose}
            className="flex-1 text-center bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-violet-500/30 hover:scale-[1.01] transition"
          >
            Demander ce langage dans mon projet
          </a>
          <button onClick={onClose} className="px-5 py-3 rounded-xl border border-white/15 text-white/70 hover:bg-white/5 transition">
            Fermer
          </button>
        </div>
      </div>
    </Modal>
  );
}

function Metric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-center">
      <div className="text-2xl font-bold" style={{ color }}>{value}</div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-white/45 mt-1">{label}</div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-white/35 mb-1">{label}</div>
      <div className="text-sm text-white/80 leading-relaxed">{value}</div>
    </div>
  );
}

function ListBlock({ title, items, accent }: { title: string; items: string[]; accent: string }) {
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