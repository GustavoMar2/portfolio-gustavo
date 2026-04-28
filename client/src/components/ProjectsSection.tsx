/**
 * Projects Section Component
 * Design: Minimalismo Corporativo Moderno
 * - Cards com borders sutis
 * - Hover effects elegantes
 * - Espaço generoso entre elementos
 */

export default function ProjectsSection() {
  const projects = [
    {
      title: 'Projetos em Desenvolvimento',
      description: 'Estou desenvolvendo projetos próprios para demonstrar minhas habilidades em análise de dados e desenvolvimento. Em breve, mais detalhes sobre esses projetos estarão disponíveis aqui.',
      technologies: ['Análise de Dados', 'Python', 'SQL'],
      status: 'Em Progresso',
    },
    {
      title: 'Portfólio Digital',
      description: 'Este portfólio foi desenvolvido com as melhores práticas de design moderno e responsividade. Reflete minha abordagem profissional e atenção aos detalhes.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      status: 'Concluído',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Divisor */}
        <div className="h-px bg-border mb-16" />

        <h2
          className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Projetos
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-secondary p-8 rounded-lg border border-border hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-start justify-between mb-4">
                <h3
                  className="text-2xl font-bold text-foreground flex-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {project.title}
                </h3>
                <span className="ml-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">
                  {project.status}
                </span>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-background border border-border text-foreground text-xs font-medium rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Chamada para ação */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            Acompanhe meu GitHub para ver mais projetos e contribuições
          </p>
          <a
            href="https://github.com/GustavoMar2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Visitar GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
