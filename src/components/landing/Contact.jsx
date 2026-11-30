import React, { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { INSTAGRAM_URL, LINKEDIN_URL, REFERRAL_OPTIONS, REVENUE_OPTIONS, WHATSAPP_URL } from "./content";

const EMPTY = {
  name: "",
  company: "",
  role: "",
  email: "",
  whatsapp: "",
  segment: "",
  revenue_range: "",
  main_challenge: "",
  goal_12_months: "",
  referral_source: "",
};

function Field({ label, name, optional, children }) {
  return (
    <label className="re-field" htmlFor={`f-${name}`}>
      <span>
        {label}
        {optional ? <em> (opcional)</em> : null}
      </span>
      {children}
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const bind = (name) => ({
    id: `f-${name}`,
    name,
    value: form[name],
    onChange: (e) => setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const { error } = await supabase.from("rafael_estima_leads").insert(form);
      if (error) throw error;
      setForm(EMPTY);
      setStatus("sent");
    } catch (err) {
      console.error("Falha ao enviar o formulário de contato", err);
      setStatus("error");
    }
  };

  return (
    <section id="contato" className="re-section re-contact">
      <div className="re-wrap re-contact__grid">
        <div className="re-contact__intro">
          <h2 className="re-h2">O próximo ciclo do seu negócio exige decisões melhores.</h2>
          <p>
            Se a sua empresa precisa crescer com mais clareza, margem, estrutura e capacidade de
            execução, vamos conversar. Conte em que momento o negócio está e eu retorno para
            agendarmos.
          </p>
          <a className="re-btn re-btn--light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Chamar no WhatsApp
          </a>
          <p className="re-contact__social">
            Também estou no{" "}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{" "}
            e no{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            .
          </p>
        </div>

        {status === "sent" ? (
          <div className="re-form re-form--done" role="status">
            <h3 className="re-h3">Mensagem enviada.</h3>
            <p>Recebi seus dados e retorno em breve para agendarmos a conversa.</p>
            <button type="button" className="re-btn re-btn--outline" onClick={() => setStatus("idle")}>
              Enviar outra mensagem
            </button>
          </div>
        ) : (
          <form className="re-form" onSubmit={submit}>
            <div className="re-form__grid">
              <Field label="Nome" name="name">
                <input type="text" autoComplete="name" required {...bind("name")} />
              </Field>
              <Field label="E-mail" name="email">
                <input type="email" autoComplete="email" required {...bind("email")} />
              </Field>
              <Field label="Empresa" name="company">
                <input type="text" autoComplete="organization" required {...bind("company")} />
              </Field>
              <Field label="WhatsApp" name="whatsapp" optional>
                <input type="tel" autoComplete="tel" inputMode="tel" {...bind("whatsapp")} />
              </Field>
              <Field label="Cargo" name="role" optional>
                <input type="text" autoComplete="organization-title" {...bind("role")} />
              </Field>
              <Field label="Segmento" name="segment" optional>
                <input type="text" {...bind("segment")} />
              </Field>
              <Field label="Faturamento mensal" name="revenue_range" optional>
                <select {...bind("revenue_range")}>
                  <option value="">Selecione</option>
                  {REVENUE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Como me conheceu" name="referral_source" optional>
                <select {...bind("referral_source")}>
                  <option value="">Selecione</option>
                  {REFERRAL_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="re-form__wide">
                <Field label="Principal desafio hoje" name="main_challenge" optional>
                  <textarea rows={3} {...bind("main_challenge")} />
                </Field>
              </div>
              <div className="re-form__wide">
                <Field label="Objetivo para os próximos 12 meses" name="goal_12_months" optional>
                  <textarea rows={3} {...bind("goal_12_months")} />
                </Field>
              </div>
            </div>

            {status === "error" ? (
              <p className="re-form__error" role="alert">
                Não foi possível enviar agora. Tente de novo em instantes ou{" "}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  chame no WhatsApp
                </a>
                .
              </p>
            ) : null}

            <button type="submit" className="re-btn re-btn--olive" disabled={status === "sending"}>
              {status === "sending" ? "Enviando…" : "Enviar e agendar conversa"}
            </button>
            <p className="re-form__note">Seus dados são usados apenas para retornar este contato.</p>
          </form>
        )}
      </div>
    </section>
  );
}
