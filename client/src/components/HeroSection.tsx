/**
 * Hero Section Component
 * Design: Minimalismo Corporativo Moderno
 * - Background com imagem gerada (gradiente azul-cinza)
 * - Tipografia grande e clara (Playfair Display)
 * - CTA com efeito hover
 * - Espaço generoso
 */

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663397146966/mvFkYJM4NFm4gD3pb2ksM3/hero-background-XQV8uV7SRjdnLDkkxsJRDC.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay para melhor legibilidade */}
      <div className="absolute inset-0 bg-black/20" />

      <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
        <div className="mb-8 animate-fade-in">
          <h1
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Analista de Infraestrutura de TI
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed">
            Especialista em administração de redes, servidores e ambientes corporativos com foco em segurança, disponibilidade e desempenho
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded transition-all duration-300 hover:shadow-lg hover:scale-105 inline-block"
          >
            Ver Projetos
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-white text-white font-semibold rounded hover:bg-white hover:text-primary transition-all duration-300 inline-block"
          >
            Entrar em Contato
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
