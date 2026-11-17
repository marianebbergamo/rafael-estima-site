import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const pillars = [
  {
    title: "Direção Executiva",
    desc: "Experiência liderando negócios, equipes, operações e decisões estratégicas.",
  },
  {
    title: "Growth e P&L",
    desc: "Atuação com crescimento, rentabilidade, eficiência operacional e geração de valor.",
  },
  {
    title: "Expansão e Turnaround",
    desc: "Estruturação de negócios em ciclos de crescimento, reorganização e escala.",
  },
  {
    title: "Educação e Desenvolvimento",
    desc: "Experiência em formação executiva, mentoria e desenvolvimento de lideranças.",
  },
];

export default function PillarsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-[#F2F0E9]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-caption text-[#636B46] mb-4"
        >
          Posicionamento
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-serif-display text-3xl md:text-5xl text-[#121212] leading-[1.1] mb-4 max-w-3xl"
        >
          Estratégia construída na prática.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-[#121212]/50 text-base md:text-lg mb-16 max-w-2xl leading-relaxed"
        >
          Negócios não crescem apenas com mais faturamento. Crescem com margem, direção, processos,
          liderança e capacidade de execução.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#121212]/10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="bg-[#F2F0E9] p-8 md:p-12 group hover:bg-[#E1DDD1] transition-colors duration-500"
            >
              <span className="text-caption text-[#636B46] mb-4 block">0{i + 1}</span>
              <h3 className="font-serif-display text-2xl md:text-3xl text-[#121212] mb-3">{p.title}</h3>
              <p className="text-[#121212]/50 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
