import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { HeroCanvas } from '../three/HeroCanvas';
import { PortfolioProfile, ProjectItem, SkillCategory } from '../../types/portfolio';
import { TiltCard } from '../common/TiltCard';
import { ProjectThumbnail } from './ProjectThumbnail';
import { ProjectModal } from './ProjectModal';

interface HeroSectionProps {
  profile: PortfolioProfile;
  projects: ProjectItem[];
  skillCategories: SkillCategory[];
  onResumeUnavailable: () => void;
}

const FEATURED_SKILL_CHIPS = [
  'Python',
  'Flask',
  'REST APIs',
  'GCP',
  'SQL',
  'Borg',
  'AI Agents',
  'Java',
];

export function HeroSection({
  profile,
  projects,
  skillCategories,
  onResumeUnavailable,
}: HeroSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const topProjects = projects.slice(0, 3);
  const availableChipNames = skillCategories
    .flatMap((c) => c.skills.map((s) => s.name))
    .filter((n) => FEATURED_SKILL_CHIPS.includes(n));
  const chips =
    availableChipNames.length > 0
      ? availableChipNames.slice(0, 7)
      : FEATURED_SKILL_CHIPS.slice(0, 7);

  const handleResumeClick = () => {
    if (profile.resume_url) {
      window.open(profile.resume_url, '_blank', 'noopener,noreferrer');
    } else {
      onResumeUnavailable();
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-[#070A14] pt-24 pb-12 lg:pt-28"
    >
      {/* Interactive Three.js Scene: Cosmic Particle Wave + Constellation + Rotating 3D Sculpture */}
      <HeroCanvas />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-6 xl:gap-8 items-start">
          {/* LEFT GLASS SIDEBAR RAIL */}
          <motion.aside
            initial={{ opacity: 1, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-5 order-2 lg:order-1 min-w-0"
          >
            {/* DEV STATS */}
            <div className="glass-panel rounded-2xl p-5 space-y-3">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#F4F6FF]">
                DEV STATS
              </h2>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#A4ABC2]">
                <span>
                  Exp:{' '}
                  <strong className="text-[#F4F6FF] font-semibold">
                    {profile.experience_years.replace(' years', '+ yrs').replace('++', '+')}
                  </strong>
                </span>
                <span className="text-[#9747FF]">|</span>
                <span>
                  Projects:{' '}
                  <strong className="text-[#21D4FD] font-semibold">{projects.length}</strong>
                </span>
              </div>
              <div className="pt-2 border-t border-[rgba(150,160,220,0.16)] flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#A4ABC2]">{profile.current_company}</span>
                <span className="inline-flex items-center gap-1.5 text-[#21D4FD]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#21D4FD] animate-pulse" />
                  Active
                </span>
              </div>
            </div>

            {/* LATEST SKILLS */}
            <div className="glass-panel rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#F4F6FF]">
                  CORE SKILLS
                </h2>
                <a
                  href="#skills"
                  className="font-mono text-[10px] text-[#21D4FD] hover:text-[#E879F9] transition-colors"
                >
                  All →
                </a>
              </div>
              <div className="flex flex-wrap gap-2">
                {chips.map((skill) => (
                  <a
                    key={skill}
                    href="#skills"
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#151D33]/90 border border-[rgba(150,160,220,0.25)] text-[#F4F6FF]/92 hover:border-[#21D4FD]/60 hover:text-[#21D4FD] transition-all"
                  >
                    {skill}
                  </a>
                ))}
              </div>
            </div>

            {/* CONNECT */}
            <div className="glass-panel rounded-2xl p-5 space-y-3.5">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#F4F6FF]">
                CONNECT
              </h2>
              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="h-9 w-9 rounded-xl bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#21D4FD] hover:text-[#21D4FD] transition-all"
                  aria-label="Email Saikumari Pilli"
                  title={profile.email}
                >
                  <Mail className="w-4 h-4" />
                </a>

                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="h-9 w-9 rounded-xl bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#9747FF] hover:text-[#9747FF] transition-all"
                  aria-label="Call Saikumari Pilli"
                  title={profile.phone}
                >
                  <Phone className="w-4 h-4" />
                </a>

                {profile.linkedin_url ? (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 w-9 rounded-xl bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#258BFF] hover:text-[#258BFF] transition-all"
                    aria-label="LinkedIn profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                ) : (
                  <span
                    className="h-9 w-9 rounded-xl bg-[#10172A]/60 border border-[rgba(150,160,220,0.14)] flex items-center justify-center text-[#A4ABC2]/40 cursor-not-allowed"
                    title="LinkedIn URL editable in Admin Dashboard"
                  >
                    <Linkedin className="w-4 h-4" />
                  </span>
                )}

                {profile.github_url ? (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 w-9 rounded-xl bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#E879F9] hover:text-[#E879F9] transition-all"
                    aria-label="GitHub profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                ) : (
                  <span
                    className="h-9 w-9 rounded-xl bg-[#10172A]/60 border border-[rgba(150,160,220,0.14)] flex items-center justify-center text-[#A4ABC2]/40 cursor-not-allowed"
                    title="GitHub URL editable in Admin Dashboard"
                  >
                    <Github className="w-4 h-4" />
                  </span>
                )}
              </div>
              <p className="font-mono text-[10px] text-[#A4ABC2]/80 truncate">
                {profile.location}
              </p>
            </div>
          </motion.aside>

          {/* RIGHT MAIN HERO SHOWCASE */}
          <div className="space-y-8 order-1 lg:order-2 min-w-0">
            {/* Profile Banner */}
            <motion.div
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row items-center gap-6 sm:gap-7 text-center sm:text-left"
            >
              {/* Circular Avatar Ring (ready for uploaded photo in /admin) */}
              <div className="relative shrink-0">
                <div className="avatar-neon-ring p-[3px] rounded-full w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#10172A] flex items-center justify-center border-2 border-[#070A14]">
                    {profile.profile_image_url ? (
                      <img
                        src={profile.profile_image_url}
                        alt={profile.full_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#151D33] via-[#10172A] to-[#070A14]">
                        <span className="font-heading text-3xl font-bold gradient-text-brand tracking-wide">
                          SP
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#A4ABC2]/80 mt-0.5">
                          Photo Soon
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <span
                  className="absolute bottom-1.5 right-1.5 h-4 w-4 rounded-full bg-[#21D4FD] border-[3px] border-[#070A14] shadow-[0_0_10px_#21D4FD]"
                  title={profile.availability_status}
                />
              </div>

              {/* Copy & CTAs */}
              <div className="space-y-2.5 max-w-2xl min-w-0 w-full">
                {/* Availability Indicator Pill */}
                <div className="inline-flex max-w-full items-center gap-2 px-3 py-1 rounded-full bg-[#151D33]/92 border border-[#21D4FD]/32 mx-auto sm:mx-0">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#21D4FD] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#21D4FD]" />
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] text-[#F4F6FF] truncate sm:whitespace-normal">
                    {profile.availability_status}
                  </span>
                </div>

                <h1 className="font-heading text-3xl sm:text-5xl xl:text-[52px] font-bold tracking-tight leading-[1.08] break-words">
                  <span className="gradient-text">{profile.full_name.toUpperCase()}</span>{' '}
                  <span className="text-[#E879F9]">//</span>
                </h1>

                <p className="font-heading text-[11px] sm:text-base font-semibold tracking-[0.09em] sm:tracking-[0.12em] uppercase text-[#21D4FD]">
                  SOFTWARE ENGINEER | PYTHON BACKEND DEVELOPER
                </p>

                <p className="text-sm sm:text-[15px] text-[#A4ABC2] leading-relaxed max-w-xl mx-auto sm:mx-0">
                  {profile.hero_subtitle}
                </p>

                <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 pt-2">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs sm:text-sm text-[#F4F6FF] bg-gradient-to-r from-[#9747FF] via-[#258BFF] to-[#21D4FD] shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-transform"
                  >
                    Explore My Work
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleResumeClick}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-heading font-semibold text-xs sm:text-sm text-[#F4F6FF] glass-panel border border-[rgba(150,160,220,0.3)] hover:border-[#21D4FD]/60 hover:scale-[1.02] transition-all"
                  >
                    <Download className="w-3.5 h-3.5 text-[#21D4FD]" />
                    Download Resume
                  </button>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-heading font-medium text-xs sm:text-sm text-[#A4ABC2] border border-[rgba(150,160,220,0.22)] bg-[#10172A]/70 hover:text-[#F4F6FF] hover:border-[#E879F9]/55 transition-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#E879F9]" />
                    Let&apos;s Connect
                  </a>
                </div>
              </div>
            </motion.div>

            {/* 3-Column Interactive 3D Tilt Project Preview Cards */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 xl:gap-5">
                {topProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 1, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="h-full"
                  >
                    <TiltCard
                      maxTilt={7}
                      glowColor={idx === 1 ? 'rgba(33, 212, 253, 0.16)' : 'rgba(151, 71, 255, 0.18)'}
                      className="h-full rounded-2xl neon-card group"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="relative z-[2] w-full h-full p-4 text-left flex flex-col gap-3 focus:outline-none focus:ring-2 focus:ring-[#21D4FD]/60 rounded-2xl"
                      >
                        <ProjectThumbnail
                          theme={project.visual_theme}
                          code={project.code}
                          compact
                        />

                        <div className="space-y-1.5 flex-1">
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-[#F4F6FF] leading-snug group-hover:text-[#21D4FD] transition-colors">
                            PROJECT {project.code}:{' '}
                            <span className="block">{project.title}</span>
                          </h3>
                          <p className="text-xs text-[#A4ABC2] leading-relaxed line-clamp-2">
                            {project.short_description}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-[rgba(150,160,220,0.16)] w-full">
                          <p className="text-[10px] font-mono uppercase tracking-wider text-[#21D4FD]">
                            Tech Stack
                          </p>
                          <p className="font-mono text-[11px] text-[#A4ABC2] leading-snug mt-0.5 line-clamp-2">
                            {project.technologies.join(', ')}
                          </p>
                        </div>
                      </button>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>

              {projects.length > 3 && (
                <div className="flex justify-end">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A4ABC2] hover:text-[#21D4FD] transition-colors"
                  >
                    View all {projects.length} projects including Full-Stack Hospital System →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-8 mx-auto z-10 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-[#A4ABC2]/80 hover:text-[#21D4FD] transition-colors"
        aria-label="Scroll down to About section"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#21D4FD]" />
        </motion.span>
      </motion.a>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
