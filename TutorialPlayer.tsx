import { useEffect, useMemo, useState } from "react";
import { PracticeChallenge, PracticeLevel } from "../../data/courseContent";
import { useToast } from "../../hooks/useToast";

const STORAGE_KEY = "codecraft_practice";

type SavedAnswers = Record<string, string>; // key = `${courseId}-${day}-${level}`

function loadAll(): SavedAnswers {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}
function saveAll(data: SavedAnswers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const LEVEL_META: Record<PracticeLevel, {
  label: string;
  shortLabel: string;
  color: string;          // text + accent
  bgColor: string;
  borderColor: string;
  badge: string;
  description: string;
  difficulty: number;     // dots filled
}> = {
  beginner: {
    label: "Niveau Débutant",
    shortLabel: "Débutant",
    color: "text-emerald-300",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-400/40",
    badge: "bg-emerald-400/20 text-emerald-200 border-emerald-400/40",
    description: "Pour bien démarrer en douceur",
    difficulty: 1,
  },
  intermediate: {
    label: "Niveau Intermédiaire",
    shortLabel: "Intermédiaire",
    color: "text-amber-300",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-400/40",
    badge: "bg-amber-400/20 text-amber-200 border-amber-400/40",
    description: "Pour consolider vos acquis",
    difficulty: 2,
  },
  advanced: {
    label: "Niveau Avancé",
    shortLabel: "Avancé",
    color: "text-rose-300",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-400/40",
    badge: "bg-rose-400/20 text-rose-200 border-rose-400/40",
    description: "Pour devenir un pro",
    difficulty: 3,
  },
};

interface Props {
  courseId: string;
  day: number;
  challenges: PracticeChallenge[];
}

export default function PracticeArea({ courseId, day, challenges }: Props) {
  const [activeLevel, setActiveLevel] = useState<PracticeLevel>("beginner");
  const active = useMemo(
    () => challenges.find((c) => c.level === activeLevel) || challenges[0],
    [activeLevel, challenges]
  );

  if (!active) return null;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-bg-800 to-bg-900">
      {/* === Header === */}
      <div className="relative p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-cyan-500/5 via-violet-500/5 to-fuchsia-500/5">
        <div className="flex items-start gap-3">
          <div className="text-3xl shrink-0">✍️</div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">À vous d'écrire !</h2>
            <p className="text-sm text-white/65 mt-0.5">
              Choisissez votre niveau et écrivez votre propre code dans l'éditeur ci-dessous.
            </p>
          </div>
          <div className="hidden sm:block text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 font-semibold">
            ✓ Sauvegardé auto
          </div>
        </div>
      </div>

      {/* === Level selector === */}
      <div className="p-5 sm:p-6 pt-5">
        <div className="text-[10px] uppercase tracking-[0.25em] text-white/50 mb-3">
          Choisissez votre niveau
        </div>
        <div className="grid sm:grid-cols-3 gap-2.5 mb-6">
          {challenges.map((ch) => {
            const meta = LEVEL_META[ch.level];
            const isActive = ch.level === activeLevel;
            return (
              <button
                key={ch.level}
                onClick={() => setActiveLevel(ch.level)}
                className={`group relative p-3.5 rounded-xl border text-left transition-all ${
                  isActive
                    ? `${meta.bgColor} ${meta.borderColor} shadow-lg`
                    : "bg-white/[0.02] border-white/10 hover:bg-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? meta.color : "text-white/70"}`}>
                    {meta.shortLabel}
                  </span>
                  {/* Difficulty dots */}
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((d) => (
                      <span
                        key={d}
                        className={`w-1.5 h-1.5 rounded-full transition ${
                          d <= meta.difficulty
                            ? isActive
                              ? meta.color.replace("text-", "bg-")
                              : "bg-white/40"
                            : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className={`text-sm font-semibold ${isActive ? "text-white" : "text-white/85"} truncate`}>
                  {ch.title}
                </div>
                <div className="text-[11px] text-white/45 mt-0.5">{meta.description}</div>

                {isActive && (
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* === Active challenge === */}
        <ActiveChallenge key={active.level} courseId={courseId} day={day} challenge={active} />
      </div>
    </section>
  );
}

/* ============================================================
   The interactive editor for a single challenge
   ============================================================ */

function ActiveChallenge({
  courseId,
  day,
  challenge,
}: {
  courseId: string;
  day: number;
  challenge: PracticeChallenge;
}) {
  const storageKey = `${courseId}-${day}-${challenge.level}`;
  const meta = LEVEL_META[challenge.level];
  const { push } = useToast();

  const [code, setCode] = useState<string>(() => {
    const saved = loadAll();
    return saved[storageKey] ?? challenge.starterCode;
  });
  const [showSolution, setShowSolution] = useState(false);
  const [feedback, setFeedback] = useState<null | { ok: boolean; message: string }>(null);
  const [copied, setCopied] = useState(false);

  // Auto-save with debounce
  useEffect(() => {
    const t = setTimeout(() => {
      const all = loadAll();
      all[storageKey] = code;
      saveAll(all);
    }, 600);
    return () => clearTimeout(t);
  }, [code, storageKey]);

  function handleReset() {
    if (!confirm("Réinitialiser votre code à l'état initial ?")) return;
    setCode(challenge.starterCode);
    setFeedback(null);
    setShowSolution(false);
    push("info", "Code réinitialisé");
  }

  function handleCheck() {
    const written = code.trim();
    if (written.length < 5) {
      setFeedback({ ok: false, message: "Votre code est encore vide ou trop court. Essayez !" });
      return;
    }
    if (written === challenge.starterCode.trim()) {
      setFeedback({ ok: false, message: "Vous n'avez pas encore modifié le code de départ." });
      return;
    }
    // Soft validation : check if expected hints are present
    const hints = challenge.expectedHint?.split(",").map((s) => s.trim().toLowerCase()) || [];
    const lower = written.toLowerCase();
    const missing = hints.filter((h) => h && !lower.includes(h));

    if (missing.length === 0) {
      setFeedback({
        ok: true,
        message: "Bravo, votre code contient les éléments attendus ! Comparez avec la solution proposée pour aller plus loin.",
      });
      push("success", `Défi ${meta.shortLabel} validé ! 🎉`);
    } else {
      setFeedback({
        ok: false,
        message: `Presque ! Pensez à utiliser : ${missing.map((m) => `\`${m}\``).join(", ")}`,
      });
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  function handleDownload() {
    const ext = challenge.language === "html" ? "html" : challenge.language === "css" ? "css" : challenge.language === "javascript" ? "js" : "txt";
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `challenge-${challenge.level}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    push("success", `Téléchargé : challenge-${challenge.level}.${ext}`);
  }

  // Line numbers
  const lines = code.split("\n");
  const lineCount = lines.length;

  return (
    <div className={`rounded-xl overflow-hidden border ${meta.borderColor} ${meta.bgColor}`}>
      {/* Challenge prompt */}
      <div className="p-4 sm:p-5 border-b border-white/10">
        <div className="flex items-start gap-3">
          <span className={`shrink-0 text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border ${meta.badge}`}>
            {meta.label}
          </span>
        </div>
        <h3 className="text-lg font-bold text-white mt-3 mb-2">{challenge.title}</h3>
        <p className="text-sm text-white/80 leading-relaxed">{challenge.prompt}</p>
      </div>

      {/* === EDITOR === */}
      <div className="bg-bg-900/95">
        {/* Editor toolbar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-bg-700/40">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="ml-2 text-[11px] font-mono text-white/55">
            <span className="uppercase tracking-wider text-[9px] px-1.5 py-0.5 rounded bg-white/10 mr-2">
              {challenge.language}
            </span>
            mon-code.{challenge.language === "html" ? "html" : challenge.language === "css" ? "css" : "js"}
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={handleCopy}
              title="Copier"
              className="text-[10px] uppercase tracking-wider text-white/55 hover:text-cyan-300 px-2 py-1 rounded hover:bg-white/5 transition"
            >
              {copied ? "✓ Copié" : "⧉ Copier"}
            </button>
            <button
              onClick={handleDownload}
              title="Télécharger"
              className="text-[10px] uppercase tracking-wider text-white/55 hover:text-cyan-300 px-2 py-1 rounded hover:bg-white/5 transition"
            >
              ⬇ .{challenge.language === "javascript" ? "js" : challenge.language}
            </button>
            <button
              onClick={handleReset}
              title="Réinitialiser"
              className="text-[10px] uppercase tracking-wider text-white/55 hover:text-rose-300 px-2 py-1 rounded hover:bg-white/5 transition"
            >
              ↺ Reset
            </button>
          </div>
        </div>

        {/* Code area with line numbers */}
        <div className="relative flex bg-bg-900/80 min-h-[280px] max-h-[480px] overflow-hidden">
          {/* Line numbers */}
          <div
            aria-hidden
            className="shrink-0 select-none py-3 px-3 text-right font-mono text-xs text-white/30 bg-white/[0.02] border-r border-white/5 overflow-hidden"
            style={{ lineHeight: "1.6" }}
          >
            {Array.from({ length: Math.max(lineCount, 14) }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          {/* Textarea */}
          <textarea
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setFeedback(null);
            }}
            onKeyDown={(e) => {
              // Tab indentation
              if (e.key === "Tab") {
                e.preventDefault();
                const start = e.currentTarget.selectionStart;
                const end = e.currentTarget.selectionEnd;
                const newCode = code.substring(0, start) + "  " + code.substring(end);
                setCode(newCode);
                requestAnimationFrame(() => {
                  e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 2;
                });
              }
            }}
            spellCheck={false}
            className="flex-1 p-3 bg-transparent font-mono text-sm text-white/95 outline-none resize-none custom-scrollbar"
            style={{ lineHeight: "1.6", tabSize: 2 }}
            placeholder="Écrivez votre code ici..."
          />
        </div>

        {/* Status bar */}
        <div className="px-3 py-1.5 border-t border-white/10 bg-bg-700/30 text-[10px] text-white/40 flex items-center justify-between">
          <span>
            {lineCount} ligne{lineCount > 1 ? "s" : ""} · {code.length} caractères
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Auto-save activé
          </span>
        </div>
      </div>

      {/* === Feedback === */}
      {feedback && (
        <div
          className={`px-4 py-3 text-sm border-t ${
            feedback.ok
              ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-200"
              : "bg-amber-500/10 border-amber-400/30 text-amber-200"
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-base">{feedback.ok ? "✅" : "💡"}</span>
            <span dangerouslySetInnerHTML={{ __html: feedback.message.replace(/`([^`]+)`/g, "<code class='font-mono bg-black/20 px-1 py-0.5 rounded text-xs'>$1</code>") }} />
          </div>
        </div>
      )}

      {/* === Actions === */}
      <div className="p-4 border-t border-white/10 bg-white/[0.02] flex flex-wrap gap-2">
        <button
          onClick={handleCheck}
          className="flex-1 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-2.5 rounded-lg font-semibold text-sm hover:scale-[1.01] transition shadow-lg shadow-violet-500/20 flex items-center justify-center gap-2"
        >
          <span>🚀</span> Vérifier mon code
        </button>
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm hover:bg-white/10 transition flex items-center gap-2"
        >
          {showSolution ? "🙈 Masquer" : "👁 Solution"}
        </button>
      </div>

      {/* === Solution === */}
      {showSolution && (
        <div className="px-4 pb-4 -mt-1">
          <div className="rounded-lg overflow-hidden border border-emerald-400/20 bg-emerald-500/5">
            <div className="px-3 py-1.5 border-b border-emerald-400/20 text-[10px] uppercase tracking-wider text-emerald-300 flex items-center justify-between">
              <span>✓ Solution proposée</span>
              <button
                onClick={() => {
                  setCode(challenge.solution);
                  push("info", "Solution chargée dans l'éditeur");
                }}
                className="text-[10px] text-emerald-300 hover:text-emerald-200 underline"
              >
                Copier dans l'éditeur
              </button>
            </div>
            <pre className="p-3 text-xs font-mono text-white/90 overflow-x-auto leading-relaxed">
              <code>{challenge.solution}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
