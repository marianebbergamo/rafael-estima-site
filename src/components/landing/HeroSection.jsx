import React from "react";
import { motion } from "framer-motion";

const tags = ["e-Performance", "Margem", "Recorrência"];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-end md:items-center overflow-hidden bg-[#F2F0E9] pt-20">
      {/* Chronos line */}
      <div className="absolute left-[8%] md:left-[12%] top-0 bottom-0 w-px bg-[#121212]/5" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pb-16 md:pb-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-end md:items-center">
          {/* Left — headline */}
          <div className="md:col-span-7 space-y-8 relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-caption text-[#636B46]"
            >
              Estrategista de negócios
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif-display text-[2rem] sm:text-[2.75rem] md:text-[3.5rem] lg:text-[4.25rem] leading-[1.08] text-[#121212] tracking-tight"
            >
              Seu negócio com{" "}
              <br className="hidden md:block" />
              <span className="italic text-[#636B46]">e-Performance, Margem e Recorrência.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[#121212]/60 text-base md:text-lg leading-relaxed max-w-xl"
            >
              Atuo ao lado de empresários, sócios e lideranças que precisam transformar desafios de crescimento
              em decisões estratégicas, rotina de gestão e resultados consistentes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a
                href="#contato"
                className="inline-block bg-[#636B46] text-[#F2F0E9] px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-[#4e5537] transition-colors text-center"
              >
                Quero conversar sobre meu negócio
              </a>
              <a
                href="#atuacao"
                className="inline-block border border-[#121212]/20 text-[#121212] px-8 py-4 text-sm tracking-widest uppercase font-medium hover:border-[#636B46] hover:text-[#636B46] transition-colors text-center"
              >
                Conhecer minha atuação
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-2 sm:gap-3 pt-4"
            >
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-caption text-[#121212]/40 border border-[#121212]/10 px-2.5 py-1.5 whitespace-nowrap"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:col-span-5 relative"
          >
            <div className="relative overflow-hidden aspect-[3/4]">
              <img
                src="/images/hero-portrait.jpg"
                alt="Rafael Estima — estrategista de negócios"
                className="w-full h-full object-cover grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F2F0E9] via-transparent to-transparent opacity-40" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
