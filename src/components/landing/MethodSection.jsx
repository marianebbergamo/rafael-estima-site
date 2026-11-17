import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Diagnóstico",
    desc: "Entendimento do negócio, cenário atual, desafios prioritários, indicadores, gargalos e oportunidades.",
  },
  {
    num: "02",
    title: "Direcionamento",
    desc: "Definição de prioridades estratégicas, objetivos, metas e decisões que precisam ser tomadas.",
  },
  {
    num: "03",
    title: "Plano de execução",
    desc: "Construção de um plano prático, com responsáveis, indicadores, cronograma e rotina de acompanhamento.",
  },
  {
    num: "04",
    title: "Acompanhamento",
    desc: "Apoio à liderança para manter foco, ajustar rotas e garantir que as decisões saiam do papel.",
  },
];

export default function MethodSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="metodo" className="py-24 md:py-32 bg-[#F2F0E9] relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left — image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 relative"
          >
            <div className="aspect-video md:aspect-auto md:h-full overflow-hidden sticky top-24">
              <img
                src="/images/method-portrait.jpg"
                alt="Rafael Estima — método e execução"
                className="w-full h-full object-cover grayscale contrast-110"
              />
            </div>
          </motion.div>

          {/* Right — content */}
          <div className="md:col-span-6 md:col-start-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-caption text-[#636B46] mb-4"
            >
              Método
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="font-serif-display text-3xl md:text-5xl text-[#121212] leading-[1.1] mb-6"
            >
              Da intenção à execução.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-[#121212]/50 text-base mb-16 leading-relaxed"
            >
              Estratégia só tem valor quando vira decisão, rotina e resultado.
            </motion.p>

            <div className="space-y-0">
              {steps.map((s, i) => (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 * i, duration: 0.6 }}
                  className="flex gap-6 py-8 border-t border-[#121212]/10 last:border-b group"
                >
                  <span className="text-caption text-[#636B46] pt-1 flex-shrink-0">{s.num}</span>
                  <div>
                    <h3 className="font-serif-display text-xl md:text-2xl text-[#121212] mb-2 group-hover:text-[#636B46] transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-[#121212]/50 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
