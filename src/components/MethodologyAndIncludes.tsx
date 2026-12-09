"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Evaluación individualizada",
    description:
      "Conocemos tus antecedentes, síntomas, alimentación, hábitos y objetivos reales.",
  },
  {
    number: "02",
    title: "Revisión de laboratorios",
    description:
      "Analizamos tus estudios disponibles como apoyo para orientar las estrategias nutricionales.",
  },
  {
    number: "03",
    title: "Tratamiento personalizado",
    description:
      "Diseñamos una estrategia de alimentación adaptada a tu cuerpo, gustos y rutina.",
  },
  {
    number: "04",
    title: "Educación alimentaria",
    description:
      "Aprendes porciones, equivalentes, combinaciones y cómo elegir tus alimentos.",
  },
  {
    number: "05",
    title: "Acompañamiento integral",
    description:
      "Incorporamos ejercicio, descanso, manejo del estrés y hábitos sostenibles.",
  },
  {
    number: "06",
    title: "Seguimiento y ajustes",
    description:
      "Evaluamos tus avances y adaptamos el tratamiento según tu evolución.",
  },
];

const consultationIncludes = [
  "Valoración nutricional individualizada.",
  "Revisión e interpretación nutricional de laboratorios disponibles.",
  "Plan de alimentación personalizado.",
  "Acceso a tu plan mediante aplicación.",
  "Recetarios de desayunos, comidas, cenas y snacks.",
  "Guía de marcas y productos recomendados del supermercado.",
  "Porciones y equivalentes.",
  "Rutina de ejercicio adaptada a tus necesidades.",
  "Orientación sobre suplementación necesaria.",
  "Material educativo y herramientas para mejorar tus hábitos.",
];

export default function MethodologyAndIncludes() {
  return (
    <section id="metodologia" className="py-20 sm:py-28 px-4">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Mi Metodología */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mb-12"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-vital-orange mb-3">
              Mi Metodología
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-burgundy tracking-tight leading-tight">
              No todos los cuerpos necesitan lo mismo.{" "}
              <span className="font-serif italic font-semibold text-espresso">
                Comenzamos conociéndote.
              </span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white border border-burgundy/10 rounded-3xl p-6 hover:shadow-md transition-shadow"
              >
                <span className="inline-block font-serif italic text-3xl font-bold text-vital-orange mb-3">
                  {step.number}
                </span>
                <h3 className="font-bold text-burgundy text-lg">
                  {step.title}
                </h3>
                <p className="text-sm text-espresso/75 mt-2 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ¿Qué incluye tu consulta? */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-cream-dark/70 border border-burgundy/10 rounded-[2.5rem] p-8 sm:p-12"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-vital-orange">
                <Sparkles className="w-4 h-4" />
                Propuesta de Valor
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-burgundy leading-tight">
                ¿Qué incluye tu consulta?
              </h3>
              <p className="text-sm sm:text-base text-espresso/80 leading-relaxed">
                Cada recurso tiene un propósito: que aprendas a alimentarte,
                tengas autonomía y puedas mantener tus resultados a largo plazo.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {consultationIncludes.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-white/90 rounded-2xl p-4 border border-burgundy/5"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-burgundy text-cream flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm text-espresso/90 font-medium leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}