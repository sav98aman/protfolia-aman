import React, { useEffect } from 'react';
const Hero = React.lazy(() => import('./components/Hero'));
const Experience = React.lazy(() => import('./components/Experience'));
const Skills = React.lazy(() => import('./components/Skills'));
const Projects = React.lazy(() => import('./components/Projects'));
const ImpactStats = React.lazy(() => import('./components/ImpactStats'));
const SystemDiagram = React.lazy(() => import('./components/SystemDiagram'));
const Navbar = React.lazy(() => import('./components/Navbar'));
const GithubActivity = React.lazy(() => import('./components/GithubActivity'));
const CodeShowcase = React.lazy(() => import('./components/CodeShowcase'));
const Contact = React.lazy(() => import('./components/Contact'));
const JobMatcher = React.lazy(() => import('./components/JobMatcher'));
const BackgroundAnimation = React.lazy(() => import('./components/BackgroundAnimation'));

import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const InvestorModal = React.lazy(() => import('./components/InvestorModal'));

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isInvestorOpen, setIsInvestorOpen] = React.useState(window.location.hash === '#investors');

  useEffect(() => {
    const handleHashChange = () => {
      setIsInvestorOpen(window.location.hash === '#investors');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (isInvestorOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isInvestorOpen]);

  useEffect(() => {
    // Smooth intro for sections
    gsap.utils.toArray('.section-fade').forEach((section) => {
      gsap.fromTo(section,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <main className="selection:bg-primary/30 min-h-screen relative">
      <React.Suspense fallback={<div className="h-screen bg-background" />}>
        <BackgroundAnimation />
        <Navbar />
        <Hero />

        <div className="section-fade">
          <ImpactStats />
        </div>

        <div id="experience" className="section-fade">
          <Experience />
        </div>

        <div className="section-fade">
          <CodeShowcase />
        </div>

        <div id="system" className="section-fade">
          <SystemDiagram />
        </div>

        <div className="section-fade">
          <GithubActivity />
        </div>

        <div id="skills" className="section-fade">
          <Skills />
        </div>

        <div id="projects" className="section-fade">
          <Projects />
        </div>

        <div id="job-matcher" className="section-fade">
          <JobMatcher />
        </div>

        <div id="contact" className="section-fade">
          <Contact />
        </div>

        <AnimatePresence>
          {isInvestorOpen && (
            <InvestorModal
              isOpen={isInvestorOpen}
              onClose={() => {
                setIsInvestorOpen(false);
                window.location.hash = '';
              }}
            />
          )}
        </AnimatePresence>
      </React.Suspense>

      <footer className="py-24 border-t border-border/20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-foreground/40 text-sm mb-4">
          © {new Date().getFullYear()} Aman Kumar. Software Developer.
        </p>
        <div className="flex justify-center gap-6 text-foreground/30">
          <a href="https://linkedin.com" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="https://github.com" className="hover:text-primary transition-colors">GitHub</a>
          <a href="mailto:aman.kum.verma98@gmail.com" className="hover:text-primary transition-colors">Email</a>
        </div>
      </footer>
    </main>
  );
}



export default App;
