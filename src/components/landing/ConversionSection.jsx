import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { supabase } from "@/lib/supabaseClient";

const revenueOptions = [
  "Até R$ 100 mil",
  "R$ 100 mil a R$ 500 mil",
  "R$ 500 mil a R$ 1 milhão",
  "R$ 1 milhão a R$ 5 milhões",
  "Acima de R$ 5 milhões",
];

const referralOptions = [
  "Instagram",
  "LinkedIn",
  "Indicação",
  "Evento ou palestra",
  "Google",
  "Outro",
];

export default function ConversionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", company: "", role: "", email: "", whatsapp: "",
    segment: "", revenue_range: "", main_challenge: "", goal_12_months: "", referral_source: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from("rafael_estima_leads").insert(form);
      if (error) throw error;
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-transparent border-b border-[#121212]/15 py-3 text-sm text-[#121212] placeholder:text-[#121212]/30 focus:border-[#636B46] focus:outline-none transition-colors";
  const selectClass = "w-full bg-transparent border-b border-[#121212]/15 py-3 text-sm text-[#121212] focus:border-[#636B46] focus:outline-none transition-colors appearance-none";

  return (
    <section id="contato" className="py-24 md:py-32 bg-[#F2F0E9]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Left — CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="md:col-span-5 space-y-8"
          >
            <p className="text-caption text-[#636B46]">Conversão</p>

            <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl text-[#121212] leading-[1.05]">
              O próximo ciclo do seu negócio exige decisões{" "}
              <span className="italic text-[#636B46]">melhores.</span>
            </h2>

            <p className="text-[#121212]/50 text-base leading-relaxed max-w-md">
              Se sua empresa precisa crescer com mais clareza, margem, estrutura e capacidade de execução,
              vamos conversar.
            </p>

            {/* Social links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://instagram.com/rafaestima"
                target="_blank"
                rel="noopener noreferrer"
                className="text-caption text-[#121212]/40 hover:text-[#636B46] transition-colors border border-[#121212]/10 px-4 py-2"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/rafael-estima-553169161/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-caption text-[#121212]/40 hover:text-[#636B46] transition-colors border border-[#121212]/10 px-4 py-2"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-6 md:col-start-7"
          >
            {submitted ? (
              <div className="bg-[#E1DDD1] p-10 md:p-14 space-y-4">
                <p className="text-caption text-[#636B46] mb-2">Recebido</p>
                <h3 className="font-serif-display text-2xl md:text-3xl text-[#121212]">
                  Obrigado pelo seu interesse.
                </h3>
                <p className="text-[#121212]/50 text-sm leading-relaxed">
                  Recebemos suas informações. Nossa equipe analisará o momento do seu negócio e retornará
                  para avaliar a melhor forma de avançarmos.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#E1DDD1] p-8 md:p-12 space-y-6">
                <p className="text-caption text-[#636B46] mb-4">Formulário de qualificação</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Nome" required className={inputClass} />
                  <input name="company" value={form.company} onChange={handleChange} placeholder="Empresa" required className={inputClass} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input name="role" value={form.role} onChange={handleChange} placeholder="Cargo" className={inputClass} />
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="E-mail" required className={inputClass} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="WhatsApp" className={inputClass} />
                  <input name="segment" value={form.segment} onChange={handleChange} placeholder="Segmento" className={inputClass} />
                </div>

                <select name="revenue_range" value={form.revenue_range} onChange={handleChange} className={selectClass}>
                  <option value="">Faixa de faturamento mensal</option>
                  {revenueOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>

                <textarea
                  name="main_challenge"
                  value={form.main_challenge}
                  onChange={handleChange}
                  placeholder="Principal desafio atual"
                  rows={3}
                  className={`${inputClass} resize-none`}
                />

                <textarea
                  name="goal_12_months"
                  value={form.goal_12_months}
                  onChange={handleChange}
                  placeholder="Objetivo para os próximos 12 meses"
                  rows={3}
                  className={`${inputClass} resize-none`}
                />

                <select name="referral_source" value={form.referral_source} onChange={handleChange} className={selectClass}>
                  <option value="">Como conheceu Rafael Estima</option>
                  {referralOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#636B46] text-[#F2F0E9] py-4 text-sm tracking-widest uppercase font-medium hover:bg-[#4e5537] transition-colors disabled:opacity-50"
                >
                  {loading ? "Enviando..." : "Quero agendar uma conversa"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
