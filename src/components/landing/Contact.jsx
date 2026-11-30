import React from "react";
import { INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from "./content";

export default function Contact() {
  return (
    <section id="contato" className="re-section re-contact">
      <div className="re-wrap re-contact__intro">
        <h2 className="re-h2">O próximo ciclo do seu negócio exige decisões melhores.</h2>
        <p>
          Se a sua empresa precisa crescer com mais clareza, margem, estrutura e capacidade de
          execução, vamos conversar pelo WhatsApp.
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
    </section>
  );
}
