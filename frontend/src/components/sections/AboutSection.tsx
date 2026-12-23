import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { PortfolioProfile } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';

interface AboutSectionProps {
  profile: PortfolioProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative py-20 md:py-24 bg-[#0B1220] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering reliable backend systems"
          subtitle="Software Engineer and Python Backend Developer at Cognizant."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Minimal Profile Summary (photo removed so only Hero displays a single portrait) */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 rounded-2xl bg-[#05070D] border border-white/10 p-6 space-y-4"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#55C7E8]">
                Profile
              </p>
              <h3 className="font-heading text-xl font-medium text-[#F5F7FA]">
                {profile.full_name}
              </h3>
              <p className="text-xs leading-relaxed text-[#55C7E8]">{profile.current_role}</p>
            </div>
            <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-[#A7B0C0]">
              <p className="flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5 text-[#55C7E8] shrink-0" />
                <span>{profile.current_company} • {profile.employment_period}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#55C7E8] shrink-0" />
                <span>{profile.location}</span>
              </p>
            </div>
          </motion.div>

          {/* Bio & Highlights */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="space-y-4 text-sm sm:text-[15px] font-light text-[#A7B0C0] leading-relaxed">
              {profile.about_paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'text-[#F5F7FA]/92' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#55C7E8] mb-3">
                Core Focus
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.focus_areas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-full text-xs font-light bg-[#05070D] border border-white/10 text-[#A7B0C0]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
