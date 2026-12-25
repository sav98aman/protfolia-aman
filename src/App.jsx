import React, { useEffect, useState } from 'react';
const Hero = React.lazy(() => import('./components/Hero'));
const Experience = React.lazy(() => import('./components/Experience'));
const Skills = React.lazy(() => import('./components/Skills'));
const Projects = React.lazy(() => import('./components/Projects'));
const SystemDiagram = React.lazy(() => import('./components/SystemDiagram'));
const Navbar = React.lazy(() => import('./components/Navbar'));
const GithubActivity = React.lazy(() => import('./components/GithubActivity'));
const CodeShowcase = React.lazy(() => import('./components/CodeShowcase'));
const Contact = React.lazy(() => import('./components/Contact'));
const JobMatcher = React.lazy(() => import('./components/JobMatcher'));
const BackgroundAnimation = React.lazy(() => import('./components/BackgroundAnimation'));
const AdminResumeModal = React.lazy(() => import('./components/AdminResumeModal'));
const AmanAIChatPopup = React.lazy(() => import('./components/AmanAIChatPopup'));

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    // Check if URL has #admin or /admin
    const checkAdminRoute = () => {
      if (window.location.hash === '#admin' || window.location.pathname === '/admin') {
        setIsAdminOpen(true);
      }
    };
    checkAdminRoute();

    window.addEventListener('hashchange', checkAdminRoute);

    // Listen to custom event dispatched from Terminal or buttons
    const handleOpenAdmin = () => setIsAdminOpen(true);
    window.addEventListener('open-admin-portal', handleOpenAdmin);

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

    return () => {
      window.removeEventListener('hashchange', checkAdminRoute);
      window.removeEventListener('open-admin-portal', handleOpenAdmin);
    };
  }, []);

  const closeAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <main className="selection:bg-primary/30 min-h-screen relative">
      <React.Suspense fallback={<div className="h-screen bg-background" />}>
        <BackgroundAnimation />
        <div className="relative z-10">
        <Navbar />
        <Hero />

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
        </div>

        {/* Floating AI Copilot Chat Popup */}
        <AmanAIChatPopup />

        {/* Private Admin Resume Control Modal */}
        <AdminResumeModal isOpen={isAdminOpen} onClose={closeAdmin} />
      </React.Suspense>

      <footer className="relative z-10 py-14 sm:py-20 px-4 border-t border-border/20 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-foreground/50 text-sm mb-4 font-mono">
          © {new Date().getFullYear()} Aman Kumar. High-Scale Fintech & Backend Developer.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-foreground/40 text-xs sm:text-sm font-medium">
          <a
            href="https://www.linkedin.com/in/aman-kumar-201b3016b/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/sav98aman"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://leetcode.com/u/AMAN9852/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-400 transition-colors flex items-center gap-1"
          >
            <Code2 size={14} /> LeetCode
          </a>
          <a
            href="mailto:aman.kum.verma98@gmail.com"
            className="hover:text-primary transition-colors"
          >
            Email
          </a>
        </div>

        {/* Subtle Private Admin Trigger for Aman */}
        <div className="mt-8">
          <button
            onClick={() => setIsAdminOpen(true)}
            title="Admin Resume Control Panel"
            className="text-[11px] font-mono text-foreground/20 hover:text-foreground/50 transition-colors inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:bg-surface-lighter"
          >
            <Shield size={11} /> Admin Control
          </button>
        </div>
      </footer>
    </main>
  );
}

export default App;
