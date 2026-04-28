/**
 * Contact Section Component
 * Design: Minimalismo Corporativo Moderno
 * - Links de contato com ícones
 * - Redes sociais integradas
 * - Layout centrado e limpo
 */

import { Mail, Github, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function ContactSection() {
  const contactLinks = [
    {
      label: 'Email',
      value: 'gustavopavanelli.trab@gmail.com',
      href: 'mailto:gustavopavanelli.trab@gmail.com',
      icon: Mail,
    },
    {
      label: 'GitHub',
      value: 'GustavoMar2',
      href: 'https://github.com/GustavoMar2',
      icon: Github,
    },
    {
      label: 'LinkedIn',
      value: 'Gustavo Pavanelli',
      href: 'https://www.linkedin.com/in/gustavo-pavanelli/',
      icon: Linkedin,
    },
    {
      label: 'Instagram',
      value: '@pavanellig',
      href: 'https://www.instagram.com/pavanellig/',
      icon: Instagram,
    },
    {
      label: 'Facebook',
      value: 'Gustavo Pavanelli',
      href: 'https://www.facebook.com/gustavo.pavanelli.92/',
      icon: Facebook,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Divisor */}
        <div className="h-px bg-border mb-16" />

        <div className="max-w-2xl mx-auto text-center">
          <h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Vamos Conversar
          </h2>

          <p className="text-muted-foreground text-lg mb-12">
            Tenho interesse em oportunidades de trabalho, projetos desafiadores e colaborações. Sinta-se à vontade para entrar em contato através dos canais abaixo.
          </p>

          {/* Links de Contato */}
          <div className="space-y-4 mb-12">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 p-4 bg-background border border-border rounded-lg hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
                >
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">{link.value}</span>
                </a>
              );
            })}
          </div>

          {/* CTA Principal */}
          <a
            href="mailto:gustavopavanelli.trab@gmail.com"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Enviar Email
          </a>
        </div>
      </div>
    </section>
  );
}
