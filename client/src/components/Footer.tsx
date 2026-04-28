/**
 * Footer Component
 * Design: Minimalismo Corporativo Moderno
 * - Simples e limpo
 * - Links úteis
 * - Copyright
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        {/* Divisor */}
        <div className="h-px bg-background/20 mb-8" />

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Sobre */}
          <div>
            <h3
              className="text-lg font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Gustavo Pavanelli
            </h3>
            <p className="text-background/70 text-sm">
              Analista de Infraestrutura de TI com especialização em Análise de Dados
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-background/70 hover:text-background transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#skills" className="text-background/70 hover:text-background transition-colors">
                  Habilidades
                </a>
              </li>
              <li>
                <a href="#projects" className="text-background/70 hover:text-background transition-colors">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#contact" className="text-background/70 hover:text-background transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="font-semibold mb-4">Redes Sociais</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/GustavoMar2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/gustavo-pavanelli/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/pavanellig/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="h-px bg-background/20 mb-8" />
        <div className="text-center text-sm text-background/70">
          <p>
            &copy; {currentYear} Gustavo Pavanelli. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
