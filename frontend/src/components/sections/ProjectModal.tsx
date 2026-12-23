import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#070A14]/82 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#10172A] border border-[rgba(150,160,220,0.28)] shadow-[0_24px_80px_rgba(7,10,20,0.85)]"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-[#070A14]/80 border border-[rgba(150,160,220,0.3)] text-[#F4F6FF] hover:text-[#21D4FD] hover:border-[#21D4FD]/60 transition-colors"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>

            <ProjectThumbnail theme={project.visual_theme} code={project.code} />

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-[#9747FF]/20 border border-[#9747FF]/45 text-[#F4F6FF]">
                    {project.category}
                  </span>
                  {project.achievement_badge && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-[#21D4FD]/15 border border-[#21D4FD]/40 text-[#21D4FD]">
                      <Award className="w-3 h-3" />
                      {project.achievement_badge}
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="font-heading text-2xl sm:text-3xl font-bold text-[#F4F6FF]"
                >
                  {project.title}
                </h3>

                {project.event_or_context && (
                  <p className="font-mono text-xs text-[#E879F9]">
                    {project.event_or_context}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#A4ABC2] leading-relaxed">
                {project.full_description || project.short_description}
              </p>

              {/* Technologies */}
              <div className="space-y-2.5">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#21D4FD]">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg font-mono text-xs bg-[#151D33] border border-[rgba(150,160,220,0.22)] text-[#F4F6FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contributions */}
              {project.contributions.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#21D4FD]">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {project.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#A4ABC2]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#21D4FD] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Links */}
              <div className="pt-4 border-t border-[rgba(150,160,220,0.16)] flex flex-wrap items-center gap-3">
                {project.github_url ? (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading text-sm font-semibold bg-gradient-to-r from-[#9747FF] to-[#258BFF] text-[#F4F6FF] hover:opacity-95 transition-opacity"
                  >
                    <Github className="w-4 h-4" />
                    View Repository
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs bg-[#151D33] border border-[rgba(150,160,220,0.2)] text-[#A4ABC2]">
                    <Github className="w-4 h-4 opacity-70" />
                    Private / Link Pending
                  </span>
                )}

                {project.live_demo_url ? (
                  <a
                    href={project.live_demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading text-sm font-semibold border border-[#21D4FD]/50 bg-[#21D4FD]/12 text-[#21D4FD] hover:bg-[#21D4FD]/20 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs bg-[#151D33] border border-[rgba(150,160,220,0.2)] text-[#A4ABC2]">
                    <ExternalLink className="w-4 h-4 opacity-70" />
                    Demo Not Public
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
