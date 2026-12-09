"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Activity,
  Sparkles,
  Dumbbell,
  Heart,
  Check,
  X,
  Info,
} from "lucide-react";

type Program = {
  id: string;
  name: string;
  subtitle: string;
  objective: string;
  icon: typeof Activity;
  accentBg: string;
  accentText: string;
  badgeBg: string;
  isForYou: string[];
  includes: string[];
  extraSectionTitle?: string;
  extraItems?: string[];
  clinicalNote?: string;
};

const programs: Program[] = [
  {
    id: "metabolic-balance",
    name: "METABOLIC BALANCE",
    subtitle: "Resistencia a la insulina, prediabetes y diabetes tipo 2",
    objective:
      "Desarrollar una estrategia nutricional individualizada para favorecer el control glucémico, mejorar hábitos y trabajar la salud metabólica.",
    icon: Activity,
    accentBg: "bg-soft-blue/50",
    accentText: "text-burgundy",
    badgeBg: "bg-soft-blue text-burgundy",
    isForYou: [
      "Sientes cansancio o falta de energía durante el día.",
      "Experimentas mucha hambre o antojos frecuentes por el azúcar.",
      "Tienes dificultad para sentirte satisfecha después de comer.",
      "Presentas aumento de grasa abdominal.",
      "Te han detectado resistencia a la insulina.",
      "Tienes glucosa elevada o prediabetes.",
      "Te cuesta mantener hábitos de alimentación saludables.",
      "Quieres mejorar tu salud metabólica y aprender a controlar mejor tu glucosa.",
      "Tienes antecedentes familiares de diabetes tipo 2 o resistencia a la insulina.",
    ],
    includes: [
      "Plan nutricional personalizado.",
      "Guía de desayunos, comidas y cenas.",
      "Recetario de opciones para controlar la glucosa.",
      "Lista de súper y marcas recomendadas.",
      "Guía de porciones y equivalentes con bajo índice glucémico.",
      "Rutina de ejercicio.",
      "Registro de hábitos y seguimiento de indicadores metabólicos.",
    ],
  },
  {
    id: "hormonal-balance",
    name: "HORMONAL BALANCE",
    subtitle: "Salud hormonal femenina y nutrición funcional",
    objective:
      "Acompañar a la paciente a mejorar su alimentación y hábitos considerando sus síntomas, antecedentes, etapa hormonal y necesidades metabólicas.",
    icon: Sparkles,
    accentBg: "bg-soft-pink/50",
    accentText: "text-burgundy",
    badgeBg: "bg-soft-pink text-burgundy",
    isForYou: [
      "Presentas ciclos menstruales irregulares o ausencia de menstruación.",
      "Tienes diagnóstico de síndrome de ovario poliquístico (SOP).",
      "Experimentas acné hormonal o cambios en tu piel.",
      "Presentas caída excesiva del cabello.",
      "Tienes inflamación abdominal frecuente.",
      "Experimentas cambios de humor o irritabilidad.",
      "Presentas cansancio constante o falta de energía.",
      "Experimentas cambios en tu peso o composición corporal.",
      "Presentas síntomas asociados con hipotiroidismo.",
      "Estás atravesando la perimenopausia o menopausia.",
      "Buscas mejorar tu salud hormonal y metabólica antes de un embarazo.",
    ],
    includes: [
      "Valoración de síntomas y antecedentes.",
      "Revisión nutricional de laboratorios disponibles.",
      "Plan de alimentación para equilibrio hormonal.",
      "Recetario enfocado en salud hormonal.",
      "Guía de alimentos y marcas del supermercado.",
      "Rutina de ejercicio.",
      "Orientación sobre suplementación según valoración.",
      "Seguimiento individualizado.",
    ],
  },
  {
    id: "body-composition",
    name: "BODY COMPOSITION",
    subtitle: "Recomposición corporal y rendimiento",
    objective:
      "Mejorar la composición corporal mediante una estrategia nutricional sostenible que considere aumento de masa muscular, disminución de grasa, fuerza, recuperación y rendimiento.",
    icon: Dumbbell,
    accentBg: "bg-vital-orange/15",
    accentText: "text-vital-orange",
    badgeBg: "bg-vital-orange text-white",
    isForYou: [
      "Quieres disminuir tu porcentaje de grasa corporal sin recurrir a dietas restrictivas.",
      "Buscas aumentar o desarrollar masa muscular.",
      "Entrenas constantemente, pero no observas los cambios que esperas.",
      "Sientes que tu composición corporal está estancada.",
      "Quieres mejorar tu fuerza, resistencia y rendimiento físico.",
      "Te cuesta consumir suficiente proteína durante el día.",
      "No sabes cómo distribuir tus alimentos de acuerdo con tu entrenamiento.",
      "Has perdido peso, pero también masa muscular.",
      "Quieres mejorar la definición muscular y mantener tu masa magra.",
      "Buscas mejorar tu alimentación para favorecer la recuperación muscular.",
      "Deseas mejorar tu composición corporal sin vivir contando calorías.",
    ],
    includes: [
      "Evaluación de composición corporal.",
      "Plan alimenticio personalizado.",
      "Cálculo individualizado de requerimientos.",
      "Recetario alto en proteína.",
      "Guía de suplementos deportivos necesarios.",
      "Rutina de entrenamiento sugerida.",
      "Guía de marcas y productos del supermercado.",
      "Seguimiento de medidas, fuerza, rendimiento y evolución corporal.",
    ],
  },
  {
    id: "food-freedom",
    name: "FOOD FREEDOM",
    subtitle: "Alimentación intuitiva y relación saludable con la comida",
    objective:
      "Ayudar a las personas a construir una relación más flexible, consciente y tranquila con los alimentos, desarrollando autonomía alimentaria.",
    icon: Heart,
    accentBg: "bg-cream-dark",
    accentText: "text-burgundy",
    badgeBg: "bg-burgundy text-cream",
    isForYou: [
      "Sientes culpa después de comer ciertos alimentos.",
      "Pasas constantemente de una dieta a otra.",
      "Tienes miedo a subir de peso o a perder el control al comer.",
      "Clasificas los alimentos como buenos o malos.",
      "Comes por ansiedad, estrés, aburrimiento o emociones.",
      "Te cuesta identificar cuándo tienes hambre o cuándo estás satisfecha.",
      "Evitas reuniones o salidas por miedo a no seguir tu alimentación.",
      "Sientes que necesitas compensar lo que comiste con ejercicio o restricción.",
      "Te cuesta disfrutar tus comidas sin pensar en calorías o porciones.",
      "Quieres dejar atrás las reglas rígidas y construir hábitos sostenibles.",
      "Buscas aprender a escuchar las señales de tu cuerpo y comer con tranquilidad.",
    ],
    includes: [
      "Evaluación de hábitos y relación con la comida.",
      "Guía de alimentación intuitiva.",
      "Ejercicios de alimentación consciente.",
      "Diario de hambre, saciedad y emociones.",
      "Recetario flexible.",
      "Estrategias para comer fuera de casa.",
      "Ejercicios de autoconocimiento.",
      "Seguimiento individualizado.",
    ],
    extraSectionTitle: "¿Qué trabajaremos en este programa?",
    extraItems: [
      "Reconocimiento de hambre y saciedad.",
      "Alimentación intuitiva y consciente.",
      "Identificación de detonantes emocionales relacionados con la comida.",
      "Flexibilidad alimentaria, sin prohibiciones innecesarias.",
      "Estrategias para comer fuera de casa y disfrutar eventos sociales.",
      "Construcción de hábitos saludables desde el autocuidado.",
      "Recuperación de la confianza en tus decisiones alimentarias.",
    ],
    clinicalNote:
      "En este programa, la alimentación intuitiva no se convierte en otra dieta ni en una nueva lista de reglas. Si se identifican conductas alimentarias de riesgo o un posible trastorno de la conducta alimentaria, se requiere valoración y acompañamiento especializado.",
  },
];

