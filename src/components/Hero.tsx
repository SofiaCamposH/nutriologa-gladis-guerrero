"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Video,
  MapPin,
  HeartHandshake,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 overflow-hidden">
      {/* Blobs orgánicos sutiles */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-soft-pink/30 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 w-80 h-80 rounded-full bg-soft-blue/25 blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        {/* Sub-barra superior */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-burgundy/10 text-xs font-medium text-espresso/75"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-vital-orange" />
            <span className="uppercase tracking-wider font-semibold text-burgundy">
              Nutrióloga Gladis Guerrero
            </span>
            <span>•</span>
            <span>Nutrición Funcional y Alimentación Intuitiva</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-burgundy">
            <span className="inline-flex items-center gap-1">
              <Video className="w-3.5 h-3.5" /> Online
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Presencial
            </span>
          </div>
        </motion.div>

        {/* Grid Principal */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Columna Izquierda */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="inline-block bg-cream-dark text-burgundy text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
                Atención 100% Personalizada
              </span>

              <h1 className="text-4xl sm:text-6xl font-extrabold text-burgundy leading-[1.08] tracking-tight">
                Aprende a comer, conoce tu cuerpo y encuentra el{" "}
                <span className="font-serif italic font-semibold text-espresso">
                  equilibrio
                </span>{" "}
                que necesitas.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-espresso/85 max-w-xl leading-relaxed"
            >
              Te acompaño a mejorar tu salud <strong>hormonal, digestiva y metabólica</strong> mediante una consulta individualizada, tratamiento nutricional personalizado y herramientas prácticas para transformar tus hábitos.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-sm sm:text-base text-espresso/75 max-w-xl leading-relaxed border-l-2 border-vital-orange pl-4"
            >
              No se trata de comer menos, prohibirte alimentos o seguir una dieta más. Se trata de construir una relación saludable con la alimentación.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="#modalidades"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-vital-orange hover:bg-burgundy text-white font-semibold px-7 py-4 rounded-full shadow-md shadow-vital-orange/25 transition-colors duration-300"
              >
                Agenda tu Consulta
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </motion.a>

              <a
                href="#programas"
                className="inline-flex items-center gap-2 text-sm font-bold text-burgundy hover:text-vital-orange px-4 py-3 transition-colors"
              >
                Conoce los programas
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Métricas Reales */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-burgundy/10 max-w-md"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-burgundy">
                  8 años
                </p>
                <p className="text-xs text-espresso/70 mt-0.5">
                  En consulta privada
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-burgundy">
                  +1,200
                </p>
                <p className="text-xs text-espresso/70 mt-0.5">
                  Pacientes atendidos
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-burgundy">
                  100%
                </p>
                <p className="text-xs text-espresso/70 mt-0.5">
                  Basado en ti
                </p>
              </div>
            </motion.div>
          </div>

          {/* Columna Derecha: Foto Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-burgundy/10 via-cream-dark to-vital-orange/15 border border-burgundy/10 overflow-hidden flex items-center justify-center shadow-xl shadow-burgundy/5">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/80 flex items-center justify-center text-burgundy mb-3">
                  <Sparkles className="w-7 h-7" />
                </div>
                <p className="font-semibold text-burgundy text-sm">
                  Foto Principal de Gladis
                </p>
                <p className="text-xs text-espresso/60 mt-1">
                  Formato vertical (4:5)
                </p>
              </div>
            </div>

            {/* Tarjeta Flotante Superior */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="hidden sm:block absolute -top-4 -left-8 max-w-[220px] bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-burgundy/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-vital-orange">
                Enfoque Funcional
              </span>
              <p className="font-bold text-burgundy text-sm mt-0.5">
                Salud desde la raíz
              </p>
              <p className="text-xs text-espresso/70 mt-1 leading-snug">
                Más allá de un número en la báscula o contar calorías.
              </p>
            </motion.div>

            {/* Tarjeta Flotante Inferior */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="absolute -bottom-5 left-4 right-4 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-burgundy/10 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-burgundy shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-burgundy text-sm">
                    Online & Presencial
                  </p>
                  <p className="text-xs text-espresso/70">
                    Seguimiento cercano y app
                  </p>
                </div>
              </div>
              <CheckCircle2 className="w-5 h-5 text-vital-orange shrink-0" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}