"use client";

import { motion } from "framer-motion";
import { Award, Users, Sparkles, CheckCircle2 } from "lucide-react";

const careAreas = [
  "Síndrome de ovario poliquístico (SOP)",
  "Resistencia a la insulina",
  "Hipotiroidismo y salud tiroidea",
  "Menopausia y cambios hormonales",
  "Fertilidad",
  "Diabetes",
  "Estreñimiento y alteraciones digestivas",
  "Sensibilidades e intolerancias alimentarias",
  "Histaminosis",
  "Composición corporal",
  "Pérdida de grasa y mejora de hábitos",
  "Salud poliendocrina",
];

export default function AboutAndAreas() {
  return (
    <section id="sobre-mi" className="py-20 sm:py-28 px-4">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Bloque Sobre Mí */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Placeholder Foto Secundaria */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/5] rounded-[2rem] bg-gradient-to-tr from-cream-dark via-white to-soft-pink/30 border border-burgundy/10 flex items-center justify-center p-8 text-center shadow-lg shadow-burgundy/5">
              <div>
                <div className="w-14 h-14 mx-auto rounded-full bg-cream flex items-center justify-center text-burgundy mb-3">
                  <Sparkles className="w-6 h-6" />
                </div>
                <p className="font-semibold text-burgundy text-sm">
                  Foto de Gladis en Consultorio
                </p>
                <p className="text-xs text-espresso/60 mt-1">
                  Estilo lifestyle clínico
                </p>
              </div>
            </div>
          </motion.div>

          {/* Texto Sobre Mí */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-vital-orange">
              Sobre Mí
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-burgundy tracking-tight leading-tight">
              La salud va más allá de un{" "}
              <span className="font-serif italic font-semibold text-espresso">
                número en la báscula.
              </span>
            </h2>

            <p className="text-base text-espresso/85 leading-relaxed">
              Soy <strong>Gladis Guerrero</strong>, nutrióloga con enfoque en{" "}
              <strong>nutrición funcional y alimentación consciente</strong>.
              Trabajo desde una perspectiva integral, considerando tus síntomas,
              antecedentes, hábitos, estilo de vida, composición corporal y
              necesidades individuales.
            </p>

            <p className="text-base text-espresso/80 leading-relaxed">
              A lo largo de casi una década de consulta, comprendí que contar
              calorías y restringir alimentos solo era un parche temporal para
              problemas mucho más profundos. Por eso decidí adentrarme en la
              nutrición funcional.
            </p>

            <blockquote className="bg-white border-l-4 border-vital-orange rounded-r-2xl p-5 text-sm sm:text-base text-burgundy font-medium shadow-sm">
              &ldquo;Creo en una nutrición sin restricciones innecesarias, donde
              aprendemos a agregar, equilibrar y disfrutar los alimentos,
              mientras trabajamos en mejorar tu salud desde la raíz.&rdquo;
            </blockquote>

            {/* Badges de experiencia */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-3 bg-white border border-burgundy/10 rounded-2xl px-4 py-3">
                <Award className="w-5 h-5 text-vital-orange" />
                <div className="text-xs">
                  <p className="font-bold text-burgundy">8 años</p>
                  <p className="text-espresso/70">de experiencia privada</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white border border-burgundy/10 rounded-2xl px-4 py-3">
                <Users className="w-5 h-5 text-vital-orange" />
                <div className="text-xs">
                  <p className="font-bold text-burgundy">+1,200 pacientes</p>
                  <p className="text-espresso/70">atendidos con éxito</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bloque Áreas de Atención */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-burgundy/10 rounded-[2.5rem] p-8 sm:p-12 shadow-sm"
        >
          <div className="max-w-2xl mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-vital-orange mb-2">
              Áreas de Atención
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-burgundy">
              Salud hormonal, digestiva y metabólica
            </h3>
            <p className="text-sm sm:text-base text-espresso/75 mt-2">
              Acompañamiento nutricional especializado y basado en evidencia en:
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {careAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-2 bg-cream hover:bg-cream-dark border border-burgundy/10 text-burgundy text-sm font-medium px-4 py-2.5 rounded-full transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-vital-orange shrink-0" />
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}