import { useEffect, useMemo, useState } from "react";
import { getStep, getTutorial, getLevel } from "../../data/tutorials";
import { getAllQuizzes } from "../../data/quizExtras";
import { useToast } from "../../hooks/useToast";

const TUTORIAL_PROGRESS_KEY = "codecraft_tutorial_progress";

function getProgress(): Record<string, number[]> {
  try {
    return JSON.parse(localStorage.getItem(TUTORIAL_PROGRESS_KEY) || "{}");
  } catch {
    return {};
  }
}
function saveProgress(p: Record<string, number[]>) {
  localStorage.setItem(TUTORIAL_PROGRESS_KEY, JSON.stringify(p));
}

interface Props {
  langId: string;
  levelId: string;
  stepIndex: number;
  onBack: () => void;
}

export default function TutorialPlayer({ langId, levelId, stepIndex, onBack }: Props) {
  const lang = useMemo(() => getTutorial(langId), [langId]);
  const level = useMemo(() => getLevel(langId, levelId), [langId, levelId]);
  const step = useMemo(() => getStep(langId, levelId, stepIndex), [langId, levelId, stepIndex]);

  const { push } = useToast();

  // === Multi-quiz state ===
  const allQuizzes = useMemo(
    () => (step ? getAllQuizzes(step.id, step.quiz) : []),
    [step]
  );
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<(number | null)[]>([]);

  const [writingValue, setWritingValue] = useState("");
  const [writingFeedback, setWritingFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [showWritingSolution, setShowWritingSolution] = useState(false);
  const [progress, setProgressState] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  const progressKey = `${langId}-${levelId}`;
  const currentQuiz = allQuizzes[quizIndex];
  const isLastQuiz = quizIndex === allQuizzes.length - 1;
  const quizCompleted = quizAnswers.length === allQuizzes.length && quizAnswers.every((a) => a !== null);
  const quizScore = quizAnswers.filter((a, i) => a === allQuizzes[i]?.correctIndex).length;

  // Load progress + writing on step change
  useEffect(() => {
    const all = getProgress();
    setProgressState(all[progressKey] || []);
    setQuizIndex(0);
    setQuizAnswer(null);
    setQuizSubmitted(false);
    setQuizAnswers([]);
    setWritingFeedback(null);
    setShowWritingSolution(false);
    if (step) {
      const savedWriting = localStorage.getItem(`writing-${step.id}`);
      setWritingValue(savedWriting ?? step.writing.starter);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, progressKey]);

  // Auto-save writing
  useEffect(() => {
    if (!step) return;
    const t = setTimeout(() => {
      localStorage.setItem(`writing-${step.id}`, writingValue);
    }, 500);
    return () => clearTimeout(t);
  }, [writingValue, step]);

  if (!lang || !level || !step) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-5xl mb-3">😕</div>
          <h2 className="text-xl font-bold mb-2">Tutoriel introuvable</h2>
          <button onClick={onBack} className="text-cyan-300 hover:underline">
            ← Retour aux tutoriels
          </button>
        </div>
      </div>
    );
  }

  const totalSteps = level.steps.length;
  const completedCount = progress.length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);
  const isStepDone = progress.includes(stepIndex);

  function goToStep(i: number) {
    if (i < 0 || i >= totalSteps) return;
    window.location.hash = `#tutorial/${langId}/${levelId}/${i}`;
  }

  function markStepDone() {
    const all = getProgress();
    const list = all[progressKey] || [];
    const next = list.includes(stepIndex)
      ? list.filter((x) => x !== stepIndex)
      : [...list, stepIndex];
    all[progressKey] = next;
    saveProgress(all);
    setProgressState(next);
    if (!list.includes(stepIndex)) {
      push("success", `Étape ${stepIndex + 1} terminée ! 🎉`);
    }
  }

  function handleQuizSubmit() {
    if (quizAnswer === null) {
      push("error", "Sélectionnez une réponse avant de valider");
      return;
    }
    setQuizSubmitted(true);
    if (quizAnswer === currentQuiz.correctIndex) {
      push("success", "Bonne réponse ! 🎉");
    } else {
      push("info", "Pas tout à fait... regardez l'explication.");
    }
  }

  function handleNextQuiz() {
    // Save answer for current question
    const newAnswers = [...quizAnswers];
    newAnswers[quizIndex] = quizAnswer;
    setQuizAnswers(newAnswers);

    if (!isLastQuiz) {
      setQuizIndex(quizIndex + 1);
      setQuizAnswer(null);
      setQuizSubmitted(false);
    }
  }

  function handleRestartQuizzes() {
    setQuizIndex(0);
    setQuizAnswer(null);
    setQuizSubmitted(false);
    setQuizAnswers([]);
  }

  function handleWritingCheck() {
    const code = writingValue.trim().toLowerCase();
    if (code.length < 3) {
      setWritingFeedback({ ok: false, msg: "Votre code est vide. Écrivez quelque chose !" });
      return;
    }
    if (code === step!.writing.starter.trim().toLowerCase()) {
      setWritingFeedback({ ok: false, msg: "Vous n'avez pas encore modifié le code de départ." });
      return;
    }
    const keywords = step!.writing.expectedKeywords.map((k) => k.toLowerCase());
    const missing = keywords.filter((k) => !code.includes(k));
    if (missing.length === 0) {
      setWritingFeedback({
        ok: true,
        msg: "🎉 Bravo, votre code contient tous les éléments attendus !",
      });
      push("success", "Code validé !");
    } else {
      setWritingFeedback({
        ok: false,
        msg: `Presque ! Il manque : ${missing.map((m) => `\`${m}\``).join(", ")}`,
      });
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(step!.example.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  const lineCount = writingValue.split("\n").length;

  return (
    <div className="relative z-10 min-h-screen pt-20">
      {/* === Top bar === */}
      <div className="sticky top-16 z-30 bg-bg-900/90 backdrop-blur-xl border-b border-white/5">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="hidden sm:inline">Tutoriels</span>
          </button>
          <div className="h-5 w-px bg-white/15" />
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="text-xl shrink-0">{lang.icon}</span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">{lang.name}</div>
              <div className="text-[10px] uppercase tracking-wider text-white/45 truncate">
                {level.label} · Étape {stepIndex + 1}/{totalSteps}
              </div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${lang.gradient} transition-all duration-500`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs text-cyan-300 font-semibold">{progressPercent}%</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* ─── Step indicators (dots) ─── */}
        <div className="flex items-center gap-1.5 justify-center flex-wrap">
          {level.steps.map((s, i) => {
            const done = progress.includes(i);
            const active = i === stepIndex;
            return (
              <button
                key={s.id}
                onClick={() => goToStep(i)}
                title={s.title}
                className={`group relative h-2 rounded-full transition-all ${
                  active
                    ? "w-10 bg-gradient-to-r " + lang.gradient
                    : done
                    ? "w-6 bg-emerald-400/70"
                    : "w-6 bg-white/15 hover:bg-white/30"
                }`}
              />
            );
          })}
        </div>

        {/* ─── Step header with REAL CODE PHOTO ─── */}
        <header className="relative overflow-hidden rounded-2xl">
          {/* Background real code photo */}
          <div className="relative h-52 sm:h-64 overflow-hidden">
            <img
              src={lang.heroImage}
              alt={`Photo de code ${lang.name}`}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Color overlay matching language brand */}
            <div className={`absolute inset-0 bg-gradient-to-br ${lang.gradient} opacity-60 mix-blend-multiply`} />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-900 via-black/40 to-black/30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.2),transparent_60%)]" />

            {/* Top-left language badge */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-bold border border-white/20 shadow-lg">
              <span className="text-base">{lang.icon}</span>
              <span>{lang.name}</span>
            </div>

            {/* Image credit */}
            {lang.heroImageCredit && (
              <div className="absolute bottom-2 right-3 text-[9px] text-white/40 italic">
                {lang.heroImageCredit}
              </div>
            )}
          </div>

          {/* Content overlay (lower section) */}
          <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/85 mb-3">
              <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur font-bold">
                Étape {stepIndex + 1}/{totalSteps}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-black/40 backdrop-blur">
                {level.label}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-2 drop-shadow-lg">
              {step.title}
            </h1>
          </div>
        </header>

        {/* Intro text under the figure */}
        <p className="text-white/80 text-lg leading-relaxed -mt-2 px-1">
          {step.intro}
        </p>

        {/* ─── 1. Explanation ─── */}
        <section className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-cyan-300">📖</span> Explication
          </h2>
          <div className="space-y-3 text-white/80 leading-relaxed">
            {step.explanation.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* ─── 2. Example with code ─── */}
        <section className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-6 pb-4">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-violet-300">💡</span> Exemple
            </h2>
            {step.example.description && (
              <p className="text-sm text-white/65">{step.example.description}</p>
            )}
          </div>
          <div className="bg-bg-900/80 border-t border-white/5">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-bg-700/30">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/60">
                  {step.example.language}
                </span>
              </div>
              <button
                onClick={copyCode}
                className="text-[10px] uppercase tracking-wider text-white/55 hover:text-cyan-300 transition flex items-center gap-1"
              >
                {copied ? "✓ Copié" : "⧉ Copier"}
              </button>
            </div>
            <pre className="p-5 text-sm font-mono text-white/95 overflow-x-auto leading-relaxed">
              <code>{step.example.code}</code>
            </pre>
          </div>
        </section>

        {/* ─── 3. Quiz (multi-questions) ─── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-500/10 via-fuchsia-500/10 to-pink-500/10 border border-violet-400/30 rounded-2xl p-6">
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="relative">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">❓</span>
                <h2 className="text-lg font-bold text-white">
                  Quiz {allQuizzes.length > 1 ? `(${allQuizzes.length} questions)` : "éclair"}
                </h2>
              </div>
              {allQuizzes.length > 1 && (
                <div className="text-xs font-bold px-3 py-1 rounded-full bg-violet-500/30 border border-violet-400/40 text-violet-100">
                  Question {quizIndex + 1}/{allQuizzes.length}
                </div>
              )}
            </div>

            {/* Question dots progress */}
            {allQuizzes.length > 1 && (
              <div className="flex items-center gap-1.5 mb-5">
                {allQuizzes.map((_, i) => {
                  const answered = quizAnswers[i] !== undefined && quizAnswers[i] !== null;
                  const correct = answered && quizAnswers[i] === allQuizzes[i].correctIndex;
                  const active = i === quizIndex;
                  return (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${
                        active ? "w-8 bg-gradient-to-r from-violet-400 to-fuchsia-400" :
                        answered ? (correct ? "w-3 bg-emerald-400" : "w-3 bg-red-400") :
                        "w-3 bg-white/15"
                      }`}
                    />
                  );
                })}
              </div>
            )}

            {/* === FINAL SCORE === */}
            {quizCompleted ? (
              <div className="text-center py-6">
                <div className="text-6xl mb-3">
                  {quizScore === allQuizzes.length ? "🏆" : quizScore >= allQuizzes.length / 2 ? "🎉" : "💪"}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {quizScore === allQuizzes.length ? "Score parfait !" : `Score : ${quizScore}/${allQuizzes.length}`}
                </h3>
                <p className="text-white/70 mb-4">
                  {quizScore === allQuizzes.length
                    ? "Vous maîtrisez parfaitement ce sujet !"
                    : quizScore >= allQuizzes.length / 2
                    ? "Bien joué ! Vous pouvez retenter pour viser le 100%."
                    : "C'est un bon début. N'hésitez pas à revoir l'explication et réessayer."}
                </p>
                {/* Bar */}
                <div className="max-w-sm mx-auto mb-5">
                  <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-700 ${
                        quizScore === allQuizzes.length
                          ? "bg-gradient-to-r from-yellow-400 to-amber-500"
                          : quizScore >= allQuizzes.length / 2
                          ? "bg-gradient-to-r from-emerald-400 to-cyan-400"
                          : "bg-gradient-to-r from-amber-400 to-red-400"
                      }`}
                      style={{ width: `${(quizScore / allQuizzes.length) * 100}%` }}
                    />
                  </div>
                  <div className="mt-1 text-xs text-white/55">
                    {Math.round((quizScore / allQuizzes.length) * 100)}% de bonnes réponses
                  </div>
                </div>
                <button
                  onClick={handleRestartQuizzes}
                  className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:scale-[1.02] transition shadow-lg shadow-violet-500/30"
                >
                  ↺ Refaire le quiz
                </button>
              </div>
            ) : (
              <>
                <p className="text-white/90 text-lg font-semibold mb-5">{currentQuiz.question}</p>

                <div className="space-y-2">
                  {currentQuiz.options.map((opt, i) => {
                    const isCorrect = i === currentQuiz.correctIndex;
                    const isSelected = quizAnswer === i;
                    let stateClass = "bg-white/[0.04] border-white/10 hover:bg-white/10 hover:border-white/25";
                    if (quizSubmitted) {
                      if (isCorrect) {
                        stateClass = "bg-emerald-500/15 border-emerald-400/50 text-emerald-200";
                      } else if (isSelected) {
                        stateClass = "bg-red-500/15 border-red-400/50 text-red-200";
                      } else {
                        stateClass = "bg-white/[0.02] border-white/10 text-white/45";
                      }
                    } else if (isSelected) {
                      stateClass = "bg-violet-500/20 border-violet-400/60 text-white";
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => !quizSubmitted && setQuizAnswer(i)}
                        disabled={quizSubmitted}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm transition flex items-center gap-3 ${stateClass}`}
                      >
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          quizSubmitted && isCorrect ? "bg-emerald-400 text-emerald-950" :
                          quizSubmitted && isSelected ? "bg-red-400 text-red-950" :
                          isSelected ? "bg-violet-400 text-violet-950" :
                          "bg-white/10 text-white/60"
                        }`}>
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {quizSubmitted && isCorrect && <span className="text-emerald-300 text-lg">✓</span>}
                        {quizSubmitted && isSelected && !isCorrect && <span className="text-red-300 text-lg">✕</span>}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className={`mt-4 p-4 rounded-xl border ${
                    quizAnswer === currentQuiz.correctIndex
                      ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-100"
                      : "bg-amber-500/10 border-amber-400/30 text-amber-100"
                  }`}>
                    <div className="flex items-start gap-2">
                      <span className="text-lg">
                        {quizAnswer === currentQuiz.correctIndex ? "✅" : "💡"}
                      </span>
                      <div>
                        <strong>
                          {quizAnswer === currentQuiz.correctIndex ? "Bravo ! " : "Explication : "}
                        </strong>
                        <span>{currentQuiz.explanation}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {!quizSubmitted ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={quizAnswer === null}
                      className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-6 py-2.5 rounded-lg font-semibold text-sm shadow-lg shadow-violet-500/30 hover:scale-[1.02] transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      Valider ma réponse
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleNextQuiz}
                        className="flex-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-6 py-2.5 rounded-lg font-semibold text-sm shadow-lg shadow-violet-500/30 hover:scale-[1.01] transition flex items-center justify-center gap-2"
                      >
                        {isLastQuiz ? (
                          <>🏁 Voir mon score</>
                        ) : (
                          <>Question suivante →</>
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setQuizSubmitted(false);
                          setQuizAnswer(null);
                        }}
                        className="bg-white/5 border border-white/15 text-white px-4 py-2.5 rounded-lg text-sm hover:bg-white/10 transition"
                      >
                        ↺ Réessayer
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </section>

        {/* ─── 4. Writing zone ─── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 border border-cyan-400/30 rounded-2xl">
          <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">✍️</span>
              <h2 className="text-lg font-bold text-white">À vous d'écrire</h2>
            </div>
            <p className="text-white/90 mb-5">{step.writing.prompt}</p>

            {/* Editor */}
            <div className="rounded-xl overflow-hidden border border-white/10 bg-bg-900/95">
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-bg-700/30">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                  </div>
                  <span className="ml-2 text-[10px] font-mono text-white/55 uppercase tracking-wider">
                    {step.example.language}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setWritingValue(step.writing.starter);
                    setWritingFeedback(null);
                  }}
                  className="text-[10px] uppercase tracking-wider text-white/55 hover:text-rose-300 transition"
                >
                  ↺ Reset
                </button>
              </div>
              <div className="flex bg-bg-900/80 min-h-[200px] max-h-[400px] overflow-hidden">
                <div
                  aria-hidden
                  className="shrink-0 select-none py-3 px-3 text-right font-mono text-xs text-white/30 bg-white/[0.02] border-r border-white/5"
                  style={{ lineHeight: "1.6" }}
                >
                  {Array.from({ length: Math.max(lineCount, 8) }).map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                <textarea
                  value={writingValue}
                  onChange={(e) => {
                    setWritingValue(e.target.value);
                    setWritingFeedback(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Tab") {
                      e.preventDefault();
                      const start = e.currentTarget.selectionStart;
                      const end = e.currentTarget.selectionEnd;
                      const newCode = writingValue.substring(0, start) + "  " + writingValue.substring(end);
                      setWritingValue(newCode);
                      requestAnimationFrame(() => {
                        e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 2;
                      });
                    }
                  }}
                  spellCheck={false}
                  className="flex-1 p-3 bg-transparent font-mono text-sm text-white/95 outline-none resize-none custom-scrollbar"
                  style={{ lineHeight: "1.6", tabSize: 2 }}
                  placeholder="Écrivez votre code ici…"
                />
              </div>
              <div className="px-3 py-1.5 border-t border-white/10 bg-bg-700/30 text-[10px] text-white/40 flex items-center justify-between">
                <span>{lineCount} ligne{lineCount > 1 ? "s" : ""} · {writingValue.length} caractères</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Auto-save
                </span>
              </div>
            </div>

            {/* Feedback */}
            {writingFeedback && (
              <div
                className={`mt-4 p-3 rounded-xl border text-sm ${
                  writingFeedback.ok
                    ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-200"
                    : "bg-amber-500/10 border-amber-400/30 text-amber-200"
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-base">{writingFeedback.ok ? "✅" : "💡"}</span>
                  <span dangerouslySetInnerHTML={{
                    __html: writingFeedback.msg.replace(/`([^`]+)`/g, "<code class='font-mono bg-black/30 px-1 py-0.5 rounded text-xs'>$1</code>")
                  }} />
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={handleWritingCheck}
                className="flex-1 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-2.5 rounded-lg font-semibold text-sm shadow-lg shadow-violet-500/20 hover:scale-[1.01] transition flex items-center justify-center gap-2"
              >
                🚀 Vérifier mon code
              </button>
              <button
                onClick={() => setShowWritingSolution(!showWritingSolution)}
                className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/15 text-white text-sm hover:bg-white/10 transition flex items-center gap-2"
              >
                {showWritingSolution ? "🙈 Masquer" : "👁 Solution"}
              </button>
            </div>

            {/* Solution */}
            {showWritingSolution && (
              <div className="mt-4 rounded-lg overflow-hidden border border-emerald-400/30 bg-emerald-500/5">
                <div className="px-3 py-1.5 border-b border-emerald-400/20 text-[10px] uppercase tracking-wider text-emerald-300 flex items-center justify-between">
                  <span>✓ Solution proposée</span>
                  <button
                    onClick={() => {
                      setWritingValue(step.writing.solution);
                      push("info", "Solution chargée dans l'éditeur");
                    }}
                    className="text-[10px] text-emerald-300 hover:text-emerald-200 underline"
                  >
                    Copier dans l'éditeur
                  </button>
                </div>
                <pre className="p-3 text-xs font-mono text-white/90 overflow-x-auto leading-relaxed">
                  <code>{step.writing.solution}</code>
                </pre>
              </div>
            )}
          </div>
        </section>

        {/* ─── 5. Key points ─── */}
        <section className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-emerald-400">📝</span> À retenir
          </h2>
          <ul className="space-y-2">
            {step.keyPoints.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-white/80">
                <span className="text-emerald-400 mt-0.5">✓</span> {p}
              </li>
            ))}
          </ul>
        </section>

        {/* ─── Bottom actions ─── */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
          <button
            onClick={markStepDone}
            className={`flex-1 sm:flex-none px-6 py-3.5 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
              isStepDone
                ? "bg-emerald-400/20 border border-emerald-400/40 text-emerald-200"
                : "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 hover:scale-[1.01]"
            }`}
          >
            {isStepDone ? "✓ Étape terminée" : "Marquer comme terminée"}
          </button>

          <div className="flex items-center gap-2 sm:ml-auto">
            <button
              onClick={() => goToStep(stepIndex - 1)}
              disabled={stepIndex === 0}
              className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← Précédent
            </button>
            <button
              onClick={() => goToStep(stepIndex + 1)}
              disabled={stepIndex === totalSteps - 1}
              className={`px-5 py-3 rounded-xl bg-gradient-to-r ${lang.gradient} text-white text-sm font-bold shadow-lg hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {stepIndex === totalSteps - 1 ? "🏆 Terminé !" : "Suivant →"}
            </button>
          </div>
        </div>

        {/* Completion celebration */}
        {progressPercent === 100 && (
          <div className="text-center bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-400/30 rounded-2xl p-8">
            <div className="text-5xl mb-3">🏆</div>
            <h3 className="text-2xl font-bold text-white mb-2">Niveau {level.label} terminé !</h3>
            <p className="text-white/70 max-w-md mx-auto">
              Bravo, vous avez complété toutes les étapes du niveau <strong className="text-emerald-300">{level.label}</strong> en {lang.name}.
            </p>
            <button
              onClick={onBack}
              className={`mt-5 inline-flex items-center gap-2 bg-gradient-to-r ${lang.gradient} text-white px-6 py-3 rounded-full font-bold`}
            >
              Découvrir d'autres tutoriels →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
