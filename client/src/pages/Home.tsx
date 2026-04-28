/**
 * Home Page - Portfólio de Gustavo Pavanelli
 * Design: Minimalismo Corporativo Moderno
 * 
 * Seções:
 * - Header (navegação fixa)
 * - Hero (apresentação principal)
 * - About (sobre o profissional)
 * - Skills (habilidades técnicas)
 * - Projects (projetos)
 * - Contact (contato)
 * - Footer (rodapé)
 */

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
