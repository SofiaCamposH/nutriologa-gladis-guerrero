"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Andrea M.",
    tag: "SOP & Energía",
    quote:
      "Por primera vez en años mi ciclo se reguló y dejé de sentirme cansada todo el día. Lo mejor es que nunca sentí que estaba a dieta.",
  },
  {
    name: "Carlos R.",
    tag: "Resistencia a la Insulina",
    quote:
      "Mis estudios de glucosa bajaron en 3 meses. Tener opciones visuales en mi plan me salvó entre el trabajo y el gimnasio.",
  },
  {
    name: "Fernanda L.",
    tag: "Salud Digestiva",
    quote:
      "Vivía inflamada después de comer cualquier cosa. Gladis me explicó el porqué con ciencia y hoy disfruto comer sin miedo.",
  },
  {
    name: "Mariana G.",
    tag: "Pérdida de Peso",
    quote:
      "Bajé 8 kilos comiendo súper rico y sin dejar de salir con mis amigas los fines de semana. Me cambió la relación con la comida.",
  },
  {
    name: "Sofía V.",
    tag: "Hábitos Sostenibles",
    quote:
      "Cero regaños y cero menús imposibles. Todo se adapta a mi horario y presupuesto. La mejor inversión en mi salud.",
  },
];

// Duplicamos el arreglo para lograr el loop infinito sin saltos
const marqueeItems = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-12 px-4">
      <div className="max-w-7xl mx-auto bg-burgundy text-cream rounded-[2.5rem] py-16 sm:py-24 overflow-hidden relative">
        {/* Acento decorativo sutil */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-vital-orange/20 blur-3xl" />

        {/* Encabezado */}
        <div className="max-w-6xl mx-auto px-6 sm:px-10 mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-soft-pink mb-3">
              Resultados Reales
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Historias de{" "}
              <span className="font-serif italic font-semibold text-soft-pink">
                bienestar
              </span>{" "}
              sin culpa.
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-5 py-3 w-fit">
            <div className="flex text-vital-orange">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-semibold">4.9 / 5 en consultas</span>
          </div>
        </div>

        {/* Marquee Infinito */}
        <div className="relative flex overflow-hidden">
          <motion.div
            className="flex gap-6 px-3"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 32,
            }}
          >
            {marqueeItems.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="w-[310px] sm:w-[370px] shrink-0 bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-vital-orange mb-4 opacity-90" />
                  <p className="text-sm sm:text-base text-cream/90 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="font-bold text-sm">{item.name}</span>
                  <span className="text-xs font-medium bg-white/15 text-soft-pink px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}