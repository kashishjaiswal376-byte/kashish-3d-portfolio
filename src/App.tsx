import { useState, useEffect, useRef, Suspense } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download, Code2, Briefcase, Mail, Orbit, ArrowUp, Check, Copy } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from './data/portfolioData';
import Navbar from './components/Navbar';
import CelestialCanvas from './components/CelestialCanvas';
import AboutSkillsSection from './components/AboutSkillsSection';
import ProjectsContactSection from './components/ProjectsContactSection';
import ProjectModal from './components/ProjectModal';
import FooterStar from './components/FooterStar';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { personal } = PORTFOLIO_CONFIG;
  const [cursor, setCursor] = useState({ x: -300, y: -300 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 82%', once: true },
          }
        );
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-[#05070f] text-[#faf6ef]">
      <Navbar />
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden lg:block"
        style={{
          background: `radial-gradient(420px circle at ${cursor.x}px ${cursor.y}px, rgba(212, 175, 55, 0.09), transparent 75%)`,
        }}
      />

      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[radial-gradient(circle_at_75%_45%,rgba(255,107,53,0.14),rgba(11,17,36,0.7)_48%,#05070f_85%)]"
      >
        <Suspense fallback={null}>
          <CelestialCanvas />
        </Suspense>
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
                    className="max-w-2xl mt-36 lg:mt-0 bg-[#05070f]/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none p-5 sm:p-6 lg:p-0 rounded-3xl border border-[#d4af37]/25 lg:border-none shadow-2xl lg:shadow-none"

          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-[#f3d27a] text-xs font-semibold mb-5">
              <Orbit className="w-4 h-4" /> IGDTUW • B.Tech ECE with Artificial Intelligence
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] gold-gradient-text mb-5">
              {personal.headline}
            </h1>
            <p className="text-base md:text-lg text-[#d8dee9] leading-relaxed mb-8 max-w-xl">
              {personal.tagline}
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-[#05070f] bg-gradient-to-r from-[#d4af37] to-[#ff6b35]"
              >
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={personal.resumePdfPath}
                download="Kashish_Jaiswal_Resume.pdf"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-[#faf6ef] bg-white/5 border border-[#d4af37]/35"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0b1124]/80 border border-white/10 text-sm text-[#faf6ef]"
              >
                <Code2 className="w-4 h-4 text-[#d4af37]" /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0b1124]/80 border border-white/10 text-sm text-[#faf6ef]"
              >
                <Briefcase className="w-4 h-4 text-[#d4af37]" /> LinkedIn
              </a>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0b1124]/80 border border-white/10 hover:border-[#d4af37] text-sm text-[#faf6ef] transition-all cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#d4af37]" />}
                {copied ? 'Email Copied!' : personal.email}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <AboutSkillsSection />
      <ProjectsContactSection onSelectProject={setSelectedProject} />

      <footer className="py-14 bg-[#05070f] border-t border-[#d4af37]/20 text-center">
        <div className="max-w-7xl mx-auto px-6 space-y-5">
          <Suspense fallback={null}>
            <FooterStar />
          </Suspense>
          <p className="font-display text-lg font-bold tracking-widest text-[#faf6ef]">
            {personal.name.toUpperCase()}
          </p>
          <p className="text-xs text-[#d8dee9]">
            {personal.degree} • {personal.college}
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full bg-white/5 text-[#faf6ef]"
            >
              <Code2 className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full bg-white/5 text-[#faf6ef]"
            >
              <Briefcase className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="p-2.5 rounded-full bg-white/5 text-[#faf6ef]"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#hero"
              aria-label="Back to Top"
              className="p-2.5 rounded-full bg-[#d4af37]/20 text-[#f3d27a]"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[11px] text-[#d8dee9]/60 pt-4">
            © {new Date().getFullYear()} {personal.name}. Engineered with React, TypeScript & Three.js.
          </p>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
