import { useEffect } from 'react';
import SpotlightBackground from '@/components/SpotlightBackground';
import Header from '@/components/Header';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import Footer from '@/components/Footer';
import { personalInfo } from '@/data/portfolio';

const Index = () => {
  useEffect(() => {
    // Set page title
    document.title = `${personalInfo.name} | ${personalInfo.title}`;
    
    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', personalInfo.tagline);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = personalInfo.tagline;
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="relative">
      <SpotlightBackground />
      
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <a
          href="#content"
          className="absolute left-0 top-0 block -translate-x-full rounded bg-gradient-to-br from-primary to-teal-glow px-4 py-3 text-sm font-bold uppercase tracking-widest text-primary-foreground focus-visible:translate-x-0"
        >
          Skip to Content
        </a>
        
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Header />
          
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
