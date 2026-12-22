import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import PluginsSection from './components/PluginsSection';
import ExperienceSection from './components/ExperienceSection';
import PublicationsSection from './components/PublicationsSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';
import PluginsPage from './pages/PluginsPage';
import PortfolioPage from './pages/PortfolioPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AboutPage from './pages/AboutPage';
import ResearchPage from './pages/ResearchPage';
import ContactPage from './pages/ContactPage';
import { usePathname } from './router';
import type { ThemeMode } from './types';

const THEME_STORAGE_KEY = 'samrat-portfolio-theme';

const App: React.FC = () => {
  const pathname = usePathname();
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
      if (saved === 'dark' || saved === 'light' || saved === 'reading') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark-mode', 'light-mode', 'reading-mode');
    root.classList.add(`${theme}-mode`);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const renderPage = () => {
    if (pathname === '/plugins') return <PluginsPage />;
    if (pathname === '/portfolio') return <PortfolioPage />;
    if (pathname.startsWith('/portfolio/')) {
      const slug = pathname.replace('/portfolio/', '').replace(/\/+$/, '');
      return <ProjectDetailPage slug={slug} />;
    }
    if (pathname === '/about-me') return <AboutPage />;
    if (pathname === '/research') return <ResearchPage />;
    if (pathname === '/contact-me') return <ContactPage />;

    // Home page (`/`)
    return (
      <>
        <HeroSection />
        <SkillsSection />
        <PluginsSection />
        <ExperienceSection />
        <PublicationsSection />
        <ProjectsSection />
        <AchievementsSection />

        {/* Pre-Footer CTA & Contact Section */}
        <section
          id="contact"
          className="py-20 md:py-24 border-t border-[var(--border-muted)]"
          style={{ background: 'var(--cta-bg)' }}
        >
          <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="eyebrow block mb-3">LET'S WORK TOGETHER</span>
              <h2 className="font-display font-semibold text-4xl sm:text-5xl text-[var(--text-primary)] tracking-tight leading-tight mb-4">
                Need a scalable web app, WordPress plugin, or AI solution?
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)]">
                Available for full-time engineering roles, research collaborations, and freelance projects.
              </p>
            </div>

            <div className="theme-card rounded-3xl p-6 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </section>
      </>
    );
  };

  return (
    <div className="min-h-screen relative selection:bg-[#702fff]/30">
      <Navbar theme={theme} onThemeChange={setTheme} pathname={pathname} />
      <main>{renderPage()}</main>
      <Footer />
      <AiAssistant />
    </div>
  );
};

export default App;
