/**
 * About Section Component
 * Design: Minimalismo Corporativo Moderno
 * - Layout assimétrico com imagem à direita
 * - Tipografia clara e hierarquizada
 * - Linhas delgadas como divisores
 */

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Divisor */}
        <div className="h-px bg-border mb-16" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Conteúdo */}
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Sobre Mim
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Sou profissional de Tecnologia da Informação com formação em Ciência da Computação e pós-graduação em Análise de Dados e Desenvolvimento Multiplataforma.
              </p>

              <p>
                Possuo experiência em infraestrutura de TI, atuando na administração de redes, servidores e ambientes corporativos. Tenho vivência na gestão de Active Directory, implementação de firewall, VPN, rotinas de backup e virtualização de servidores.
              </p>

              <p>
                Meu foco está sempre em garantir a segurança, disponibilidade e desempenho dos sistemas. Além disso, possuo conhecimentos em análise de dados, com capacidade de organizar, interpretar e extrair informações relevantes para apoio na tomada de decisões.
              </p>

              <p>
                Busco constantemente aprimorar minhas habilidades e contribuir com soluções eficientes e confiáveis para ambientes corporativos.
              </p>
            </div>
          </div>

          {/* Imagem */}
          <div className="flex justify-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663397146966/mvFkYJM4NFm4gD3pb2ksM3/infrastructure-visual-crdPiCn4xapqKUQf9Q7QeZ.webp"
              alt="Visualização de Infraestrutura"
              className="w-full max-w-md rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
