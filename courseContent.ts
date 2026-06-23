import { YOUTUBE_CHANNEL, YOUTUBE_LESSONS } from "../../data/youtubeLessons";
import SectionTitle from "../ui/SectionTitle";

export default function YouTubeLessons() {
  return (
    <section id="youtube" className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Lecons video"
          title="Une seule chaine YouTube,"
          highlight="des cours organises"
          subtitle="Nous recommandons une seule chaine francophone pour eviter la dispersion : Grafikart.fr. Retrouvez ici les lecons classees par theme."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          {/* Featured channel / embed */}
          <div className="relative overflow-hidden rounded-3xl border border-red-400/20 bg-gradient-to-br from-red-500/10 via-bg-800 to-violet-500/10">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-red-500/20 blur-3xl" />
            <div className="relative p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-4">
                <YouTubeLogo />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-red-300">Chaine unique</div>
                  <h3 className="text-2xl font-bold text-white">{YOUTUBE_CHANNEL.name}</h3>
                  <p className="text-sm text-white/55">{YOUTUBE_CHANNEL.author}</p>
                </div>
              </div>

              <p className="mb-5 text-white/70 leading-relaxed">{YOUTUBE_CHANNEL.tagline}</p>

              <div className="mb-5 flex flex-wrap gap-2">
                {YOUTUBE_CHANNEL.stats.map((stat) => (
                  <span key={stat} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/65">
                    {stat}
                  </span>
                ))}
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
                <iframe
                  className="aspect-video w-full"
                  src={`https://www.youtube.com/embed/${YOUTUBE_CHANNEL.featuredVideoId}`}
                  title="Video de la chaine Grafikart"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={YOUTUBE_CHANNEL.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition hover:scale-105 hover:bg-red-500"
                >
                  Voir la chaine YouTube
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Lesson list */}
          <div className="space-y-3">
            {YOUTUBE_LESSONS.map((lesson) => (
              <a
                key={lesson.id}
                href={lesson.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-red-400/40 hover:bg-red-500/5"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="mb-1 text-[10px] uppercase tracking-[0.25em] text-red-300">
                      {lesson.topic} · {lesson.level}
                    </div>
                    <h4 className="text-lg font-bold text-white group-hover:text-red-200 transition">{lesson.title}</h4>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-wider text-white/45">
                    {lesson.duration}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white/60">{lesson.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="text-[10px] uppercase tracking-wider text-white/35">Source : {YOUTUBE_CHANNEL.name}</span>
                  <span className="text-xs font-semibold text-red-300 group-hover:text-white transition">Ouvrir les videos →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function YouTubeLogo() {
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-600 shadow-lg shadow-red-500/30">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-label="Logo YouTube">
        <path
          d="M21.6 7.2s-.2-1.7-.9-2.4c-.9-.9-1.9-.9-2.4-1C14.9 3.6 12 3.6 12 3.6h0s-2.9 0-6.3.2c-.5.1-1.5.1-2.4 1-.7.7-.9 2.4-.9 2.4S2.2 9.1 2.2 11v1.8c0 1.9.2 3.8.2 3.8s.2 1.7.9 2.4c.9.9 2.1.9 2.6 1 1.9.2 6.1.2 6.1.2s2.9 0 6.3-.2c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.4.9-2.4s.2-1.9.2-3.8V11c0-1.9-.2-3.8-.2-3.8Z"
          fill="white"
        />
        <path d="m9.9 14.9 5.6-2.9-5.6-2.9v5.8Z" fill="#dc2626" />
      </svg>
    </div>
  );
}