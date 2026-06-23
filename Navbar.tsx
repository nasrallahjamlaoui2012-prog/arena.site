import { useEffect, useState } from "react";
import Modal from "../ui/Modal";
import { logIn, oauthSignIn, signUp, OAuthProvider } from "../../lib/auth";
import { useToast } from "../../hooks/useToast";
import OAuthPopup from "./OAuthPopup";

type Mode = "login" | "signup";

interface Props {
  open: boolean;
  initialMode: Mode;
  onClose: () => void;
}

export default function AuthModal({ open, initialMode, onClose }: Props) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPwd, setShowPwd] = useState(false);
  const [oauthProvider, setOauthProvider] = useState<OAuthProvider | null>(null);
  const [gmailName, setGmailName] = useState("");
  const [gmailEmail, setGmailEmail] = useState("");
  const [gmailLoading, setGmailLoading] = useState(false);
  const { push } = useToast();

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError(null);
    }
  }, [open, initialMode]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    const name = String(data.get("name") || "");

    const res =
      mode === "signup"
        ? await signUp({ name, email, password })
        : await logIn({ email, password });

    setLoading(false);
    if (res.ok) {
      push("success", mode === "signup" ? `Bienvenue ${res.user.name} 🎉` : `Heureux de vous revoir ${res.user.name} 👋`);
      onClose();
    } else {
      setError(res.error);
    }
  }

  async function handleGmailQuickSignUp() {
    setError(null);
    const email = gmailEmail.trim().toLowerCase();
    const name = gmailName.trim();

    if (!email.endsWith("@gmail.com") && !email.endsWith("@googlemail.com")) {
      setError("Veuillez saisir une adresse Gmail valide, par exemple nom@gmail.com");
      return;
    }

    setGmailLoading(true);
    const res = await oauthSignIn("google", { email, name: name || undefined });
    setGmailLoading(false);

    if (res.ok) {
      push(
        "success",
        res.created
          ? `Compte Gmail enregistre · Bienvenue ${res.user.name} 🎉`
          : `Connecte avec Gmail · Heureux de vous revoir ${res.user.name} 👋`
      );
      onClose();
    } else {
      setError(res.error);
    }
  }

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-md">
      {/* Header */}
      <div className="-m-6 mb-0 relative overflow-hidden">
        <div className="relative h-32 bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 p-6 flex items-end">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.25),transparent_60%)]" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition flex items-center justify-center"
            aria-label="Fermer"
          >
            ✕
          </button>
          <div className="relative">
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/85 mb-1">
              CodeCraft Studio
            </div>
            <h3 className="text-2xl font-bold text-white">
              {mode === "signup" ? "Créer un compte" : "Bon retour parmi nous"}
            </h3>
          </div>
        </div>
      </div>

      <div className="pt-6">
        {/* Mode switcher */}
        <div className="flex gap-2 mb-7 p-1.5 bg-white/5 rounded-full border border-white/10">
          <button
            type="button"
            onClick={() => { setMode("login"); setError(null); }}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition ${
              mode === "login" ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white" : "text-white/60"
            }`}
          >
            Connexion
          </button>
          <button
            type="button"
            onClick={() => { setMode("signup"); setError(null); }}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition ${
              mode === "signup" ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white" : "text-white/60"
            }`}
          >
            Inscription
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="rounded-2xl border border-cyan-400/25 bg-cyan-400/5 p-4">
              <div className="mb-3 flex items-center gap-2">
                <GoogleMark />
                <div>
                  <div className="text-sm font-bold text-white">Inscription rapide avec Gmail</div>
                  <div className="text-[11px] text-white/45">
                    Enregistrez directement votre compte Gmail, sans mot de passe local.
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={gmailName}
                  onChange={(e) => setGmailName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-cyan-400/50"
                />
                <input
                  type="email"
                  value={gmailEmail}
                  onChange={(e) => setGmailEmail(e.target.value)}
                  placeholder="nom@gmail.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-cyan-400/50"
                />
              </div>

              <button
                type="button"
                onClick={handleGmailQuickSignUp}
                disabled={gmailLoading}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-gray-900 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {gmailLoading ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" opacity="0.25" />
                      <path d="M22 12a10 10 0 01-10 10" />
                    </svg>
                    Enregistrement Gmail...
                  </>
                ) : (
                  <>
                    <GoogleMark small />
                    Enregistrer mon compte Gmail
                  </>
                )}
              </button>
            </div>
          )}

          {mode === "signup" && (
            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-bg-800 px-3 text-xs uppercase tracking-wider text-white/40">
                  ou inscription email classique
                </span>
              </div>
            </div>
          )}

          {mode === "signup" && (
            <Field label="Nom complet" name="name" required placeholder="Marie Dupont" />
          )}
          <Field
            label="Email"
            name="email"
            type="email"
            required
            placeholder="vous@email.com"
            defaultValue={mode === "login" ? "" : ""}
          />
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/55 mb-2">
              Mot de passe
            </label>
            <div className="relative">
              <input
                name="password"
                type={showPwd ? "text" : "password"}
                required
                minLength={6}
                placeholder={mode === "signup" ? "Min. 6 caractères" : "••••••"}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder-white/35 focus:outline-none focus:border-cyan-400/50 transition"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-sm"
                tabIndex={-1}
              >
                {showPwd ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/15 border border-red-400/40 text-red-200 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {mode === "signup" && (
            <label className="flex items-start gap-3 text-xs text-white/55">
              <input type="checkbox" required className="mt-0.5 accent-violet-500" />
              <span>
                J'accepte les{" "}
                <a href="#" className="text-cyan-300 hover:underline">CGU</a> et la{" "}
                <a href="#" className="text-cyan-300 hover:underline">politique de confidentialité</a>.
              </span>
            </label>
          )}

          {mode === "login" && (
            <div className="flex justify-end -mt-2">
              <button
                type="button"
                onClick={() => push("info", "Lien de réinitialisation envoyé (démo)")}
                className="text-xs text-cyan-300 hover:underline"
              >
                Mot de passe oublié ?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.01] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" opacity="0.25" />
                  <path d="M22 12a10 10 0 01-10 10" />
                </svg>
                {mode === "signup" ? "Création du compte..." : "Connexion..."}
              </>
            ) : (
              <>
                {mode === "signup" ? "Créer mon compte gratuitement" : "Se connecter"}
                <span>→</span>
              </>
            )}
          </button>

          {/* OAuth (visual only for now) */}
          <div className="relative my-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-bg-800 px-3 text-xs text-white/40 uppercase tracking-wider">
                ou continuer avec
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <OAuthButton provider="google" onClick={() => setOauthProvider("google")} />
            <OAuthButton provider="github" onClick={() => setOauthProvider("github")} />
            <OAuthButton provider="apple"  onClick={() => setOauthProvider("apple")} />
          </div>

          {/* Demo helper */}
          <div className="mt-4 text-center text-[11px] text-white/40">
            🔑 Compte démo : <span className="font-mono text-cyan-300">demo@codecraft.studio</span> / <span className="font-mono text-cyan-300">demo123</span>
          </div>
        </form>
      </div>

      {/* OAuth popup overlay */}
      <OAuthPopup
        provider={oauthProvider}
        onClose={() => setOauthProvider(null)}
        onSuccess={() => {
          setOauthProvider(null);
          onClose();
        }}
      />
    </Modal>
  );
}

function GoogleMark({ small = false }: { small?: boolean }) {
  const size = small ? 18 : 22;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className="shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.2-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.2 5.2C40.9 35.6 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/* OAuth button with real provider branding */
function OAuthButton({ provider, onClick }: { provider: OAuthProvider; onClick: () => void }) {
  const labels = { google: "Google", github: "GitHub", apple: "Apple" };
  const logos: Record<OAuthProvider, React.ReactNode> = {
    google: (
      <svg width="16" height="16" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.2-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.2 5.2C40.9 35.6 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </svg>
    ),
    github: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .3a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .3" />
      </svg>
    ),
    apple: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25" />
      </svg>
    ),
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-medium hover:bg-white/10 hover:border-white/25 transition flex items-center justify-center gap-1.5"
      title={`Continuer avec ${labels[provider]}`}
    >
      {logos[provider]}
      <span className="hidden sm:inline">{labels[provider]}</span>
    </button>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = true,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-wider text-white/55 mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/35 focus:outline-none focus:border-cyan-400/50 transition"
      />
    </div>
  );
}
