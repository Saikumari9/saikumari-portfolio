import { GraduationCap } from 'lucide-react';
import { EducationItem } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="relative py-20 md:py-24 bg-[#05070D] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="Academics" title="Education" />

        <div className="space-y-5">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl bg-[#0B1220] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6"
            >
              <div className="h-14 w-14 rounded-xl border border-white/10 bg-[#05070D] flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6 text-[#55C7E8]" strokeWidth={1.5} />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#55C7E8]">
                  <span>{edu.score_label}</span>
                  <span className="text-[#A7B0C0]/60">{edu.duration}</span>
                </div>
                <h3 className="font-heading text-xl font-normal text-[#F5F7FA]">
                  {edu.degree}
                </h3>
                <p className="text-sm font-light text-[#A7B0C0]">{edu.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
