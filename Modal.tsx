import { TUTORIALS, type TutorialLanguage } from "../../data/tutorials";
import SectionTitle from "../ui/SectionTitle";

const TUTORIAL_PROGRESS_KEY = "codecraft_tutorial_progress";

function getProgress(): Record<string, number[]> {
  try {
    return JSON.parse(localStorage.getItem(TUTORIAL_PROGRESS_KEY) || "{}");
  } catch {
    return {};
  }
}

function countCompletedSteps(langId: string, levelId: string): number {
  const key = `${langId}-${levelId}`;
  return getProgress()[key]?.length || 0;
}

export default function Tutorials() {
  function openTutorial(langId: string, levelId: string) {
    window.location.hash = `#tutorial/${langId}/${levelId}/0`;
  }

  return (
    <section id="tutoriels" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top promo */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 via-violet-500/10 to-fuchsia-500/10 p-5 text-center backdrop-blur-md">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.15),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.15),transparent_50%)]" />
            <div className="relative inline-flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-400/40 text-cyan-200 font-semibold text-xs uppercase tracking-wider">
                🎓 Nouveau
              </span>
              <span className="text-white/90">
                Tutoriels <strong className="text-white">interactifs</strong> avec quiz et zone d'écriture
              </span>
            </div>
          </div>
        </div>

        <SectionTitle
          eyebrow="Apprentissage interactif"
          title="Apprenez en pratiquant,"
          highlight="étape par étape"
          subtitle="Choisissez un langage et un niveau. Chaque étape contient : explication, exemple, quiz, et un espace où vous écrivez votre code."
        />

        {/* Languages */}
        <div className="space-y-12">
          {TUTORIALS.map((lang) => (
            <LanguageBlock key={lang.id} lang={lang} onOpen={openTutorial} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */

function LanguageBlock({
  lang,
  onOpen,
}: {
  lang: TutorialLanguage;
  onOpen: (langId: string, levelId: string) => void;
}) {
  const totalSteps = lang.levels.reduce((sum, l) => sum + l.steps.length, 0);

  return (
    <div className="relative">
      {/* Language header with REAL code photo banner */}
      <div className="relative mb-5 rounded-2xl overflow-hidden border border-white/10">
        <div className="relative h-28 sm:h-32 overflow-hidden">
          <img
            src={lang.heroImage}
            alt={`Code ${lang.name}`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${lang.gradient} opacity-70 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-900/90 via-bg-900/40 to-transparent" />

          <div className="relative h-full flex items-center gap-4 px-5">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lang.gradient} flex items-center justify-center text-3xl shadow-2xl border border-white/30 shrink-0`}>
              {lang.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-lg">{lang.name}</h3>
              <p className="text-xs sm:text-sm text-white/80 drop-shadow truncate">{lang.description}</p>
            </div>
            <div className="hidden sm:block text-right shrink-0">
              <div className="text-[10px] uppercase tracking-wider text-white/70">{totalSteps} étapes</div>
              <div className="text-xs text-cyan-300 font-semibold">3 niveaux</div>
            </div>
          </div>
        </div>
      </div>

      {/* Levels grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {lang.levels.map((level) => {
          const completed = countCompletedSteps(lang.id, level.id);
          const progress = Math.round((completed / level.steps.length) * 100);
          const levelColors = {
            beginner: { border: "border-emerald-400/30", bg: "bg-emerald-500/5", badge: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30", icon: "🌱", label: "Niveau 1" },
            intermediate: { border: "border-amber-400/30", bg: "bg-amber-500/5", badge: "bg-amber-400/15 text-amber-300 border-amber-400/30", icon: "🚀", label: "Niveau 2" },
            advanced: { border: "border-rose-400/30", bg: "bg-rose-500/5", badge: "bg-rose-400/15 text-rose-300 border-rose-400/30", icon: "🏆", label: "Niveau 3" },
          }[level.id];

          return (
            <button
              key={level.id}
              onClick={() => onOpen(lang.id, level.id)}
              className={`group relative text-left p-5 rounded-2xl border ${levelColors.border} ${levelColors.bg} hover:bg-white/[0.06] hover:border-white/30 transition-all`}
            >
              {/* Hover glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${lang.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />

              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border ${levelColors.badge}`}>
                    {levelColors.icon} {level.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-white/40">
                    {levelColors.label}
                  </span>
                </div>

                <h4 className="font-bold text-white text-lg mb-2">{level.label}</h4>
                <p className="text-xs text-white/60 leading-relaxed mb-4 min-h-[2.5rem]">
                  {level.description}
                </p>

                {/* Steps preview */}
                <div className="space-y-1.5 mb-4">
                  {level.steps.slice(0, 3).map((step, i) => (
                    <div key={step.id} className="flex items-center gap-2 text-xs text-white/65">
                      <span className="w-4 h-4 rounded-full bg-white/10 text-[9px] flex items-center justify-center shrink-0 font-bold text-white/70">
                        {i + 1}
                      </span>
                      <span className="truncate">{step.title}</span>
                    </div>
                  ))}
                  {level.steps.length > 3 && (
                    <div className="text-[11px] text-white/40 pl-6">
                      + {level.steps.length - 3} autres étapes
                    </div>
                  )}
                </div>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-white/50 mb-1">
                    <span>Progression</span>
                    <span className="text-cyan-300">
                      {completed}/{level.steps.length}
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${lang.gradient} transition-all duration-500`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className={`w-full py-2 rounded-lg text-center text-sm font-semibold text-white bg-gradient-to-r ${lang.gradient} shadow-lg group-hover:scale-[1.02] transition`}>
                  {completed > 0 ? "Continuer →" : "Commencer →"}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
