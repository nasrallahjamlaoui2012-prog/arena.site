import { ReactNode, useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string;
}

export default function Modal({ open, onClose, title, children, maxWidth = "max-w-lg" }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md fade-up"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} bg-bg-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5 pointer-events-none" />
        {title && (
          <div className="relative flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h3 className="font-bold text-white text-lg">{title}</h3>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white text-xl leading-none"
              aria-label="Fermer"
            >
              ✕
            </button>
          </div>
        )}
        <div className="relative p-6">{children}</div>
      </div>
    </div>
  );
}
