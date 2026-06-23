interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionTitle({ eyebrow, title, highlight, subtitle, center = true }: Props) {
  return (
    <div className={`max-w-3xl mb-16 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cyan-300 mb-4 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20`}>
          <span className="h-1 w-1 rounded-full bg-cyan-400 animate-pulse" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg text-white/65 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
