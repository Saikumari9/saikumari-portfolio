import {
  Bot,
  ChevronDown,
  Cloud,
  Code2,
  Coffee,
  Database,
  Server,
  Sparkles,
  Webhook,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PortfolioProfile } from '../../types/portfolio';

interface MonitorDashboardHomeProps {
  profile: PortfolioProfile;
  inMonitor: boolean;
  onNavigate: (sectionId: string) => void;
}

const TECH_STRIP = [
  { label: 'Python', Icon: Code2 },
  { label: 'Flask', Icon: Server },
  { label: 'REST APIs', Icon: Webhook },
  { label: 'SQL', Icon: Database },
  { label: 'GCP', Icon: Cloud },
  { label: 'Java', Icon: Coffee },
  { label: 'AI Agents', Icon: Bot },
];

const HERO_STATS = [
  { value: '1.5+', label: 'Years\nExperience' },
  { value: '4+', label: 'Projects' },
  { value: 'Backend & AI', label: 'Technologies' },
  { value: '9.3', label: 'CGPA' },
];

/**
 * Exact visual recreation of the uploaded reference hero inside the 16:9 monitor.
 */
export function MonitorDashboardHome({
  profile,
  inMonitor,
  onNavigate,
}: MonitorDashboardHomeProps) {
  const photoSrc = profile.profile_image_url || `${import.meta.env.BASE_URL}saikumari-photo.png`;

  return (
    <section
      id="home"
      className={`relative w-full overflow-hidden bg-[#05070D] ref-hero-curves flex flex-col justify-between ${
        inMonitor ? 'min-h-0 px-6 xl:px-11 py-4 xl:py-7' : 'min-h-screen px-5 sm:px-10 pt-24 pb-12'
      }`}
    >
      {/* Subtle large soft curved shapes echoing the reference monitor background */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.38]"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="340" cy="360" r="340" fill="#0B1526" opacity="0.72" />
        <ellipse cx="640" cy="40" rx="460" ry="260" fill="#09111F" opacity="0.6" />
        <circle cx="240" cy="640" r="240" fill="#070D19" opacity="0.85" />
      </svg>

      {/* Main Balanced 2-Column Hero Split */}
      <div
        className={`relative z-10 w-full max-w-6xl mx-auto my-auto grid items-center ${
          inMonitor
            ? 'grid-cols-[minmax(0,1.22fr)_minmax(0,0.88fr)] gap-7 xl:gap-10'
            : 'grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.88fr)] gap-10'
        }`}
      >
        {/* LEFT COLUMN — Introduction, Buttons, 4 Stats, Tech Strip */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className={`min-w-0 ${inMonitor ? 'space-y-3.5 xl:space-y-5' : 'space-y-5 xl:space-y-6'}`}
        >
          {/* Minimal Role Badge */}
          <div className="inline-flex max-w-full items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1220]/90 border border-white/10">
            <Sparkles className="w-3 h-3 text-[#55C7E8] shrink-0" />
            <span className="text-[10px] xl:text-[11px] font-normal tracking-[0.06em] text-[#A7B0C0] truncate">
              SOFTWARE ENGINEER | COGNIZANT | PYTHON BACKEND DEVELOPER
            </span>
          </div>

          {/* Elegant Light-Weight Display Heading */}
          <h1
            className={`font-heading font-light tracking-[-0.025em] leading-[1.08] text-[#F5F7FA] ${
              inMonitor ? 'text-[31px] xl:text-[46px]' : 'text-4xl sm:text-5xl lg:text-[54px]'
            }`}
          >
            Software Engineer
            <span className="block">
              &amp; <span className="text-[#55C7E8]">Python Backend</span>
            </span>
            <span className="block">Developer</span>
          </h1>

          {/* Supporting Description */}
          <p
            className={`text-[#A7B0C0] font-light leading-relaxed max-w-[500px] ${
              inMonitor ? 'text-[12.5px] xl:text-[14px]' : 'text-sm sm:text-[15px]'
            }`}
          >
            Building scalable backend systems, production-ready REST APIs and intelligent
            automation solutions. Experienced in Python backend engineering, cloud infrastructure,
            web scraping and AI-driven development.
          </p>

          {/* Clean Executive Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 rounded-full bg-[#F5F7FA] text-[#05070D] text-xs xl:text-[13px] font-medium hover:bg-white transition-colors"
            >
              Get in Touch
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="px-5 py-2.5 rounded-full bg-transparent text-[#F5F7FA] border border-white/15 text-xs xl:text-[13px] font-normal hover:border-[#55C7E8]/60 hover:text-[#55C7E8] transition-colors"
            >
              View My Work
            </button>
          </div>

          {/* 4 Minimal Horizontal Statistics with Thin Vertical Separators */}
          <div className="pt-1.5 xl:pt-3 grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-0">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className={`${
                  idx > 0 ? 'sm:border-l sm:border-white/10 sm:pl-3.5 xl:pl-5' : ''
                } ${idx < HERO_STATS.length - 1 ? 'sm:pr-2.5' : ''}`}
              >
                <p
                  className={`font-heading font-normal text-[#55C7E8] leading-none tracking-tight whitespace-nowrap ${
                    stat.value.length > 5
                      ? inMonitor
                        ? 'text-[14px] xl:text-[18px]'
                        : 'text-lg sm:text-xl'
                      : inMonitor
                      ? 'text-[22px] xl:text-[28px]'
                      : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[10px] xl:text-[11px] font-light text-[#A7B0C0] leading-tight whitespace-pre-line">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Minimal Monochrome Technology Strip */}
          <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.06]">
            {TECH_STRIP.map(({ label, Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 text-[10px] xl:text-[11px] text-[#A7B0C0]/90 hover:text-[#55C7E8] transition-colors cursor-default"
              >
                <Icon className="w-3 h-3 text-[#55C7E8]/80" strokeWidth={1.6} />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN — Pure cutout photograph floating directly on the dark screen (no box, no border, no background) */}
        <motion.div
          initial={{ opacity: 1, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative flex justify-center lg:justify-end"
        >
          <img
            src={photoSrc}
            alt={profile.full_name}
            className={`object-cover object-top select-none ${
              inMonitor
                ? 'w-[275px] xl:w-[325px] h-[400px] xl:h-[465px]'
                : 'w-[275px] sm:w-[325px] h-[400px] sm:h-[465px]'
            }`}
            style={{
              WebkitMaskImage:
                'linear-gradient(180deg, #000 0%, #000 80%, transparent 100%)',
              maskImage:
                'linear-gradient(180deg, #000 0%, #000 80%, transparent 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* Minimal Center Down Chevron matching reference monitor bottom */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        className="relative z-10 mx-auto mt-3 text-[#A7B0C0]/60 hover:text-[#55C7E8] transition-colors"
        aria-label="Scroll to About section"
      >
        <ChevronDown className="w-4 h-4" />
      </button>
    </section>
  );
}
