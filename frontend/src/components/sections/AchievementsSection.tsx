import { Award } from 'lucide-react';
import { AchievementItem } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      className="relative py-20 md:py-24 bg-[#0B1220] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Recognition"
          title="Achievements"
          subtitle="Verified career milestones and competition rankings."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[#05070D] border border-white/10 hover:border-[#55C7E8]/35 p-6 space-y-3 transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <Award className="w-4 h-4 text-[#55C7E8]" strokeWidth={1.6} />
                {item.badge_label && (
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#55C7E8]">
                    {item.badge_label}
                  </span>
                )}
              </div>
              <h3 className="font-heading text-lg font-normal text-[#F5F7FA]">
                {item.title}
              </h3>
              <p className="text-sm font-light text-[#A7B0C0] leading-relaxed">
                {item.description}
              </p>
              {item.date_label && (
                <p className="font-mono text-[11px] text-[#A7B0C0]/65 pt-1">
                  {item.date_label}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
