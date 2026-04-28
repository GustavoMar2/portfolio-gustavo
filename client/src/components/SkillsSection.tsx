/**
 * Skills Section Component
 * Design: Minimalismo Corporativo Moderno
 * - Badges tipográficas para categorizar skills
 * - Grid responsivo
 * - Hover effects sutis
 */

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'Infraestrutura & Redes',
      skills: [
        'Windows Server',
        'Active Directory',
        'GPO',
        'Gerenciamento de Usuários',
        'Compartilhamentos',
        'Firewall (PFSense)',
        'VPN',
        'Virtualização (Proxmox)',
        'Hyper-V',
      ],
    },
    {
      title: 'Administração & Segurança',
      skills: [
        'Backup & Recovery',
        'Monitoramento de Sistemas',
        'Inventário de Equipamentos',
        'Configuração de Rede',
        'Suporte Técnico',
        'Manutenção de Ambientes',
        'Segurança de Dados',
      ],
    },
    {
      title: 'Análise de Dados',
      skills: [
        'Análise de Dados',
        'Organização de Dados',
        'Interpretação de Informações',
        'Tomada de Decisões',
        'Relatórios',
      ],
    },
    {
      title: 'Desenvolvimento & Scripting',
      skills: [
        'Scripts .bat',
        'Backup Automation',
        'Log Generation',
        'Desenvolvimento Multiplataforma',
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Divisor */}
        <div className="h-px bg-border mb-16" />

        <h2
          className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Habilidades
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-background p-8 rounded-lg border border-border">
              <h3
                className="text-xl font-bold text-foreground mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded transition-all duration-300 hover:shadow-md hover:scale-105 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
