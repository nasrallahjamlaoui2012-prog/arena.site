import { useEffect, useState } from "react";
import UserMenu from "../auth/UserMenu";

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#services", label: "Services" },
  { href: "#developpement", label: "Dev", badge: "PRO" },
  { href: "#vscode", label: "VS Code" },
  { href: "#youtube", label: "YouTube" },
  { href: "#tutoriels", label: "Tutoriels", badge: "INTERACTIF" },
  { href: "#cours", label: "Cours" },
  { href: "#langages", label: "Langages" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#admin", label: "Admin" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-bg-900/85 backdrop-blur-xl border-b border-white/5"
          : "bg-bg-900/20 backdrop-blur-sm"
      }`}
    >
      <CreditBar />

      <div className={`mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
        <a href="#accueil" className="flex items-center gap-2.5 group">
          <Logo />
          <div className="leading-none">
            <div className="font-bold text-white text-lg tracking-tight">
              CodeCraft<span className="gradient-text">Studio</span>
            </div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-white/40 mt-0.5">
              Web Development
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-2 py-1.5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-4 py-2 text-sm text-white/70 hover:text-white rounded-full transition-colors hover:bg-white/5 flex items-center gap-1.5"
            >
              {l.label}
              {l.badge && (
                <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-emerald-950">
                  {l.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5 pl-4">
          <UserMenu />
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <UserMenu />
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-white"
            aria-label="Menu"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-[600px] mt-4" : "max-h-0"}`}>
        <nav className="mx-6 bg-bg-800/95 border border-white/10 rounded-2xl p-4 flex flex-col">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg flex items-center gap-2"
            >
              {l.label}
              {l.badge && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-emerald-950">
                  {l.badge}
                </span>
              )}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 text-center bg-white/5 border border-white/10 text-white py-3 rounded-lg font-semibold"
          >
            Devis gratuit
          </a>
        </nav>
      </div>
    </header>
  );
}

function CreditBar() {
  return (
    <div className="border-b border-white/5 bg-black/25 backdrop-blur-md">
      <div className="mx-auto flex h-7 max-w-7xl items-center justify-between gap-3 px-6 text-[10px] uppercase tracking-[0.22em] text-white/45 lg:px-10">
        <div className="truncate">
          Crédit : <span className="text-cyan-300">CodeCraft Studio</span> · Design, développement & formation
        </div>
        <div className="hidden items-center gap-4 sm:flex">
          <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition">
            Photos Pexels
          </a>
          <a href="https://code.visualstudio.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition">
            VS Code
          </a>
          <span className="text-emerald-300">Projet 2026</span>
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:scale-110 transition-transform">
      <span className="font-mono font-bold text-white text-sm">{"</>"}</span>
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 blur-md opacity-50 -z-10" />
    </div>
  );
}
