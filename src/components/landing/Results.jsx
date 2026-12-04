import React from "react";
import { CASES, CYCLE, INDICATORS, RESULTS_INTRO, SKILLS, WHATSAPP_URL } from "./content";

export default function Results() {
  return (
    <section id="resultados" className="re-section re-dark re-results">
      <div className="re-wrap">
        <div className="re-head">
          <div>
            <h2 className="re-h2">{RESULTS_INTRO.title}</h2>
            <p className="re-results__tag">{RESULTS_INTRO.tagline}</p>
          </div>
          <p className="re-head__text">{RESULTS_INTRO.text}</p>
        </div>

        <dl className="re-kpis">
          {INDICATORS.map((k) => (
            <div key={k.label} className={"re-kpis__item" + (k.current ? " is-current" : "")}>
              <dt>{k.value}</dt>
              <dd>
                {k.current && <span className="re-now">Hoje</span>}
                {k.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="re-results__block">
          <div className="re-results__blockhead">
            <h2 className="re-h2 re-h2--sm">Cases de negócios</h2>
            <ul className="re-legend" aria-label="Como ler os números">
              <li>
                <i aria-hidden="true" /> Resultados do período de atuação de Rafael
              </li>
              <li className="is-current">
                <i aria-hidden="true" /> Dimensão atual da rede
              </li>
            </ul>
          </div>
          <div className="re-cases">
            {CASES.map((c) => (
              <article key={c.name} className="re-case">
                <h3 className="re-h3">{c.name}</h3>
                <p className="re-case__area">{c.area}</p>
                <ul className="re-case__metrics">
                  {c.metrics.map((m) => (
                    <li key={m.value + m.label} className={m.current ? "is-current" : undefined}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="re-case__text">{c.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="re-results__block">
          <h2 className="re-h2 re-h2--sm">Competências</h2>
          <ul className="re-skills">
            {SKILLS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className="re-cycle">
            <h3 className="re-h3">Do MVP à geração de valor</h3>
            <ol className="re-cycle__steps">
              {CYCLE.map((step, i) => (
                <li key={step}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="re-cycle__text">
              Uma atuação que percorre todo o ciclo de vida empresarial, combinando liderança
              executiva, experiência empreendedora e participação societária.
            </p>
          </div>
        </div>

        <div className="re-results__cta">
          <p className="re-h2 re-h2--sm">Vamos conversar sobre o próximo estágio do seu negócio.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="re-btn re-btn--light">
            Entre em contato
          </a>
        </div>
      </div>
    </section>
  );
}
