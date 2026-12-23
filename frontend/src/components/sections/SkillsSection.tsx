import { useMemo, useState } from 'react';
import { SkillCategory } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';

interface SkillsSectionProps {
  categories: SkillCategory[];
}

export function SkillsSection({ categories }: SkillsSectionProps) {
  const [selected, setSelected] = useState('All');
  const tabs = useMemo(() => ['All', ...categories.map((c) => c.name)], [categories]);

  const visible = useMemo(
    () => (selected === 'All' ? categories : categories.filter((c) => c.name === selected)),
    [categories, selected]
  );

  return (
    <section
      id="skills"
      className="relative py-20 md:py-24 bg-[#05070D] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies & Tools"
          subtitle="Languages, backend frameworks, cloud infrastructure, engineering practices, and AI capabilities."
        />

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => {
            const active = selected === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelected(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs transition-colors border ${
                  active
                    ? 'bg-[#F5F7FA] text-[#05070D] border-[#F5F7FA] font-medium'
                    : 'bg-transparent text-[#A7B0C0] border-white/10 hover:text-[#F5F7FA] hover:border-white/25'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visible.map((cat) => (
            <div
              key={cat.name}
              className="rounded-xl bg-[#0B1220] border border-white/10 p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <h3 className="font-heading text-base font-medium text-[#F5F7FA]">
                  {cat.name}
                </h3>
                <span className="font-mono text-[11px] text-[#55C7E8]">
                  {cat.skills.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="px-3 py-1 rounded-full text-xs font-light bg-[#05070D] border border-white/10 text-[#F5F7FA]/90 hover:border-[#55C7E8]/45 hover:text-[#55C7E8] transition-colors"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
