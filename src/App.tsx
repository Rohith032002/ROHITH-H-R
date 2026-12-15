import { useState } from 'react';
import { PortfolioSectionKey, WorkProject } from './data/portfolioContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { BottomNavButton } from './components/BottomNavButton';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const [activeSection, setActiveSection] = useState<PortfolioSectionKey | null>(null);

  const scrollToWorkspace = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.getElementById('portfolio-workspace')?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }, 40);
  };

  const handleToggleSection = (section: PortfolioSectionKey) => {
    setActiveSection((prev) => {
      if (prev === section) {
        return null;
      }
      scrollToWorkspace();
      return section;
    });
  };

  const handleSelectFromNav = (section: PortfolioSectionKey) => {
    setActiveSection(section);
    scrollToWorkspace();
  };

  const handleCloseSection = () => {
    setActiveSection(null);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const handleGoContact = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('contact')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSelectFromNav}
      />

      <main className="flex-1">
        <HeroSection
          activeSection={activeSection}
          onToggleSection={handleToggleSection}
        />

        <div id="portfolio-workspace" className="scroll-mt-16">
          {activeSection === 'profile' && (
            <ProfileSection onClose={handleCloseSection} />
          )}
          {activeSection === 'works' && (
            <ProjectsSection
              onSelectProject={setSelectedProject}
              onCloseWorks={handleCloseSection}
            />
          )}
          {activeSection === 'certificates' && (
            <CertificatesSection onClose={handleCloseSection} />
          )}
          {activeSection === 'activities' && (
            <ActivitiesSection onClose={handleCloseSection} />
          )}
        </div>
      </main>

      <ContactSection />

      <BottomNavButton
        activeSection={activeSection}
        onSelectSection={handleSelectFromNav}
        onGoOverview={handleCloseSection}
        onGoContact={handleGoContact}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
