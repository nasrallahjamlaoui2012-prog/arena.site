import { useEffect, useState } from "react";
import { TESTIMONIALS } from "../../data/process";
import SectionTitle from "../ui/SectionTitle";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative z-10 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Ils nous font confiance"
          title="Ce qu'en pensent"
          highlight="nos clients"
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Big quote */}
          <div className="text-center min-h-[280px]">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={`transition-all duration-700 absolute inset-0 ${
                  i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <span key={k} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>

                <blockquote className="text-xl lg:text-2xl text-white/90 leading-relaxed font-medium mb-8">
                  « {t.text} »
                </blockquote>

                <div className="flex items-center justify-center gap-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-bold text-white text-sm shadow-lg`}>
                    {t.avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/50">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-10 bg-gradient-to-r from-cyan-400 to-violet-500" : "w-2 bg-white/20"
                }`}
                aria-label={`Témoignage ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
