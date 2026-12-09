"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Programas", href: "#programas" },
  { name: "Testimonios", href: "#testimonios" },
  { name: "Agendar", href: "#agendar" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="max-w-6xl mx-auto bg-white/80 backdrop-blur-md border border-burgundy/10 rounded-full px-4 sm:px-6 py-3 shadow-sm flex items-center justify-between">
        {/* PLACEHOLDER DEL LOGO - Reemplazar por <Image /> cuando esté listo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full bg-burgundy text-cream flex items-center justify-center font-serif font-semibold text-lg tracking-tight">
            GG
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-vital-orange ring-2 ring-white" />
          </div>
          <div className="leading-tight">
            <span className="block font-bold text-burgundy text-sm sm:text-base tracking-tight">
              Gladis Guerrero
            </span>
            <span className="block text-[11px] text-espresso/70 tracking-wider uppercase">
              Nutrición Funcional
            </span>
          </div>
        </a>

        {/* Links Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-espresso hover:text-burgundy transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#agendar"
            className="inline-flex items-center gap-1.5 bg-burgundy hover:bg-vital-orange text-cream text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-300"
          >
            Contacto Directo
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Botón Menú Móvil */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-burgundy rounded-full hover:bg-cream transition-colors"
          aria-label="Abrir menú"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Menú Desplegable Móvil */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden max-w-6xl mx-auto mt-2 bg-white/95 backdrop-blur-md border border-burgundy/10 rounded-3xl p-5 shadow-lg flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-espresso hover:text-burgundy px-2 py-1"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#agendar"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-burgundy text-cream font-semibold py-3 rounded-full"
            >
              Contacto Directo
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}