"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Check,
  MapPin,
  Video,
} from "lucide-react";

const modalities = [
  {
    name: "Consulta Inicial",
    tag: "Primer paso",
    description:
      "Evaluación clínica completa, tratamiento nutricional y plan personalizado adaptado a tu rutina.",
    features: [
      "Valoración nutricional e historial clínico",
      "Revisión de laboratorios disponibles",
      "Plan personalizado y acceso por app",
      "Recetarios y guía de supermercado",
    ],
    highlighted: false,
  },
  {
    name: "Programa de 4 Sesiones",
    tag: "Más elegido",
    description:
      "Consulta inicial más seguimiento continuo, ajustes estratégicos y recursos educativos.",
    features: [
      "Todo lo incluido en la consulta inicial",
      "3 sesiones de seguimiento y ajustes",
      "Monitoreo de síntomas y avances",
      "Acompañamiento y resolución de dudas",
    ],
    highlighted: true,
  },
  {
    name: "Programa de 8 Sesiones",
    tag: "Transformación integral",
    description:
      "Acompañamiento extendido para consolidar hábitos, optimizar marcadores y lograr autonomía total.",
    features: [
      "Consulta inicial + 7 seguimientos",
      "Ajustes continuos según evolución",
      "Revisión comparativa de laboratorios",
      "Evaluación final y plan de mantenimiento",
    ],
    highlighted: false,
  },
];

const faqs = [
  {
    q: "¿Por qué tengo resistencia a la insulina?",
    a: "Ocurre cuando las células responden menos a la insulina y el cuerpo necesita producir más para mantener estable la glucosa. Factores como genética, estrés crónico, falta de sueño, sedentarismo y hábitos alimentarios influyen; con nutrición funcional trabajamos en mejorar tu sensibilidad de forma sostenible.",
  },
  {
    q: "¿Qué relación existe entre el intestino y las hormonas?",
    a: "Tu microbiota intestinal participa directamente en la metabolización y eliminación de hormonas (como los estrógenos) y en la regulación de la inflamación. Mejorar tu salud digestiva impacta positivamente tu ciclo, energía, piel y metabolismo.",
  },
  {
    q: "¿Cómo saber si mi alimentación está cubriendo mis necesidades?",
    a: "Señales como fatiga constante, antojos intensos, caída de cabello, mala recuperación física o alteraciones digestivas suelen indicar desequilibrios. En consulta evaluamos tu ingesta, síntomas y requerimientos reales.",
  },
  {
    q: "¿Qué laboratorios pueden orientar una valoración nutricional?",
    a: "Dependiendo de tu caso, estudios como biometría hemática, química sanguínea, perfil lipídico, glucosa e insulina basal, perfil tiroideo o vitamina D son muy útiles. Si ya tienes estudios recientes, los revisamos en tu primera consulta.",
  },
  {
    q: "¿Cómo mejorar mis hábitos sin vivir a dieta?",
    a: "Dejando de lado las prohibiciones extremas y aprendiendo a combinar alimentos, escuchar tus señales de hambre y saciedad, y construir estrategias prácticas que encajen con tu vida social y laboral.",
  },
];

// Reemplaza por el número real de WhatsApp Business de Gladis (con código de país, ej. 524491234567)
const WHATSAPP_NUMBER = "524490000000";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola Gladis, me gustaría agendar una consulta de nutrición funcional."
)}`;

export default function ModalitiesAndFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Modalidades */}
      <section id="modalidades" className="py-20 sm:py-28 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-vital-orange mb-3">
              Modalidades de Atención
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-burgundy tracking-tight">
              Elige el acompañamiento{" "}
              <span className="font-serif italic font-semibold text-espresso">
                ideal para ti.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-espresso/75 mt-3">
              Disponibles en modalidad <strong>Online</strong> y{" "}
              <strong>Presencial</strong>.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {modalities.map((mod) => (
              <div
                key={mod.name}
                className={`rounded-[2rem] p-8 flex flex-col justify-between border transition-all ${
                  mod.highlighted
                    ? "bg-burgundy text-cream border-burgundy shadow-xl shadow-burgundy/15 md:-translate-y-2"
                    : "bg-white text-espresso border-burgundy/10"
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5 ${
                      mod.highlighted
                        ? "bg-vital-orange text-white"
                        : "bg-cream text-burgundy"
                    }`}
                  >
                    {mod.tag}
                  </span>
                  <h3
                    className={`text-2xl font-bold ${
                      mod.highlighted ? "text-cream" : "text-burgundy"
                    }`}
                  >
                    {mod.name}
                  </h3>
                  <p
                    className={`text-sm mt-3 leading-relaxed ${
                      mod.highlighted ? "text-cream/85" : "text-espresso/75"
                    }`}
                  >
                    {mod.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {mod.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            mod.highlighted
                              ? "text-soft-pink"
                              : "text-vital-orange"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex items-center justify-center gap-2 font-semibold py-3.5 px-5 rounded-full transition-colors ${
                    mod.highlighted
                      ? "bg-vital-orange hover:bg-white hover:text-burgundy text-white"
                      : "bg-burgundy hover:bg-vital-orange text-cream"
                  }`}
                >
                  Agenda tu consulta
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section id="faq" className="py-16 sm:py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-vital-orange mb-2">
              Dudas Comunes
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-burgundy">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-burgundy/10 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-burgundy text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-vital-orange shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-espresso/80 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Banner CTA Final */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto bg-cream-dark border border-burgundy/10 rounded-[2.5rem] p-8 sm:p-14 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-burgundy max-w-3xl mx-auto leading-tight">
            Tu salud no necesita otra dieta, necesita un plan que se adapte a
            ti.
          </h2>
          <p className="text-sm sm:text-base text-espresso/80 max-w-xl mx-auto">
            Agenda tu consulta y comienza a conocer lo que tu cuerpo necesita.
            Consultas presenciales y online.
          </p>
          <div className="pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-vital-orange hover:bg-burgundy text-white font-semibold px-8 py-4 rounded-full shadow-md transition-colors"
            >
              Agenda tu Consulta
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 border-t border-burgundy/10 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-espresso/75">
          <div>
            <p className="font-bold text-burgundy text-sm">
              Nutrióloga Gladis Guerrero
            </p>
            <p>Nutrición Funcional y Alimentación Intuitiva</p>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1">
              <Video className="w-3.5 h-3.5 text-burgundy" /> Online
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-burgundy" /> Presencial
            </span>
           <a
  href="#"
  aria-label="Instagram"
  className="inline-flex items-center gap-1 hover:text-burgundy"
>
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
  Instagram
</a>
          </div>
        </div>
      </footer>

      {/* Botón Flotante de WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-burgundy hover:bg-vital-orange text-cream shadow-lg flex items-center justify-center transition-all hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </>
  );
}