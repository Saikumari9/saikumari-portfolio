import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AchievementItem, ExperienceItem } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
  achievements: AchievementItem[];
}

export function ExperienceSection({ experiences, achievements }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<number | null>(experiences[0]?.id ?? null);

  return (
    <section
      id="experience"
      className="relative py-20 md:py-24 bg-[#0B1220] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Career Journey"
          title="Professional Experience"
          subtitle="Production backend engineering, API ownership, and full-stack software delivery."
        />

        <div className="relative pl-6 border-l border-white/10 space-y-8">
          {experiences.map((exp) => {
            const isOpen = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative">
                <span
                  className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full ${
                    exp.is_current ? 'bg-[#55C7E8]' : 'bg-[#4779B8]'
                  }`}
                />

                <div className="rounded-xl bg-[#05070D] border border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : exp.id)}
                    className="w-full p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    aria-expanded={isOpen}
                  >
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] text-[#55C7E8]">{exp.duration}</p>
                      <h3 className="font-heading text-xl font-normal text-[#F5F7FA]">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-light text-[#A7B0C0]">{exp.position}</p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A7B0C0] transition-transform shrink-0 ${
                        isOpen ? 'rotate-180 text-[#55C7E8]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-white/[0.07] space-y-5">
                      {exp.summary && (
                        <p className="text-sm font-light text-[#A7B0C0] leading-relaxed">
                          {exp.summary}
                        </p>
                      )}

                      {exp.sub_projects.map((sub) => (
                        <div
                          key={sub.title}
                          className="rounded-lg bg-[#0B1220] border border-white/[0.08] p-4 space-y-3"
                        >
                          <h4 className="font-heading text-sm font-medium text-[#F5F7FA]">
                            {sub.title}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {sub.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-[#05070D] border border-white/10 text-[#55C7E8]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <ul className="space-y-1.5 text-xs sm:text-sm font-light text-[#A7B0C0]">
                            {sub.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1 w-1 rounded-full bg-[#55C7E8] shrink-0" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}

                      {exp.additional_responsibilities.length > 0 && (
                        <div className="space-y-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#55C7E8]">
                            Additional Responsibilities
                          </p>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm font-light text-[#A7B0C0]">
                            {exp.additional_responsibilities.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-2 h-1 w-1 rounded-full bg-[#4779B8] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.is_current && achievements.length > 0 && (
                        <div className="pt-3 border-t border-white/[0.07] space-y-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#55C7E8]">
                            Key Highlights
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-sm font-light text-[#F5F7FA]/85">
                            {achievements.map((a) => (
                              <li key={a.id} className="flex items-start gap-2">
                                <span className="mt-2 h-1 w-1 rounded-full bg-[#55C7E8] shrink-0" />
                                <span>{a.description}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
