export default function CTA() {
  return (
    <section className="relative z-10 py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 via-violet-500/10 to-fuchsia-500/10 p-10 lg:p-16 text-center">
          {/* Decorative orbs */}
          <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-fuchsia-500/20 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cyan-300 mb-5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20">
              <span className="text-base">✨</span>
              Prêt à démarrer ?
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
              Votre projet web mérite{" "}
              <span className="gradient-text">l'excellence</span>
            </h2>
            <p className="text-white/65 max-w-2xl mx-auto mb-8 text-lg">
              Premier rendez-vous gratuit, devis détaillé sous 48h. Pas
              d'engagement, juste de bons conseils.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-violet-500/40 hover:shadow-violet-500/60 hover:scale-105 transition-all"
              >
                Démarrer mon projet
                <span>→</span>
              </a>
              <a
                href="mailto:hello@codecraft.studio"
                className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/15 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all"
              >
                hello@codecraft.studio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
