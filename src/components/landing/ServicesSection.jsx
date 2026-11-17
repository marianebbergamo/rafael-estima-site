import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    title: "Mentoria estratégica",
    desc: "Direcionamento, método e acompanhamento para empresários e sócios tomarem decisões relevantes com maior clareza.",
    ideal: "Ideal para: crescimento, reorganização de prioridades e maturidade de gestão.",
  },
  {
    title: "Advisory executivo",
    desc: "Atuação próxima à liderança para apoiar decisões estratégicas, estruturação de projetos e acompanhamento de resultados.",
    ideal: "Ideal para: expansão, governança, reestruturação e performance.",
  },
  {
    title: "Palestras e imersões",
    desc: "Conteúdos aplicados a empresários, equipes, lideranças e comunidades empresariais.",
    ideal: "Temas: margem, execução, expansão, cultura de performance e liderança.",
  },
  {
    title: "Projetos especiais",
    desc: "Projetos sob medida para desafios específicos, como expansão, estrutura comercial, novos produtos ou performance operacional.",
    ideal: "Modelo: escopo definido, objetivos claros, cronograma e entregas mensuráveis.",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-[#E1DDD1]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-caption text-[#636B46] mb-4"
        >
          Produtos e serviços
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-serif-display text-3xl md:text-5xl text-[#121212] leading-[1.1] mb-6 max-w-2xl"
        >
          Como atuar com sua empresa
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="text-[#121212]/50 text-base mb-16 max-w-xl"
        >
          Formatos que deixam claro o nível de proximidade, profundidade e aplicação do trabalho.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#121212]/10">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="bg-[#E1DDD1] p-8 md:p-10 group hover:bg-[#F2F0E9] transition-colors duration-500"
            >
              <span className="text-caption text-[#636B46] mb-4 block">0{i + 1}</span>
              <h3 className="font-serif-display text-2xl text-[#121212] mb-3">{s.title}</h3>
              <p className="text-[#121212]/50 text-sm leading-relaxed mb-4">{s.desc}</p>
              <p className="text-xs text-[#636B46] font-medium leading-relaxed">{s.ideal}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
