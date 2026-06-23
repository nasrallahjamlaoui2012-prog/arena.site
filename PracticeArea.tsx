import { useEffect, useMemo, useState } from "react";
import { COURSES } from "../../data/courses";
import { getLessonContent, hasFullContent, type LessonContent } from "../../data/courseContent";
import { useToast } from "../../hooks/useToast";
import { useAuth } from "../../hooks/useAuth";
import PracticeArea from "./PracticeArea";

const ENROLL_KEY = "codecraft_enrollments";

type Enrollment = {
  id: string;
  courseId: string;
  email: string;
  name: string;
  startDate: string;
  completed: number[];
};

function getEnrollments(): Enrollment[] {
  try {
    return JSON.parse(localStorage.getItem(ENROLL_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveEnrollments(list: Enrollment[]) {
  localStorage.setItem(ENROLL_KEY, JSON.stringify(list));
}

interface Props {
  courseId: string;
  initialDay?: number;
  onBack: () => void;
}

export default function CoursePage({ courseId, initialDay, onBack }: Props) {
  const course = useMemo(() => COURSES.find((c) => c.id === courseId), [courseId]);
  const [day, setDay] = useState<number>(initialDay || 1);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => getEnrollments());
  const [showSolution, setShowSolution] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { push } = useToast();
  const { user, openAuth } = useAuth();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setShowSolution(false);
    setSidebarOpen(false);
  }, [day, courseId]);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-5xl mb-3">😕</div>
          <h2 className="text-xl font-bold mb-2">Cours introuvable</h2>
          <button onClick={onBack} className="text-cyan-300 hover:underline">
            ← Retour aux cours
          </button>
        </div>
      </div>
    );
  }

  const lesson = course.lessons.find((l) => l.day === day);
  const content: LessonContent = getLessonContent(course.id, day);
  const enrollment = enrollments.find((e) => e.courseId === course.id);
  const isCompleted = enrollment?.completed.includes(day) || false;
  const progress = enrollment
    ? Math.round((enrollment.completed.length / course.lessons.length) * 100)
    : 0;

  function ensureEnrollment(): Enrollment {
    let list = getEnrollments();
    let existing = list.find((e) => e.courseId === course!.id);
    if (!existing) {
      existing = {
        id: crypto.randomUUID(),
        courseId: course!.id,
        email: user?.email || "anonymous@local",
        name: user?.name || "Élève",
        startDate: new Date().toISOString(),
        completed: [],
      };
      list.unshift(existing);
      saveEnrollments(list);
      setEnrollments(list);
    }
    return existing;
  }

  function markComplete() {
    const e = ensureEnrollment();
    const list = getEnrollments();
    const idx = list.findIndex((x) => x.id === e.id);
    if (idx < 0) return;
    const set = new Set(list[idx].completed);
    if (set.has(day)) {
      set.delete(day);
      push("info", `Jour ${day} retiré de votre progression`);
    } else {
      set.add(day);
      push("success", `Jour ${day} terminé ! 🎉`);
    }
    list[idx].completed = Array.from(set).sort((a, b) => a - b);
    saveEnrollments(list);
    setEnrollments(list);
  }

  function goToDay(d: number) {
    if (d < 1 || d > course!.lessons.length) return;
    setDay(d);
    window.location.hash = `#course/${course!.id}/day/${d}`;
  }

  return (
    <div className="relative z-10 min-h-screen pt-20">
      {/* === Top bar === */}
      <div className="sticky top-16 z-30 bg-bg-900/90 backdrop-blur-xl border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="hidden sm:inline">Cours</span>
          </button>

          <div className="h-5 w-px bg-white/15" />

          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="text-xl shrink-0">{course.icon}</span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">{course.title}</div>
              <div className="text-[10px] uppercase tracking-wider text-white/45 truncate">
                {course.language} · {course.level}
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="text-xs text-white/60">
              Jour <strong className="text-white">{day}</strong>/{course.lessons.length}
            </div>
            <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-xs text-emerald-300 font-semibold">{progress}%</div>
          </div>

          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs"
          >
            📑 Sommaire
          </button>
        </div>
      </div>

      {/* === Layout === */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">

          {/* === SIDEBAR === */}
          <aside
            className={`fixed lg:static inset-y-0 left-0 z-50 lg:z-0 w-[300px] lg:w-auto bg-bg-800 lg:bg-transparent border-r lg:border-r-0 border-white/10 transform transition-transform lg:transform-none ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            }`}
          >
            <div className="lg:sticky lg:top-32 h-screen lg:h-auto overflow-y-auto p-5 lg:p-0">
              <div className="flex items-center justify-between mb-5 lg:hidden">
                <span className="text-white font-semibold">Programme</span>
                <button onClick={() => setSidebarOpen(false)} className="text-white/60 text-xl">
                  ✕
                </button>
              </div>

              {/* Level badge */}
              <div className="mb-5 p-4 bg-white/[0.03] border border-white/10 rounded-2xl">
                <div className="text-[10px] uppercase tracking-wider text-cyan-300 mb-2">
                  Programme · Niveau {course.level}
                </div>
                <div className="text-2xl font-bold text-white mb-1">
                  {course.lessons.length} jours
                </div>
                <div className="text-xs text-white/55">{course.duration}</div>

                {/* Progress on mobile too */}
                <div className="mt-4">
                  <div className="flex justify-between text-[10px] uppercase tracking-wider text-white/50 mb-1.5">
                    <span>Progression</span>
                    <span className="text-emerald-300">{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Lessons list */}
              <ul className="space-y-1.5">
                {course.lessons.map((l) => {
                  const done = enrollment?.completed.includes(l.day);
                  const active = day === l.day;
                  return (
                    <li key={l.day}>
                      <button
                        onClick={() => goToDay(l.day)}
                        className={`w-full text-left p-3 rounded-xl transition group ${
                          active
                            ? "bg-gradient-to-r from-cyan-400/20 to-violet-500/20 border border-cyan-400/40"
                            : "border border-transparent hover:bg-white/5 hover:border-white/10"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                              done
                                ? "bg-gradient-to-br from-emerald-400 to-cyan-500 text-white"
                                : active
                                ? "bg-gradient-to-br from-cyan-400 to-violet-500 text-white"
                                : "bg-white/5 text-white/60 border border-white/10"
                            }`}
                          >
                            {done ? "✓" : `J${l.day}`}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div
                              className={`text-sm font-medium truncate ${
                                active ? "text-white" : done ? "text-white/60" : "text-white/85"
                              }`}
                            >
                              {l.title}
                            </div>
                            <div className="text-[10px] text-white/40 mt-0.5">⏱ {l.duration}</div>
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Auth nudge */}
              {!user && (
                <div className="mt-5 p-4 bg-cyan-400/5 border border-cyan-400/20 rounded-xl text-xs">
                  💡 <button onClick={() => openAuth("signup")} className="text-cyan-300 hover:underline">Créez un compte</button> pour synchroniser votre progression.
                </div>
              )}
            </div>
          </aside>

          {/* Overlay mobile sidebar */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* === MAIN CONTENT === */}
          <main className="min-w-0">
            {/* Lesson header */}
            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${course.gradient} p-6 lg:p-8 mb-6`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.2),transparent_60%)]" />
              <div className="absolute inset-0 bg-black/40" />
              <div className="relative">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/80 mb-3">
                  <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur">
                    Jour {day} / {course.lessons.length}
                  </span>
                  <span>{lesson?.duration}</span>
                  {!hasFullContent(course.id) && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40">
                      Bêta
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
                  {lesson?.title}
                </h1>
                <p className="text-white/85 leading-relaxed max-w-3xl">{content.intro}</p>

                {/* Objectives */}
                <div className="mt-5 grid sm:grid-cols-3 gap-2">
                  {content.objectives.map((obj) => (
                    <div
                      key={obj}
                      className="text-xs bg-white/10 backdrop-blur border border-white/20 rounded-lg px-3 py-2 text-white/90"
                    >
                      <span className="text-yellow-300">★</span> {obj}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Lesson sections */}
            <article className="space-y-6">
              {content.sections.map((section, idx) => (
                <section
                  key={idx}
                  className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6"
                >
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="text-cyan-300 text-sm font-mono">#{String(idx + 1).padStart(2, "0")}</span>
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-white/80 leading-relaxed">
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {section.code && (
                    <CodeBlock
                      language={section.code.language}
                      snippet={section.code.snippet}
                      filename={section.code.filename}
                    />
                  )}
                </section>
              ))}

              {/* Exercise */}
              <section className="relative bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-red-500/10 border border-amber-400/30 rounded-2xl p-6 overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-amber-400/20 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">🎯</span>
                    <h2 className="text-xl font-bold text-white">Exercice du jour</h2>
                  </div>
                  <p className="text-white/85 leading-relaxed mb-4">{content.exercise.prompt}</p>
                  {content.exercise.hint && (
                    <div className="text-xs text-amber-200 bg-amber-400/10 border border-amber-400/30 rounded-lg p-3 mb-4">
                      💡 <strong>Indice :</strong> {content.exercise.hint}
                    </div>
                  )}

                  {!showSolution ? (
                    <button
                      onClick={() => setShowSolution(true)}
                      className="bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/40 text-amber-100 px-5 py-2.5 rounded-lg text-sm font-medium transition"
                    >
                      👁 Voir la solution
                    </button>
                  ) : (
                    <div>
                      <div className="text-xs uppercase tracking-wider text-amber-200 mb-2">
                        ✓ Solution proposée
                      </div>
                      <CodeBlock
                        language={content.exercise.solution.language}
                        snippet={content.exercise.solution.snippet}
                      />
                      <button
                        onClick={() => setShowSolution(false)}
                        className="mt-3 text-xs text-amber-200/70 hover:text-amber-200 underline"
                      >
                        Masquer la solution
                      </button>
                    </div>
                  )}
                </div>
              </section>

              {/* Practice area (multi-level) */}
              {content.practice && content.practice.length > 0 && (
                <PracticeArea
                  courseId={course.id}
                  day={day}
                  challenges={content.practice}
                />
              )}

              {/* Recap */}
              <section className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-emerald-400">📝</span> À retenir
                </h2>
                <ul className="space-y-2">
                  {content.recap.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-white/80">
                      <span className="text-emerald-400 mt-0.5">✓</span> {r}
                    </li>
                  ))}
                </ul>
              </section>
            </article>

            {/* === Bottom actions === */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={markComplete}
                className={`flex-1 sm:flex-none px-6 py-3.5 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
                  isCompleted
                    ? "bg-emerald-400/20 border border-emerald-400/40 text-emerald-200"
                    : "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.01]"
                }`}
              >
                {isCompleted ? "✓ Leçon terminée" : "Marquer comme terminée"}
              </button>

              <div className="flex items-center gap-2 sm:ml-auto">
                <button
                  onClick={() => goToDay(day - 1)}
                  disabled={day === 1}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5"
                >
                  ← Précédent
                </button>
                <button
                  onClick={() => goToDay(day + 1)}
                  disabled={day === course.lessons.length}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white text-sm font-bold shadow-lg shadow-violet-500/30 hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                >
                  {day === course.lessons.length ? "🏆 Terminer le cours" : "Suivant →"}
                </button>
              </div>
            </div>

            {/* Final celebration */}
            {progress === 100 && (
              <div className="mt-8 text-center bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-400/30 rounded-2xl p-8">
                <div className="text-5xl mb-3">🏆</div>
                <h3 className="text-2xl font-bold text-white mb-2">Bravo, cours terminé !</h3>
                <p className="text-white/70 max-w-md mx-auto">
                  Vous avez complété <strong className="text-emerald-300">{course.title}</strong>.
                  Découvrez d'autres cours pour continuer à progresser.
                </p>
                <button
                  onClick={onBack}
                  className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white px-6 py-3 rounded-full font-bold"
                >
                  Découvrir d'autres cours →
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Code block with copy button
   ============================================================ */

function CodeBlock({
  language,
  snippet,
  filename,
}: {
  language: string;
  snippet: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-white/10 bg-bg-900/80">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-bg-700/40">
        <div className="flex items-center gap-2 text-xs text-white/55">
          <span className="font-mono uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded bg-white/10">
            {language}
          </span>
          {filename && <span className="font-mono">{filename}</span>}
        </div>
        <button
          onClick={copy}
          className="text-[10px] uppercase tracking-wider text-white/55 hover:text-cyan-300 transition flex items-center gap-1"
        >
          {copied ? "✓ Copié" : "⧉ Copier"}
        </button>
      </div>
      <pre className="p-4 text-sm font-mono text-white/90 overflow-x-auto leading-relaxed">
        <code>{snippet}</code>
      </pre>
    </div>
  );
}
