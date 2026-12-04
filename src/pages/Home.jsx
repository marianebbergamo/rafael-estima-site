import React from "react";
import "@/landing.css";
import {
  Areas,
  Career,
  Footer,
  Hero,
  Method,
  Navbar,
  Testimonials,
  Today,
  WhatsAppFloat,
} from "@/components/landing/Sections";
import Contact from "@/components/landing/Contact";
import Results from "@/components/landing/Results";

export default function Home() {
  return (
    <div className="re">
      <a href="#contato" className="re-skip">
        Ir para o contato
      </a>
      <Navbar />
      <main>
        <Hero />
        <Career />
        <Today />
        <Results />
        <Areas />
        <Method />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
