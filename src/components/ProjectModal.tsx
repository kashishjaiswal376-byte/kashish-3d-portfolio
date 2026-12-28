import { X, Code2, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface Props {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="celestial-glass max-w-2xl w-full rounded-2xl p-6 md:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-[#d4af37]/20 text-[#faf6ef]"
          aria-label="Close Project Details"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#d4af37]/15 text-[#f3d27a] border border-[#d4af37]/30 mb-3">
          {project.category}
        </span>

        <h3 className="font-display text-2xl md:text-3xl font-bold text-[#faf6ef] mb-3">
          {project.title}
        </h3>

        <p className="text-[#d8dee9] text-sm md:text-base mb-5">{project.shortDescription}</p>

        <div className="p-4 rounded-xl bg-[#05070f]/70 border border-[#d4af37]/20 mb-5">
          <h4 className="text-xs uppercase tracking-wider text-[#d4af37] font-bold mb-1">
            Problem Solved
          </h4>
          <p className="text-sm text-[#faf6ef]/90">{project.problemSolved}</p>
        </div>

        <div className="mb-5">
          <h4 className="text-xs uppercase tracking-wider text-[#d4af37] font-bold mb-2.5 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Key Features
          </h4>
          <ul className="space-y-2">
            {project.features.map((feat, i) => (
              <li key={i} className="text-sm text-[#d8dee9] flex items-start gap-2">
                <span className="text-[#ff6b35] mt-1">•</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="text-xs uppercase tracking-wider text-[#d4af37] font-bold mb-2 flex items-center gap-1.5">
            <Layers className="w-4 h-4" /> Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-[#0b1124] border border-[#d4af37]/25 text-[#f3d27a]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#05070f] bg-gradient-to-r from-[#d4af37] to-[#ff6b35]"
          >
           <Code2 className="w-4 h-4"/> GitHub Repository
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#faf6ef] border border-[#d4af37]/35 hover:bg-[#d4af37]/10"
          >
            <ExternalLink className="w-4 h-4" /> Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
