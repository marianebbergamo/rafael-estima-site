import React, { useEffect, useRef, useState } from "react";
import {
  AREAS,
  AXIS_YEARS,
  CAREER,
  FORMATS,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  METHOD,
  NAV_LINKS,
  STATS,
  TIMELINE_END,
  TIMELINE_START,
  VIDEOS,
  WHATSAPP_URL,
} from "./content";

/* Marca o elemento como visível uma única vez, quando entra na tela. */
function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

export function Navbar() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={"re-nav" + (solid ? " is-solid" : "")}>
      <div className="re-wrap re-nav__row">
        <a href="#topo" className="re-nav__brand">
          Rafael Estima
        </a>
        <nav className="re-nav__links" aria-label="Seções da página">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="re-btn re-btn--light re-btn--sm">
          Agendar conversa
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="topo" className="re-hero re-dark">
      <div className="re-wrap re-hero__grid">
        <div className="re-hero__text">
          <h1 className="re-h1">Estrategista que já operou mais de 120 business units.</h1>
          <p className="re-lede">
            Em 16 anos, fui de gestor de clínicas a CEO de uma holding de saúde com faturamento
            anual acima de R$ 270 milhões. Hoje atuo ao lado de empresários, sócios e lideranças
            que precisam crescer com margem, estrutura e execução.
          </p>
          <div className="re-hero__cta">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="re-btn re-btn--light">
              Agendar uma conversa
            </a>
            <a href="#trajetoria" className="re-btn re-btn--ghost">
              Ver a trajetória
            </a>
          </div>
        </div>
        <div className="re-hero__photo">
          <img
            src="/images/hero-portrait.jpg"
            alt="Rafael Estima, de braços cruzados, em retrato preto e branco"
            width="683"
            height="1024"
            fetchpriority="high"
          />
        </div>
      </div>
      <div className="re-wrap">
        <dl className="re-stats">
          {STATS.map((s) => (
            <div key={s.value} className="re-stats__item">
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const TOTAL_MONTHS = (TIMELINE_END - TIMELINE_START + 1) * 12;
const monthIndex = ([year, month]) => (year - TIMELINE_START) * 12 + (month - 1);

export function Career() {
  const [ref, inView] = useInView();
  return (
    <section id="trajetoria" className="re-section re-dark re-career">
      <div className="re-wrap">
        <div className="re-head">
          <h2 className="re-h2">Dezesseis anos no mesmo grupo, de gestor de clínicas a CEO.</h2>
          <p className="re-head__text">
            Entre 2009 e 2025, cresci dentro de um único grupo de saúde, franchising e serviços.
            Assumi marcas, redes e responsabilidades cada vez maiores, até a direção da holding.
            É dessa prática que vem o que levo hoje para outros negócios.
          </p>
        </div>

        <div ref={ref} className={"re-gantt" + (inView ? " is-in" : "")}>
          <div className="re-gantt__axis" aria-hidden="true">
            <span />
            <div className="re-gantt__years">
              {AXIS_YEARS.map((y) => (
                <i key={y} style={{ left: `${(((y - TIMELINE_START) * 12) / TOTAL_MONTHS) * 100}%` }}>
                  {y}
                </i>
              ))}
            </div>
          </div>
          <ol className="re-gantt__rows">
            {CAREER.map((job, i) => {
              const start = monthIndex(job.start) / TOTAL_MONTHS;
              const end = job.end ? monthIndex(job.end) / TOTAL_MONTHS : 1;
              const cls =
                "re-gantt__bar" +
                (job.highlight ? " is-highlight" : "") +
                (job.current ? " is-current" : "");
              return (
                <li key={job.brand} className="re-gantt__row">
                  <div className="re-gantt__label">
                    <strong>{job.brand}</strong>
                    <span>
                      {job.role}, {job.period}
                    </span>
                  </div>
                  <div className="re-gantt__track" aria-hidden="true">
                    <div
                      className={cls}
                      style={{
                        left: `${start * 100}%`,
                        width: `${(end - start) * 100}%`,
                        transitionDelay: `${i * 90}ms`,
                      }}
                    />
                  </div>
                  <p className="re-gantt__text">{job.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Today() {
  return (
    <section className="re-section re-today">
      <div className="re-wrap re-today__grid">
        <div className="re-today__photo">
          <img
            src="/images/about-portrait.jpg"
            alt="Rafael Estima sentado, em retrato preto e branco"
            width="683"
            height="1024"
            loading="lazy"
          />
        </div>
        <div className="re-today__body">
          <h2 className="re-h2">Também formo gestores, empreendedores e sucessores.</h2>
          <p>
            Ao longo da carreira, desenvolvi mais de 300 profissionais de saúde em gestores. Levei
            a mesma prática para a educação, como Diretor Executivo e professor de graduação em
            estratégia, empreendedorismo e gestão de negócios na PIB Education.
          </p>
          <p>
            No trabalho de pertencimento e engajamento com a graduação, 25% dos alunos se tornaram
            empreendedores e outros 25% passaram a atuar como sucessores nos negócios da família.
          </p>
          <dl className="re-facts">
            <div>
              <dt>Formação</dt>
              <dd>Executive MBA, StartSe</dd>
              <dd>Bacharelado em Administração, Economia e Gestão Empresarial, Universidade Paulista</dd>
            </div>
            <div>
              <dt>Onde mais entrego</dt>
              <dd>
                Governança e P&amp;L, estratégia e OKRs, expansão de redes e franquias, eficiência
                operacional e desenvolvimento de lideranças
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section id="atuacao" className="re-section re-areas">
      <div className="re-wrap">
        <div className="re-head">
          <h2 className="re-h2">Onde posso contribuir com o seu negócio.</h2>
          <p className="re-head__text">
            Negócios não crescem só com mais faturamento. Crescem com margem, direção, processos,
            liderança e capacidade de execução. O trabalho mira três resultados: e-Performance,
            margem e recorrência.
          </p>
        </div>
        <ul className="re-areas__list">
          {AREAS.map((a) => (
            <li key={a.title} className="re-areas__item">
              <h3 className="re-h3">{a.title}</h3>
              <p>{a.forWhom}</p>
              <ul>
                {a.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="re-formats">
          <h2 className="re-h2 re-h2--sm">Quatro formatos de trabalho.</h2>
          <div className="re-formats__grid">
            {FORMATS.map((f) => (
              <article key={f.title} className="re-format">
                <h3 className="re-h3">{f.title}</h3>
                <p>{f.text}</p>
                <p className="re-format__fit">
                  <span>Indicado para</span> {f.fit}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section id="metodo" className="re-section re-dark re-method">
      <div className="re-wrap re-method__grid">
        <div className="re-method__photo">
          <img
            src="/images/method-portrait.jpg"
            alt="Rafael Estima em perfil, em retrato preto e branco"
            width="683"
            height="1024"
            loading="lazy"
          />
        </div>
        <div>
          <h2 className="re-h2">Da intenção à execução.</h2>
          <p className="re-head__text">
            Estratégia só tem valor quando vira decisão, rotina e resultado. Todo trabalho segue
            quatro etapas, nesta ordem.
          </p>
          <ol className="re-steps">
            {METHOD.map((m, i) => (
              <li key={m.title}>
                <span className="re-steps__n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="re-h3">{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Video({ id, n }) {
  const [playing, setPlaying] = useState(false);
  const title = `Depoimento ${n} sobre o trabalho de Rafael Estima`;
  return (
    <div className="re-video">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Assistir: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="re-video__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="depoimentos" className="re-section re-testimonials">
      <div className="re-wrap">
        <div className="re-head">
          <h2 className="re-h2">Quem construiu resultados ao meu lado.</h2>
          <p className="re-head__text">
            Seis depoimentos em vídeo de pessoas que trabalharam comigo. Toque para assistir.
          </p>
        </div>
        <div className="re-videos">
          {VIDEOS.map((id, i) => (
            <Video key={id} id={id} n={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="re-footer re-dark">
      <div className="re-wrap re-footer__row">
        <div>
          <p className="re-nav__brand">Rafael Estima</p>
          <p className="re-footer__tag">
            Estratégia, crescimento e execução para negócios que precisam evoluir com resultado.
          </p>
        </div>
        <nav className="re-footer__links" aria-label="Rodapé">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contato">Contato</a>
        </nav>
        <nav className="re-footer__links" aria-label="Redes sociais">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </nav>
      </div>
      <div className="re-wrap re-footer__legal">
        <p>© {new Date().getFullYear()} Rafael Estima. Balneário Camboriú, SC.</p>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="re-wa"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path
          d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
