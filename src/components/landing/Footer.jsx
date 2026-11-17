import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#121212] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-serif-display text-2xl text-[#F2F0E9]">Rafael Estima</p>
            <p className="text-[#F2F0E9]/40 text-sm leading-relaxed max-w-xs">
              Estratégia, crescimento e execução para negócios que precisam evoluir com resultado.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-3 md:col-start-6 space-y-3">
            <p className="text-caption text-[#636B46] mb-4">Navegação</p>
            <a href="#sobre" className="block text-[#F2F0E9]/50 text-sm hover:text-[#F2F0E9] transition-colors">Sobre</a>
            <a href="#atuacao" className="block text-[#F2F0E9]/50 text-sm hover:text-[#F2F0E9] transition-colors">Frentes de atuação</a>
            <a href="#metodo" className="block text-[#F2F0E9]/50 text-sm hover:text-[#F2F0E9] transition-colors">Método</a>
            <a href="#resultados" className="block text-[#F2F0E9]/50 text-sm hover:text-[#F2F0E9] transition-colors">Resultados</a>
            <a href="#contato" className="block text-[#F2F0E9]/50 text-sm hover:text-[#F2F0E9] transition-colors">Contato</a>
          </div>

          {/* Social */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-caption text-[#636B46] mb-4">Redes</p>
            <a
              href="https://instagram.com/rafaestima"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[#F2F0E9]/50 text-sm hover:text-[#F2F0E9] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com/in/rafaelestima"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[#F2F0E9]/50 text-sm hover:text-[#F2F0E9] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="border-t border-[#F2F0E9]/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-[#F2F0E9]/30 text-xs">
            © {new Date().getFullYear()} Rafael Estima. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#F2F0E9]/30 text-xs hover:text-[#F2F0E9]/50 transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="text-[#F2F0E9]/30 text-xs hover:text-[#F2F0E9]/50 transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
