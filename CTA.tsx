import { ReactNode, useEffect, useState } from "react";
import { oauthSignIn, OAuthProvider, PROVIDER_DEFAULTS } from "../../lib/auth";
import { useToast } from "../../hooks/useToast";

interface Props {
  provider: OAuthProvider | null;
  onClose: () => void;
  onSuccess: () => void;
}

const PROVIDER_META: Record<OAuthProvider, {
  label: string;
  brandColor: string;
  textOnBrand: string;
  logo: ReactNode;
  title: string;
  subtitle: string;
}> = {
  google: {
    label: "Google",
    brandColor: "#fff",
    textOnBrand: "#3c4043",
    title: "Se connecter",
    subtitle: "Pour continuer vers CodeCraft Studio",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.2-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.2 5.2C40.9 35.6 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </svg>
    ),
  },
  github: {
    label: "GitHub",
    brandColor: "#24292e",
    textOnBrand: "#fff",
    title: "Sign in to GitHub",
    subtitle: "Authoriser CodeCraft Studio",
    logo: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="#fff">
        <path d="M12 .3a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .3" />
      </svg>
    ),
  },
  apple: {
    label: "Apple",
    brandColor: "#000",
    textOnBrand: "#fff",
    title: "Connectez-vous avec votre identifiant Apple",
    subtitle: "Pour utiliser CodeCraft Studio",
    logo: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="#fff">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25" />
      </svg>
    ),
  },
};

export default function OAuthPopup({ provider, onClose, onSuccess }: Props) {
  const [step, setStep] = useState<"email" | "consent" | "loading">("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { push } = useToast();

  useEffect(() => {
    if (provider) {
      setStep("email");
      setEmail("");
      setName("");
      setError(null);
    }
  }, [provider]);

  useEffect(() => {
    if (!provider) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [provider, onClose]);

  if (!provider) return null;

  const meta = PROVIDER_META[provider];
  const defaults = PROVIDER_DEFAULTS[provider];

  function handleNext(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email.includes("@") || email.length < 5) {
      setError("Adresse email invalide");
      return;
    }
    setStep("consent");
  }

  async function handleConsent() {
    if (!provider) return;
    setStep("loading");
    // Small delay to simulate OAuth roundtrip
    await new Promise((r) => setTimeout(r, 900));
    const res = await oauthSignIn(provider, { email, name: name || undefined });
    if (res.ok) {
      push("success", res.created
        ? `Compte ${meta.label} créé · Bienvenue ${res.user.name} 🎉`
        : `Connecté via ${meta.label} · Heureux de vous revoir ${res.user.name} 👋`
      );
      onSuccess();
    } else {
      setError(res.error);
      setStep("consent");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md fade-up"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ color: "#333" }}
      >
        {/* Browser-like top bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 border-b border-gray-200">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 mx-3">
            <div className="text-[11px] font-mono bg-white border border-gray-200 rounded-full px-3 py-1 text-gray-500 truncate">
              🔒 accounts.{provider}.com/signin
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-lg leading-none"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {/* Provider header */}
        <div
          className="px-6 pt-8 pb-6 text-center"
          style={{ background: meta.brandColor, color: meta.textOnBrand }}
        >
          <div className="flex justify-center mb-4">{meta.logo}</div>
          <h3 className="text-lg font-semibold" style={{ color: meta.textOnBrand }}>
            {meta.title}
          </h3>
          <p className="text-sm mt-1" style={{ color: meta.textOnBrand, opacity: 0.7 }}>
            {meta.subtitle}
          </p>
        </div>

        {/* Step body */}
        <div className="p-6 bg-white">
          {step === "email" && (
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Adresse email {meta.label}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                  placeholder={`vous@${defaults.domain}`}
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Nom affiché <span className="text-gray-400">(optionnel)</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm text-gray-600 hover:text-gray-900 px-3 py-2"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg font-medium text-sm text-white transition-opacity hover:opacity-90"
                  style={{ background: provider === "google" ? "#1a73e8" : provider === "github" ? "#24292e" : "#000" }}
                >
                  Suivant
                </button>
              </div>

              <div className="pt-3 border-t border-gray-100 text-center">
                <p className="text-[11px] text-gray-500">
                  💡 Astuce : tapez n'importe quel email — un compte sera créé automatiquement
                </p>
              </div>
            </form>
          )}

          {step === "consent" && (
            <div>
              {/* Account chip */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg mb-5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{
                    background: provider === "google" ? "#1a73e8" : provider === "github" ? "#24292e" : "#000",
                  }}
                >
                  {(name || email).slice(0, 1).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  {name && <div className="text-sm font-medium text-gray-900 truncate">{name}</div>}
                  <div className="text-xs text-gray-500 truncate">{email}</div>
                </div>
              </div>

              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                CodeCraft Studio souhaite accéder à votre compte {meta.label}
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>Voir votre adresse email <strong className="text-gray-800">{email}</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>Voir votre nom et photo de profil</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>Créer votre compte CodeCraft Studio automatiquement</span>
                </li>
              </ul>

              <p className="text-[11px] text-gray-500 mb-5 leading-relaxed">
                En cliquant sur "Autoriser", vous acceptez que CodeCraft Studio utilise ces
                informations conformément à sa politique de confidentialité. Vous pouvez
                révoquer l'accès à tout moment depuis votre compte {meta.label}.
              </p>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded mb-4">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setStep("email")}
                  className="text-sm text-gray-600 hover:text-gray-900 px-3 py-2"
                >
                  Retour
                </button>
                <button
                  onClick={handleConsent}
                  className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white transition-opacity hover:opacity-90"
                  style={{ background: provider === "google" ? "#1a73e8" : provider === "github" ? "#24292e" : "#000" }}
                >
                  Autoriser
                </button>
              </div>
            </div>
          )}

          {step === "loading" && (
            <div className="py-10 flex flex-col items-center gap-4">
              <svg
                className="animate-spin text-gray-400"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" opacity="0.25" />
                <path d="M22 12a10 10 0 01-10 10" />
              </svg>
              <p className="text-sm text-gray-600">Authentification via {meta.label}...</p>
            </div>
          )}
        </div>

        {/* Footer with provider branding */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-[10px] text-gray-500">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Connexion sécurisée
          </div>
          <div>
            <span className="opacity-60">via</span>{" "}
            <strong>{meta.label}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