export default function Programs() {
  const [selected, setSelected] = useState<Program | null>(null);

  return (
    <section id="programas" className="py-20 sm:py-28 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-vital-orange mb-3">
              Programas Especializados
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-burgundy tracking-tight leading-tight">
              Mucho más que un{" "}
              <span className="font-serif italic font-semibold text-espresso">
                menú.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-espresso/75 max-w-sm">
            Explora el programa que mejor se adapte a tus síntomas y objetivos. Haz clic en cualquiera para ver todos los detalles.
          </p>
        </motion.div>

        {/* Grid 2x2 */}
        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group bg-white border border-burgundy/10 rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-burgundy/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl ${program.accentBg} ${program.accentText} flex items-center justify-center`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-[11px] font-bold tracking-wider px-3.5 py-1.5 rounded-full ${program.badgeBg}`}
                    >
                      {program.name}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-burgundy tracking-tight">
                    {program.subtitle}
                  </h3>
                  <p className="text-sm sm:text-base text-espresso/75 mt-3 leading-relaxed">
                    {program.objective}
                  </p>

                  {/* Preview de 3 puntos */}
                  <ul className="mt-6 space-y-2">
                    {program.includes.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-espresso/85"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-cream flex items-center justify-center text-burgundy shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-burgundy/10 flex items-center justify-between gap-4">
                  <button
                    onClick={() => setSelected(program)}
                    className="text-sm font-bold text-burgundy hover:text-vital-orange transition-colors cursor-pointer"
                  >
                    Ver detalles completos →
                  </button>
                  <a
                    href="#modalidades"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-espresso/70 hover:text-burgundy"
                  >
                    Agendar
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal de Detalle del Programa */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-espresso/60 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cream border border-burgundy/15 rounded-[2rem] max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Cerrar"
                className="sticky top-0 float-right w-10 h-10 rounded-full bg-white border border-burgundy/10 flex items-center justify-center text-burgundy hover:bg-burgundy hover:text-cream transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span
                className={`inline-block text-xs font-bold tracking-wider px-3.5 py-1.5 rounded-full ${selected.badgeBg}`}
              >
                {selected.name}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-burgundy mt-3">
                {selected.subtitle}
              </h3>
              <p className="text-sm sm:text-base text-espresso/80 mt-2 leading-relaxed">
                {selected.objective}
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                {/* Es para ti si */}
                <div className="bg-white rounded-3xl p-6 border border-burgundy/10">
                  <h4 className="font-bold text-burgundy text-sm uppercase tracking-wider mb-4">
                    Es para ti si...
                  </h4>
                  <ul className="space-y-2.5">
                    {selected.isForYou.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-espresso/85"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-vital-orange shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Qué incluye */}
                <div className="bg-white rounded-3xl p-6 border border-burgundy/10">
                  <h4 className="font-bold text-burgundy text-sm uppercase tracking-wider mb-4">
                    ¿Qué recibes?
                  </h4>
                  <ul className="space-y-2.5">
                    {selected.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-espresso/85"
                      >
                        <Check className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sección extra (Food Freedom) */}
              {selected.extraItems && (
                <div className="mt-6 bg-white rounded-3xl p-6 border border-burgundy/10">
                  <h4 className="font-bold text-burgundy text-sm uppercase tracking-wider mb-4">
                    {selected.extraSectionTitle}
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {selected.extraItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-espresso/85"
                      >
                        <Check className="w-4 h-4 text-vital-orange shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nota clínica */}
              {selected.clinicalNote && (
                <div className="mt-6 flex items-start gap-3 bg-cream-dark/80 rounded-2xl p-4 text-xs text-espresso/80 leading-relaxed">
                  <Info className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                  <p>{selected.clinicalNote}</p>
                </div>
              )}

              <div className="mt-8 flex justify-end">
                <a
                  href="#modalidades"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 bg-burgundy hover:bg-vital-orange text-cream font-semibold px-6 py-3.5 rounded-full transition-colors"
                >
                  Agenda tu consulta
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}