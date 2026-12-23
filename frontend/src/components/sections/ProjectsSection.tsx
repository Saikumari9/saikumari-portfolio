import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';
import { ProjectModal } from './ProjectModal';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject?: (project: ProjectItem) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [localProject, setLocalProject] = useState<ProjectItem | null>(null);

  const openProject = (project: ProjectItem) => {
    if (onSelectProject) onSelectProject(project);
    else setLocalProject(project);
  };

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [projects, selectedCategory]
  );

  return (
    <section
      id="projects"
      className="relative py-20 md:py-24 bg-[#05070D] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="Production backend systems, machine learning classification, and full-stack software."
          />

          <div className="flex flex-wrap gap-2 mb-4 md:mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#F5F7FA] text-[#05070D] border-[#F5F7FA] font-medium'
                    : 'bg-transparent text-[#A7B0C0] border-white/10 hover:text-[#F5F7FA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-xl bg-[#0B1220] border border-white/10 hover:border-[#55C7E8]/40 transition-colors overflow-hidden"
            >
              <ProjectThumbnail theme={project.visual_theme} code={project.code} />

              <div className="flex flex-col flex-1 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-[#55C7E8]">{project.category}</span>
                  {project.achievement_badge && (
                    <span className="text-[#A7B0C0]">{project.achievement_badge}</span>
                  )}
                </div>

                <div>
                  <h3 className="font-heading text-xl font-normal text-[#F5F7FA] group-hover:text-[#55C7E8] transition-colors">
                    {project.title}
                  </h3>
                  {project.event_or_context && (
                    <p className="text-xs text-[#A7B0C0]/80 mt-1">{project.event_or_context}</p>
                  )}
                </div>

                <p className="text-sm font-light text-[#A7B0C0] leading-relaxed flex-1">
                  {project.short_description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-light bg-[#05070D] border border-white/10 text-[#A7B0C0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F7FA] hover:text-[#55C7E8] transition-colors"
                  >
                    View Details
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#55C7E8]" />
                  </button>

                  <div className="flex items-center gap-3 text-[#A7B0C0]">
                    {project.github_url ? (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#55C7E8]"
                        aria-label={`GitHub for ${project.title}`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    ) : (
                      <Github className="w-4 h-4 opacity-30" />
                    )}
                    {project.live_demo_url ? (
                      <a
                        href={project.live_demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#55C7E8]"
                        aria-label={`Live demo for ${project.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <ExternalLink className="w-4 h-4 opacity-30" />
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {!onSelectProject && (
        <ProjectModal project={localProject} onClose={() => setLocalProject(null)} />
      )}
    </section>
  );
}
