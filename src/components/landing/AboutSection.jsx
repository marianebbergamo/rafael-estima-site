import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import BrandLogos from "./BrandLogos";

const credentials = [
  "Diretor Executivo — PIB Education",
  "Ex-CEO — Holding de Saúde",
  "16 anos em saúde e franquias",
  "Professor — PIB Education",
];

const stats = [
  { value: "17+", label: "Anos de experiência em gestão e estratégia" },
  { value: "120+", label: "Unidades sob liderança operacional" },
  { value: "R$270M", label: "Faturamento anual do ecossistema liderado" },
  { value: "300+", label: "Profissionais de saúde desenvolvidos em gestores" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="py-20 md:py-28 bg-[#E1DDD1] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 items-stretch">
          {/* Left — image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <div className="overflow-hidden aspect-[4/5] h-full">
              <img
                src="/images/about-portrait.jpg"
                alt="Rafael Estima — atuação executiva"
                className="w-full h-full object-cover object-top grayscale contrast-110"
              />
            </div>
          </motion.div>

          {/* Right — content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-7 flex flex-col justify-center space-y-6"
          >
            <p className="text-caption text-[#636B46]">Autoridade</p>

            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-[#121212] leading-[1.1]">
              Negócios exigem mais do que boas ideias.{" "}
              <span className="italic">Exigem direção.</span>
            </h2>

            <p className="text-[#121212]/60 text-sm md:text-base leading-relaxed">
              Rafael Estima é executivo, mentor, professor e estrategista de negócios. Sua atuação está
              centrada em apoiar empresários e gestores na construção de negócios mais rentáveis,
              organizados e escaláveis.
            </p>

            <p className="text-[#121212]/60 text-sm md:text-base leading-relaxed">
              Ao longo de 16 anos no mesmo grupo empresarial de saúde, franquias e serviços — passando por
              Clínicas União, Oral Unic, Face Unic, Lisô Laser e We Scale — liderou a expansão de um
              ecossistema que chegou a mais de 120 unidades e R$ 270 milhões em faturamento anual,
              culminando na posição de CEO da holding. Hoje, atua como Diretor Executivo e professor na
              PIB Education, com foco em estratégia, empreendedorismo e gestão de negócios.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-serif-display text-2xl md:text-3xl text-[#636B46]">{s.value}</p>
                  <p className="text-[#121212]/50 text-xs leading-snug mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {credentials.map((c) => (
                <span
                  key={c}
                  className="text-xs tracking-wide uppercase bg-[#F2F0E9] text-[#121212]/70 px-4 py-2 font-medium"
                >
                  {c}
                </span>
              ))}
            </div>

            <BrandLogos />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
