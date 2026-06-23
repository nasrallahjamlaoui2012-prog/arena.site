export default function VSCodeTool() {
  return (
    <section id="vscode" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 p-8 lg:p-10">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Programme recommande
              </div>

              <div className="mb-6 flex items-center gap-4">
                <VSCodeLogo />
                <div>
                  <h2 className="text-3xl font-bold text-white sm:text-4xl">
                    Visual Studio Code
                  </h2>
                  <p className="text-white/55">
                    Un editeur de code gratuit, rapide et parfait pour apprendre.
                  </p>
                </div>
              </div>

              <p className="max-w-2xl text-lg leading-relaxed text-white/70">
                VS Code est l'un des meilleurs programmes pour programmer en HTML,
                CSS, JavaScript, Python, PHP, React et beaucoup d'autres langages.
                Il offre l'autocompletion, les extensions, le terminal integre,
                Git, le debug et une interface simple pour les debutants.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://code.visualstudio.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-105 hover:shadow-cyan-500/40"
                >
                  Telecharger VS Code
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a
                  href="https://marketplace.visualstudio.com/VSCode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  Voir les extensions
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-bg-900/70 p-5 shadow-2xl backdrop-blur-md">
              <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 font-mono text-xs text-white/40">extensions.json</span>
              </div>
              <ul className="space-y-3 text-sm text-white/70">
                {[
                  ["Live Server", "Voir votre site HTML/CSS en direct"],
                  ["Prettier", "Formater automatiquement votre code"],
                  ["ESLint", "Detecter les erreurs JavaScript"],
                  ["Python", "Coder et debugger en Python"],
                  ["GitLens", "Comprendre l'historique Git"],
                ].map(([name, text]) => (
                  <li key={name} className="flex gap-3 rounded-xl bg-white/[0.03] p-3">
                    <span className="mt-0.5 text-cyan-300">✓</span>
                    <span>
                      <strong className="text-white">{name}</strong>
                      <span className="block text-xs text-white/45">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VSCodeLogo() {
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#007ACC] shadow-lg shadow-cyan-500/30">
      <svg width="44" height="44" viewBox="0 0 256 256" fill="none" aria-label="Logo Visual Studio Code">
        <path
          d="M191.8 23.9 86.3 119.4 38.2 82.8a8.7 8.7 0 0 0-11.1.5L11.7 97.3a8.8 8.8 0 0 0 0 12.7L53.4 148 11.7 186a8.8 8.8 0 0 0 0 12.7l15.4 14a8.7 8.7 0 0 0 11.1.5l48.1-36.6 105.5 95.5c5.7 5.2 14.8 1.1 14.8-6.6V30.5c0-7.7-9.1-11.8-14.8-6.6Z"
          fill="#fff"
          opacity="0.96"
        />
        <path
          d="M191.8 23.9 86.3 119.4 38.2 82.8a8.7 8.7 0 0 0-11.1.5L11.7 97.3a8.8 8.8 0 0 0 0 12.7L53.4 148 11.7 186a8.8 8.8 0 0 0 0 12.7l15.4 14a8.7 8.7 0 0 0 11.1.5l48.1-36.6 105.5 95.5c5.7 5.2 14.8 1.1 14.8-6.6V30.5c0-7.7-9.1-11.8-14.8-6.6Z"
          fill="#29B6F6"
          opacity="0.35"
        />
        <path
          d="M204.7 44.6 124.5 128l80.2 83.4V44.6Z"
          fill="#0065A9"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}