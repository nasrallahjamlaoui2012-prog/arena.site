import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";

export default function UserMenu() {
  const { user, isAuthed, openAuth, logOut } = useAuth();
  const { push } = useToast();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  if (!isAuthed || !user) {
    // === Logged out state ===
    return (
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={() => openAuth("login")}
          className="hidden sm:inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          Connexion
        </button>
        <button
          onClick={() => openAuth("signup")}
          className="bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 transition-all"
        >
          S'inscrire
        </button>
      </div>
    );
  }

  // === Logged in state ===
  function handleLogout() {
    logOut();
    setOpen(false);
    push("info", "Vous êtes déconnecté. À bientôt 👋");
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition group"
      >
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${user.avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
          {user.avatar}
        </div>
        <div className="hidden sm:block text-left leading-tight">
          <div className="text-xs text-white/90 font-medium">{user.name.split(" ")[0]}</div>
          <div className="text-[10px] text-white/45">Connecté</div>
        </div>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`text-white/50 transition ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-72 bg-bg-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 fade-up">
          {/* User card */}
          <div className="relative p-4 bg-gradient-to-br from-cyan-400/10 via-violet-500/10 to-fuchsia-500/10 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${user.avatarColor} flex items-center justify-center text-white font-bold shadow-lg shrink-0`}>
                {user.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-white truncate">{user.name}</div>
                <div className="text-xs text-white/55 truncate">{user.email}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              Session active
            </div>
          </div>

          {/* Menu items */}
          <nav className="p-2 space-y-0.5">
            <MenuItem
              icon="🎓"
              label="Mes cours"
              hint="Suivi des 7 jours gratuits"
              onClick={() => { setOpen(false); document.getElementById("cours")?.scrollIntoView({ behavior: "smooth" }); }}
            />
            <MenuItem
              icon="💼"
              label="Mes demandes"
              hint="Devis et projets en cours"
              onClick={() => { setOpen(false); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
            />
            <MenuItem
              icon="⚙️"
              label="Paramètres"
              onClick={() => { setOpen(false); push("info", "Paramètres bientôt disponibles"); }}
            />
            <div className="my-1 border-t border-white/5" />
            <MenuItem
              icon="🚪"
              label="Se déconnecter"
              danger
              onClick={handleLogout}
            />
          </nav>

          <div className="px-4 py-3 border-t border-white/5 text-[10px] text-white/35 text-center">
            Membre depuis le {new Date(user.createdAt).toLocaleDateString("fr-FR", { dateStyle: "long" })}
          </div>
        </div>
      )}
    </div>
  );
}

function MenuItem({
  icon,
  label,
  hint,
  danger,
  onClick,
}: {
  icon: string;
  label: string;
  hint?: string;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition ${
        danger
          ? "text-red-300 hover:bg-red-500/10"
          : "text-white/85 hover:bg-white/5"
      }`}
    >
      <span className="text-lg w-6 text-center">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium">{label}</div>
        {hint && <div className="text-[10px] text-white/40">{hint}</div>}
      </div>
    </button>
  );
}
