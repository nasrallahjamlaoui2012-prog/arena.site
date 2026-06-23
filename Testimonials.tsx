const TAGS = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Vue.js", "Next.js",
  "Node.js", "Python", "PHP", "Laravel", "Django", "MongoDB", "PostgreSQL",
  "Tailwind", "Figma", "AWS", "Docker", "GraphQL", "Stripe",
];

export default function Marquee() {
  const items = [...TAGS, ...TAGS];
  return (
    <section className="relative z-10 py-12 border-y border-white/5 bg-bg-900/40 backdrop-blur-sm overflow-hidden">
      <div className="text-center mb-6 text-xs uppercase tracking-[0.3em] text-white/40">
        Notre stack technique
      </div>
      <div className="marquee-track gap-6">
        {items.map((t, i) => (
          <div
            key={i}
            className="shrink-0 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-mono whitespace-nowrap"
          >
            {t}
          </div>
        ))}
      </div>
    </section>
  );
}
