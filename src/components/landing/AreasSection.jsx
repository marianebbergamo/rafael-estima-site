import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const areas = [
  {
    title: "Crescimento com rentabilidade",
    desc: "Para empresas que faturam, mas ainda não possuem previsibilidade, margem ou geração consistente de caixa.",
    items: ["P&L e leitura financeira", "Margem, precificação e modelo de negócio", "Metas, indicadores e caixa"],
  },
  {
    title: "Expansão e escala",
    desc: "Para empresas que precisam crescer sem perder controle, cultura e qualidade operacional.",
    items: ["Expansão de unidades", "Estrutura organizacional", "Padronização e governança"],
  },
  {
    title: "Turnaround e reorganização",
    desc: "Para empresas que precisam recuperar clareza, eficiência e capacidade de execução.",
    items: ["Diagnóstico estratégico", "Plano de ação de 90 dias", "Gestão de crises e acompanhamento"],
  },
  {
    title: "Saúde, clínicas e serviços",
    desc: "Para operações que buscam maior resultado financeiro, retenção, recorrência e maturidade de gestão.",
    items: ["Rentabilidade de clínicas", "Estratégia comercial e experiência", "Equipes, indicadores e performance"],
  },
];

export default function AreasSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="atuacao" className="py-24 md:py-32 bg-[#121212]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-caption text-[#636B46] mb-4"
        >
          Frentes de atuação
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-serif-display text-3xl md:text-5xl text-[#F2F0E9] leading-[1.1] mb-16 max-w-2xl"
        >
          Onde posso contribuir
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {areas.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="border border-[#F2F0E9]/10 p-8 md:p-10 group hover:border-[#636B46]/40 transition-colors duration-500"
            >
              <h3 className="font-serif-display text-2xl text-[#F2F0E9] mb-3">{a.title}</h3>
              <p className="text-[#F2F0E9]/40 text-sm leading-relaxed mb-6">{a.desc}</p>
              <ul className="space-y-2">
                {a.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F2F0E9]/60">
                    <span className="w-1 h-1 rounded-full bg-[#636B46] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
