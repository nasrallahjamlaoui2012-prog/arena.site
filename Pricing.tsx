import { useEffect, useState } from "react";
import { COURSES, COURSE_CATEGORIES, type Course } from "../../data/courses";
import SectionTitle from "../ui/SectionTitle";
import Modal from "../ui/Modal";
import { useToast } from "../../hooks/useToast";
import { useAuth } from "../../hooks/useAuth";

const ENROLL_KEY = "codecraft_enrollments";

type Enrollment = {
  id: string;
  courseId: string;
  email: string;
  name: string;
  startDate: string;
  completed: number[]; // days completed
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

export default function Courses() {
  const [cat, setCat] = useState<string>("all");
  const [openCourse, setOpenCourse] = useState<Course | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    setEnrollments(getEnrollments());
  }, []);

  const filtered = cat === "all" ? COURSES : COURSES.filter((c) => c.category === cat);

  function isEnrolled(courseId: string) {
    return enrollments.some((e) => e.courseId === courseId);
  }

  function refreshEnrollments() {
    setEnrollments(getEnrollments());
  }

  return (
    <section id="cours" className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Special banner */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-emerald-400/30 bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 p-5 lg:p-6 backdrop-blur-md text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.15),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.15),transparent_50%)]" />
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-200 font-semibold text-xs uppercase tracking-wider">
                <span className="text-base">🎁</span> 100% Gratuit
              </span>
              <span className="text-white/90">
                <strong className="text-white">7 jours d'essai offerts</strong> sur tous nos cours · sans carte bancaire
              </span>
            </div>
          </div>
        </div>

        <SectionTitle
          eyebrow="Apprentissage"
          title="Devenez développeur en"
          highlight="7 jours"
          subtitle="Des cours variés, structurés et 100% pratiques. Une nouvelle leçon chaque jour, un projet concret à la clé."
        />

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {COURSE_CATEGORIES.map((c) => (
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
              <span className="text-xs text-white/40 ml-1">
                {c.id === "all" ? COURSES.length : COURSES.filter((co) => co.category === c.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, i) => {
            const enrolled = isEnrolled(course.id);
            return (
              <div
                key={course.id}
                className="group relative bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition-all tilt-card flex flex-col"
                style={{ animation: `fadeUp 0.5s ease-out ${i * 60}ms both` }}
              >
                {/* Visual header - REAL CODE PHOTO */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Color overlay matching course's brand */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-50 mix-blend-multiply`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />

                  {/* Bottom info row */}
                  <div className="relative h-full flex items-end p-4">
                    <div className="flex items-end justify-between w-full gap-3">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shadow-xl backdrop-blur-md border border-white/30"
                        style={{ background: `${course.color}40` }}
                      >
                        {course.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] uppercase tracking-[0.25em] text-white/90 font-semibold drop-shadow mb-0.5">
                          {course.language}
                        </div>
                        <div className="text-white/85 text-xs drop-shadow">{course.duration}</div>
                      </div>
                    </div>
                  </div>

                  {/* Level badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] uppercase tracking-wider font-semibold border border-white/20">
                    {course.level}
                  </div>
                  {/* Free badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-400/95 text-emerald-950 text-[10px] uppercase tracking-wider font-bold flex items-center gap-1 shadow-lg">
                    {course.provider.freeType}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-white text-lg leading-tight mb-1 group-hover:text-cyan-300 transition">
                    {course.title}
                  </h3>
                  <p className="text-sm text-white/55 mb-4">{course.subtitle}</p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 text-xs text-white/60 mb-4">
                    <span className="flex items-center gap-1">
                      <span className="text-yellow-400">★</span>
                      <strong className="text-white">{course.rating}</strong>
                      <span>({course.reviews.toLocaleString()})</span>
                    </span>
                    <span>•</span>
                    <span>{course.students.toLocaleString()} élèves</span>
                  </div>

                  {/* Instructor + Provider */}
                  <div className="flex items-center gap-2.5 mb-3 pb-3 border-b border-white/5">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${course.instructor.avatarColor} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                      {course.instructor.avatar}
                    </div>
                    <div className="text-xs min-w-0 flex-1">
                      <div className="text-white font-medium truncate">{course.instructor.name}</div>
                      <div className="text-white/40 truncate">{course.instructor.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-5 text-[11px]">
                    <span className="text-white/40">Plateforme :</span>
                    <a
                      href={course.provider.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-semibold text-cyan-300 hover:text-cyan-200 hover:underline truncate"
                    >
                      {course.provider.name} ↗
                    </a>
                  </div>

                  {/* Price + CTA */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-bold text-emerald-400">
                            {course.originalPrice === 0 ? "Gratuit" : "Essai gratuit"}
                          </span>
                          {course.originalPrice > 0 && (
                            <span className="text-xs text-white/40 line-through">
                              {course.originalPrice}€
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-white/45">
                          {course.originalPrice === 0 ? "Accès permanent" : "7 jours, puis abonnement"}
                        </div>
                      </div>
                      {enrolled && (
                        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300">
                          ✓ Inscrit
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => setOpenCourse(course)}
                      className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                        enrolled
                          ? "bg-white/5 border border-white/15 text-white hover:bg-white/10"
                          : "bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.02]"
                      }`}
                    >
                      {enrolled ? "Reprendre →" : "Voir le cours →"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center mt-12 text-sm text-white/50">
          Plus de <strong className="text-cyan-300">{COURSES.reduce((s, c) => s + c.students, 0).toLocaleString()}</strong> élèves
          nous font déjà confiance
        </p>
      </div>

      {/* Modal détaillée */}
      <CourseModal
        course={openCourse}
        enrollments={enrollments}
        onClose={() => setOpenCourse(null)}
        onChanged={refreshEnrollments}
      />
    </section>
  );
}

/* ============================================================
   Course modal (detail + 7-day curriculum + enrollment)
   ============================================================ */

function CourseModal({
  course,
  enrollments,
  onClose,
  onChanged,
}: {
  course: Course | null;
  enrollments: Enrollment[];
  onClose: () => void;
  onChanged: () => void;
}) {
  const [tab, setTab] = useState<"overview" | "program">("overview");
  const [showForm, setShowForm] = useState(false);
  const { push } = useToast();

  if (!course) return null;

  const existing = enrollments.find((e) => e.courseId === course.id);
  const completed = existing?.completed || [];
  const progress = (completed.length / course.lessons.length) * 100;

  function handleEnroll(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!course) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!name || !email.includes("@")) {
      push("error", "Nom et email valides requis");
      return;
    }
    const list = getEnrollments();
    list.unshift({
      id: crypto.randomUUID(),
      courseId: course.id,
      name,
      email,
      startDate: new Date().toISOString(),
      completed: [],
    });
    saveEnrollments(list);
    onChanged();
    push("success", `Inscription confirmée pour "${course.title}" 🎉`);
    setShowForm(false);
    setTab("program");
  }

  function toggleLesson(day: number) {
    if (!course || !existing) return;
    const list = getEnrollments();
    const idx = list.findIndex((e) => e.id === existing.id);
    if (idx < 0) return;
    const set = new Set(list[idx].completed);
    if (set.has(day)) {
      set.delete(day);
    } else {
      set.add(day);
      push("success", `Jour ${day} terminé ! 🚀`);
    }
    list[idx].completed = Array.from(set).sort((a, b) => a - b);
    saveEnrollments(list);
    onChanged();
  }

  function handleUnenroll() {
    if (!course || !existing) return;
    if (!confirm("Annuler votre inscription à ce cours ?")) return;
    const list = getEnrollments().filter((e) => e.id !== existing.id);
    saveEnrollments(list);
    onChanged();
    push("info", "Inscription annulée");
  }

  return (
    <Modal open={!!course} onClose={onClose} maxWidth="max-w-3xl">
      {/* Header - real photo background */}
      <div className="-m-6 mb-0 relative overflow-hidden">
        <div className="relative h-48 overflow-hidden">
          <img
            src={course.image}
            alt={course.imageAlt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-55 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-800 via-black/30 to-black/40" />

          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition flex items-center justify-center z-10"
            aria-label="Fermer"
          >
            ✕
          </button>
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] uppercase tracking-wider border border-white/20 z-10">
            <span>🏛️</span> {course.provider.name}
          </div>
          <div className="relative h-full flex items-end p-6 z-10">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-xl backdrop-blur-md border border-white/30 shrink-0"
                style={{ background: `${course.color}40` }}
              >
                {course.icon}
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-white/85 mb-1 drop-shadow">
                  {course.language} · {course.level}
                </div>
                <h3 className="text-2xl font-bold text-white leading-tight drop-shadow-lg">{course.title}</h3>
                <div className="text-white/90 text-sm mt-1 drop-shadow">{course.subtitle}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Meta bar */}
        <div className="grid grid-cols-4 bg-bg-700/50 border-y border-white/5 divide-x divide-white/5">
          <Meta value={course.duration} label="Durée" />
          <Meta value={`★ ${course.rating}`} label={`${(course.reviews / 1000).toFixed(1)}k avis`} />
          <Meta value={course.students >= 1_000_000 ? `${(course.students / 1_000_000).toFixed(1)}M` : `${Math.round(course.students / 1000)}k`} label="Élèves" />
          <Meta value={course.provider.freeType} label="Accès" highlight />
        </div>
      </div>

      <div className="pt-6">
        {/* Tabs */}
        <div className="flex gap-1 mb-5 p-1 bg-white/5 rounded-full inline-flex">
          <button
            onClick={() => setTab("overview")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              tab === "overview" ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white" : "text-white/60"
            }`}
          >
            Présentation
          </button>
          <button
            onClick={() => setTab("program")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition flex items-center gap-1.5 ${
              tab === "program" ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white" : "text-white/60"
            }`}
          >
            Programme 7j
            {existing && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300">
                {completed.length}/{course.lessons.length}
              </span>
            )}
          </button>
        </div>

        {tab === "overview" ? (
          <div className="space-y-5">
            <p className="text-white/75 leading-relaxed">{course.description}</p>

            {/* Instructor card */}
            <div className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${course.instructor.avatarColor} flex items-center justify-center text-white font-bold`}>
                {course.instructor.avatar}
              </div>
              <div className="text-sm">
                <div className="font-semibold text-white">{course.instructor.name}</div>
                <div className="text-white/55 text-xs">{course.instructor.role}</div>
              </div>
              <div className="ml-auto text-xs text-cyan-300">Instructeur</div>
            </div>

            {/* What you'll learn */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-cyan-300 mb-3">Vous apprendrez à</h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {course.whatYouLearn.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/80">
                    <span className="text-emerald-400 mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {course.tags.map((t) => (
                <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/75">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {/* If enrolled : progress */}
            {existing && (
              <div className="mb-5 p-4 bg-emerald-400/10 border border-emerald-400/20 rounded-xl">
                <div className="flex items-center justify-between mb-2 text-sm">
                  <span className="text-emerald-200 font-semibold">
                    Votre progression
                  </span>
                  <span className="text-white">{completed.length}/{course.lessons.length} jours</span>
                </div>
                <div className="h-2 bg-bg-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                {progress === 100 && (
                  <p className="text-emerald-300 text-xs mt-2">🏆 Bravo, cours terminé !</p>
                )}
              </div>
            )}

            {/* Lessons list */}
            <ul className="space-y-2">
              {course.lessons.map((lesson) => {
                const done = completed.includes(lesson.day);
                return (
                  <li
                    key={lesson.day}
                    className={`flex gap-3 p-3 rounded-xl border transition ${
                      done
                        ? "bg-emerald-400/5 border-emerald-400/20"
                        : "bg-white/[0.03] border-white/10"
                    }`}
                  >
                    {/* Day bubble + check button */}
                    <button
                      onClick={() => existing && toggleLesson(lesson.day)}
                      disabled={!existing}
                      className={`shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center transition ${
                        done
                          ? "bg-gradient-to-br from-emerald-400 to-cyan-500 text-white shadow-lg"
                          : existing
                          ? "bg-white/5 border border-white/15 text-white hover:bg-gradient-to-br hover:from-cyan-400 hover:to-violet-500"
                          : "bg-white/5 border border-white/10 text-white/50 cursor-not-allowed"
                      }`}
                      title={existing ? (done ? "Marquer comme non terminé" : "Marquer comme terminé") : "Inscrivez-vous pour suivre"}
                    >
                      {done ? (
                        <span className="text-xl">✓</span>
                      ) : (
                        <>
                          <span className="text-[8px] uppercase opacity-70">Jour</span>
                          <span className="text-sm font-bold leading-none">{lesson.day}</span>
                        </>
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h5 className={`font-semibold text-sm ${done ? "text-white/60 line-through" : "text-white"}`}>
                          {lesson.title}
                        </h5>
                        <span className="text-[10px] text-white/45 shrink-0">⏱ {lesson.duration}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1 items-center">
                        {lesson.topics.map((t) => (
                          <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/55">
                            {t}
                          </span>
                        ))}
                        <button
                          onClick={() => {
                            onClose();
                            setTimeout(() => {
                              window.location.hash = `#course/${course.id}/day/${lesson.day}`;
                            }, 100);
                          }}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-cyan-400/15 to-violet-500/15 border border-cyan-400/30 text-cyan-300 hover:from-cyan-400/30 hover:to-violet-500/30 transition ml-auto font-semibold"
                        >
                          📖 Voir la leçon →
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Bottom actions */}
        <div className="mt-7 pt-5 border-t border-white/10 space-y-3">
          {/* PRIMARY : open internal course page (our own lessons) */}
          <button
            onClick={() => {
              onClose();
              setTimeout(() => {
                window.location.hash = `#course/${course.id}/day/1`;
              }, 100);
            }}
            className="w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.01] transition flex items-center justify-center gap-2"
          >
            <span>📖</span> Commencer le cours sur CodeCraft
            <span className="text-lg">→</span>
          </button>

          {/* Secondary : optional external reference */}
          <a
            href={course.provider.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 py-2.5 rounded-xl font-medium text-xs transition flex items-center justify-center gap-2"
          >
            🔗 Ressource externe : {course.provider.name} ↗
          </a>

          {existing ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setTab("program")}
                className="flex-1 bg-white/5 border border-white/15 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-white/10 transition"
              >
                {tab === "program" ? "Continuer le suivi" : "Voir mon suivi"}
              </button>
              <button
                onClick={handleUnenroll}
                className="px-5 py-2.5 rounded-xl border border-red-400/30 text-red-300 text-sm hover:bg-red-400/10 transition"
              >
                Retirer
              </button>
            </div>
          ) : showForm ? (
            <EnrollForm onSubmit={handleEnroll} onCancel={() => setShowForm(false)} />
          ) : (
            <button
              onClick={() => setShowForm(true)}
              className="w-full bg-white/5 border border-white/15 text-white py-3 rounded-xl text-sm font-medium hover:bg-white/10 transition flex items-center justify-center gap-2"
            >
              <span>📊</span> Activer le suivi des 7 jours
            </button>
          )}
        </div>
      </div>
    </Modal>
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

/* ============================================================
   Enrollment form — auto-fills if user is logged in,
   otherwise nudges to create an account.
   ============================================================ */

function EnrollForm({
  onSubmit,
  onCancel,
}: {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}) {
  const { user, openAuth } = useAuth();

  return (
    <form onSubmit={onSubmit} className="space-y-3 pt-2">
      {user ? (
        <div className="flex items-center gap-3 p-3 bg-emerald-400/10 border border-emerald-400/20 rounded-xl">
          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${user.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>
            {user.avatar}
          </div>
          <div className="text-xs flex-1">
            <div className="text-white font-medium">Connecté en tant que {user.name}</div>
            <div className="text-white/55">{user.email}</div>
          </div>
          <span className="text-emerald-300 text-[10px] uppercase tracking-wider">Pré-rempli</span>
        </div>
      ) : (
        <div className="flex items-center gap-3 p-3 bg-cyan-400/10 border border-cyan-400/20 rounded-xl text-xs">
          <span className="text-base">💡</span>
          <div className="flex-1">
            <span className="text-white/80">Astuce :</span>{" "}
            <button
              type="button"
              onClick={openAuth.bind(null, "signup")}
              className="text-cyan-300 hover:underline font-medium"
            >
              créez un compte
            </button>{" "}
            pour retrouver tous vos cours.
          </div>
        </div>
      )}

      <div className="text-xs text-white/60">
        Activez le suivi de progression sur les 7 jours :
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          name="name"
          required
          defaultValue={user?.name || ""}
          placeholder="Votre nom"
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/50"
        />
        <input
          name="email"
          type="email"
          required
          defaultValue={user?.email || ""}
          placeholder="votre@email.com"
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/50"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:scale-[1.01] transition"
        >
          ✓ Activer le suivi 7 jours
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-3 rounded-xl border border-white/15 text-white/70 text-sm hover:bg-white/5"
        >
          Annuler
        </button>
      </div>
      <p className="text-[11px] text-white/45 text-center">
        Suivi de progression sauvegardé dans votre navigateur · 100% privé
      </p>
    </form>
  );
}
