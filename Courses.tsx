import { useToast } from "../../hooks/useToast";

export default function Footer() {
  const { push } = useToast();

  function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    if (!email.includes("@")) {
      push("error", "Adresse email invalide");
      return;
    }
    push("success", `Merci ! Vous êtes inscrit avec ${email}`);
    e.currentTarget.reset();
  }

  return (
    <footer className="relative z-10 bg-bg-900 border-t border-white/5 mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <span className="font-mono font-bold text-white text-sm">{"</>"}</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg">
                  CodeCraft<span className="gradient-text">Studio</span>
                </div>
                <div className="text-[9px] uppercase tracking-[0.25em] text-white/40">Web Development</div>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed max-w-md mb-6">
              Studio de création web full-stack. Nous concevons et développons des
              sites et applications sur-mesure avec passion et précision.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2 max-w-md">
              <input
                name="email"
                type="email"
                placeholder="votre@email.com"
                required
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/50 transition"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-cyan-400 to-violet-500 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:scale-105 transition"
              >
                S'abonner
              </button>
            </form>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-4 text-sm">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Accueil", "accueil"],
                ["Services", "services"],
                ["Cours 7j", "cours"],
                ["Langages", "langages"],
                ["Tarifs", "tarifs"],
                ["Contact", "contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={`#${href}`} className="text-white/60 hover:text-cyan-300 transition">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li className="hover:text-cyan-300 cursor-pointer transition">Sites vitrine</li>
              <li className="hover:text-cyan-300 cursor-pointer transition">E-commerce</li>
              <li className="hover:text-cyan-300 cursor-pointer transition">Web apps</li>
              <li className="hover:text-cyan-300 cursor-pointer transition">Applications mobiles</li>
              <li className="hover:text-cyan-300 cursor-pointer transition">SEO & Performance</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✉</span>
                <a href="mailto:hello@codecraft.studio" className="hover:text-cyan-300">
                  hello@codecraft.studio
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">☎</span>
                <a href="tel:+33123456789" className="hover:text-cyan-300">+33 1 23 45 67 89</a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">📍</span>
                <span>12 rue du Code, 75002 Paris</span>
              </li>
            </ul>

            <div className="flex gap-2 mt-5">
              {["GH", "in", "X", "▶"].map((s) => (
                <button
                  key={s}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:bg-gradient-to-br hover:from-cyan-400 hover:to-violet-500 hover:text-white hover:border-transparent transition text-xs font-semibold"
                  aria-label={s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <div>© {new Date().getFullYear()} CodeCraft Studio. Tous droits réservés.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-cyan-300">Mentions légales</a>
            <a href="#" className="hover:text-cyan-300">Confidentialité</a>
            <a href="#" className="hover:text-cyan-300">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
