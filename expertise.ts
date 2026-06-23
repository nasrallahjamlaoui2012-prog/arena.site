import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Retour en haut"
      className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 text-white flex items-center justify-center shadow-lg shadow-violet-500/40 hover:scale-110 hover:shadow-violet-500/60 transition-all ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none translate-y-3"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 12l7-7 7 7M12 19V6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
