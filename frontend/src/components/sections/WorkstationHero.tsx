import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Maximize2,
  Minimize2,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { WorkstationScene } from '../three/WorkstationScene';
import { HeroCanvas } from '../three/HeroCanvas';
import { TiltCard } from '../common/TiltCard';
import { ProjectThumbnail } from './ProjectThumbnail';
import { ProjectModal } from './ProjectModal';
import { useIsMobile, useReducedMotion } from '../../hooks/useReducedMotion';
import { PortfolioProfile, ProjectItem, SkillCategory } from '../../types/portfolio';

interface WorkstationHeroProps {
  profile: PortfolioProfile;
  projects: ProjectItem[];
  skillCategories: SkillCategory[];
  fullscreen: boolean;
  onToggleFullscreen: () => void;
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

const SCREEN_NAV = [
  { label: 'Portfolio', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function WorkstationHero({
  profile,
  projects,
  skillCategories,
  fullscreen,
  onToggleFullscreen,
  onResumeUnavailable,
}: WorkstationHeroProps) {
  const isMobile = useIsMobile(1024); // Use fullscreen clean mode on mobile/small tablets
  const prefersReduced = useReducedMotion();
  const mouseRef = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 1.5, ry: -2.2 });
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const showMonitorMode = !fullscreen && !isMobile;

  useEffect(() => {
    if (!showMonitorMode || prefersReduced) {
      setTilt({ rx: 0, ry: 0 });
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseRef.current.x = nx;
      mouseRef.current.y = -ny;
      // Subtle angled perspective inspired by reference photo
      setTilt({
        rx: 1.2 - ny * 2.2,
        ry: -2.4 + nx * 3.8,
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [showMonitorMode, prefersReduced]);

  const topProjects = projects.slice(0, 3);
  const availableChips = skillCategories
    .flatMap((c) => c.skills.map((s) => s.name))
    .filter((n) => FEATURED_SKILL_CHIPS.includes(n));
  const chips = availableChips.length > 0 ? availableChips.slice(0, 7) : FEATURED_SKILL_CHIPS.slice(0, 7);

  const handleResumeClick = () => {
    if (profile.resume_url) {
      window.open(profile.resume_url, '_blank', 'noopener,noreferrer');
    } else {
      onResumeUnavailable();
    }
  };

  /**
   * The actual LIVE, interactive, clickable portfolio application running
   * inside the 16:9 3D monitor screen (NO static image / screenshot!).
   */
  const liveScreenContent = (
    <div
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden bg-[#070A14] ${
        showMonitorMode ? 'p-4 xl:p-6' : 'pt-20 pb-10 px-4 sm:px-8 max-w-[1440px] mx-auto'
      }`}
    >
      {/* Live Animated Purple & Cyan Particle Network + Cosmic Wave inside the screen */}
      <HeroCanvas />

      {/* Glass Screen Reflection Sheen (subtle realism matching monitor frame) */}
      {showMonitorMode && (
        <div
          className="pointer-events-none absolute inset-0 z-[20]"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 26%, transparent 48%, rgba(33,212,253,0.025) 100%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Top In-Monitor Horizontal Navigation Bar (when in 3D monitor mode) */}
      {showMonitorMode && (
        <div className="relative z-10 flex items-center justify-between gap-4 pb-3 xl:pb-4">
          <a
            href="#hero"
            className="flex items-center gap-1 font-heading text-lg xl:text-xl font-bold tracking-wider whitespace-nowrap shrink-0"
          >
            <span className="text-[#F4F6FF]">SAIKUMARI</span>
            <span className="text-[#E879F9]">/</span>
            <span className="text-[#21D4FD]">DEV</span>
          </a>

          <nav
            className="flex items-center justify-end gap-0.5 xl:gap-1.5 flex-1 max-w-2xl px-3 h-9 xl:h-10 rounded-xl bg-[#10172A]/78 border border-[rgba(150,160,220,0.25)] backdrop-blur-md"
            aria-label="Monitor navigation"
          >
            {SCREEN_NAV.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-2.5 xl:px-3.5 h-full flex items-center text-[11px] xl:text-xs font-medium transition-colors whitespace-nowrap ${
                  idx === 0 ? 'text-[#F4F6FF]' : 'text-[#A4ABC2] hover:text-[#F4F6FF]'
                }`}
              >
                {item.label}
                {idx === 0 && (
                  <span className="absolute bottom-[4px] left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-[#E879F9] via-[#9747FF] to-[#21D4FD] shadow-[0_0_8px_#21D4FD]" />
                )}
              </a>
            ))}
            <div className="h-4 w-px bg-[rgba(150,160,220,0.22)] mx-1" />
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono bg-[#9747FF]/22 border border-[#9747FF]/45 text-[#F4F6FF] hover:border-[#21D4FD]/60 transition-colors"
            >
              <ShieldCheck className="w-3 h-3 text-[#21D4FD]" />
              Admin
            </Link>
          </nav>
        </div>
      )}

      {/* Main Inside-Monitor Grid: Left Developer Sidebar + Right Profile & 3 Project Cards */}
      <div
        className={`relative z-10 grid items-center my-auto w-full ${
          showMonitorMode
            ? 'grid-cols-[195px_minmax(0,1fr)] xl:grid-cols-[225px_minmax(0,1fr)] gap-4 xl:gap-6'
            : 'grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-6 xl:gap-8'
        }`}
      >
        {/* LEFT SIDEBAR RAIL */}
        <aside
          className={`min-w-0 ${
            showMonitorMode
              ? 'flex flex-col gap-3 xl:gap-4'
              : 'grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 order-2 lg:order-1'
          }`}
        >
          {/* DEV STATS */}
          <div className="glass-panel rounded-2xl p-3.5 xl:p-4 space-y-2">
            <h2 className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4F6FF]">
              DEV STATS
            </h2>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-[#A4ABC2]">
              <span>
                Exp:{' '}
                <strong className="text-[#F4F6FF]">
                  {profile.experience_years.replace(' years', '+ yrs').replace('++', '+')}
                </strong>
              </span>
              <span className="text-[#9747FF]">|</span>
              <span>
                Projects: <strong className="text-[#21D4FD]">{projects.length}</strong>
              </span>
            </div>
            <div className="pt-1.5 border-t border-[rgba(150,160,220,0.14)] flex items-center justify-between text-[10px] font-mono">
              <span className="text-[#A4ABC2]">{profile.current_company}</span>
              <span className="inline-flex items-center gap-1 text-[#21D4FD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#21D4FD] animate-pulse" />
                Active
              </span>
            </div>
          </div>

          {/* CORE SKILLS */}
          <div className="glass-panel rounded-2xl p-3.5 xl:p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4F6FF]">
                LATEST SKILLS
              </h2>
              <a href="#skills" className="font-mono text-[10px] text-[#21D4FD] hover:text-[#E879F9]">
                All →
              </a>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {chips.map((skill) => (
                <a
                  key={skill}
                  href="#skills"
                  className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#151D33]/90 border border-[rgba(150,160,220,0.24)] text-[#F4F6FF]/92 hover:border-[#21D4FD]/60 hover:text-[#21D4FD] transition-all"
                >
                  {skill}
                </a>
              ))}
            </div>
          </div>

          {/* CONNECT */}
          <div className="glass-panel rounded-2xl p-3.5 xl:p-4 space-y-2.5">
            <h2 className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4F6FF]">
              CONNECT
            </h2>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="h-8 w-8 rounded-lg bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#21D4FD] hover:text-[#21D4FD] transition-all"
                aria-label="Email Saikumari Pilli"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="h-8 w-8 rounded-lg bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#9747FF] hover:text-[#9747FF] transition-all"
                aria-label="Call Saikumari Pilli"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              {profile.linkedin_url ? (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#258BFF]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span
                  className="h-8 w-8 rounded-lg bg-[#10172A]/60 border border-[rgba(150,160,220,0.14)] flex items-center justify-center text-[#A4ABC2]/40 cursor-not-allowed"
                  title="Editable in Admin Dashboard"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </span>
              )}
              {profile.github_url ? (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg bg-[#151D33] border border-[rgba(150,160,220,0.24)] flex items-center justify-center text-[#F4F6FF] hover:border-[#E879F9]"
                  aria-label="GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span
                  className="h-8 w-8 rounded-lg bg-[#10172A]/60 border border-[rgba(150,160,220,0.14)] flex items-center justify-center text-[#A4ABC2]/40 cursor-not-allowed"
                  title="Editable in Admin Dashboard"
                >
                  <Github className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
            <p className="font-mono text-[10px] text-[#A4ABC2]/80 truncate">{profile.location}</p>
          </div>
        </aside>

        {/* RIGHT MAIN PROFILE & 3 FEATURED PROJECT CARDS */}
        <div className={`min-w-0 space-y-4 xl:space-y-5 ${showMonitorMode ? '' : 'order-1 lg:order-2'}`}>
          {/* Profile Row */}
          <div className="flex flex-col sm:flex-row items-center gap-4 xl:gap-6 text-center sm:text-left">
            <div className="relative shrink-0">
              <div
                className={`avatar-neon-ring p-[3px] rounded-full flex items-center justify-center ${
                  showMonitorMode ? 'w-20 h-20 xl:w-24 xl:h-24' : 'w-28 h-28 sm:w-32 sm:h-32'
                }`}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[#10172A] flex items-center justify-center border-2 border-[#070A14]">
                  {profile.profile_image_url ? (
                    <img
                      src={profile.profile_image_url}
                      alt={profile.full_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#151D33] via-[#10172A] to-[#070A14]">
                      <span
                        className={`font-heading font-bold gradient-text-brand ${
                          showMonitorMode ? 'text-xl xl:text-2xl' : 'text-3xl'
                        }`}
                      >
                        SP
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <span className="absolute bottom-1 right-1 h-3 w-3 rounded-full bg-[#21D4FD] border-2 border-[#070A14] shadow-[0_0_8px_#21D4FD]" />
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex max-w-full items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#151D33]/90 border border-[#21D4FD]/32 mx-auto sm:mx-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#21D4FD] animate-pulse shrink-0" />
                <span className="font-mono text-[10px] text-[#F4F6FF] truncate">
                  {profile.availability_status}
                </span>
              </div>

              <h1
                className={`font-heading font-bold tracking-tight leading-tight ${
                  showMonitorMode ? 'text-2xl xl:text-4xl' : 'text-3xl sm:text-5xl'
                }`}
              >
                <span className="gradient-text">{profile.full_name.toUpperCase()}</span>{' '}
                <span className="text-[#E879F9]">//</span>
              </h1>

              <p
                className={`font-heading font-semibold uppercase tracking-[0.1em] text-[#21D4FD] ${
                  showMonitorMode ? 'text-[11px] xl:text-sm' : 'text-xs sm:text-base'
                }`}
              >
                SOFTWARE ENGINEER | PYTHON BACKEND DEVELOPER
              </p>

              <p
                className={`text-[#A4ABC2] leading-snug max-w-xl ${
                  showMonitorMode ? 'text-[11px] xl:text-[13px]' : 'text-sm sm:text-[15px]'
                }`}
              >
                {profile.hero_subtitle}
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 pt-1">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 xl:px-4 xl:py-2 rounded-lg font-heading font-semibold text-[11px] xl:text-xs text-[#F4F6FF] bg-gradient-to-r from-[#9747FF] via-[#258BFF] to-[#21D4FD] shadow-glow hover:scale-[1.03] transition-transform"
                >
                  Explore Work
                  <ArrowRight className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={handleResumeClick}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 xl:px-3.5 xl:py-2 rounded-lg font-heading font-semibold text-[11px] xl:text-xs text-[#F4F6FF] bg-[#151D33]/90 border border-[rgba(150,160,220,0.3)] hover:border-[#21D4FD]/60 transition-colors"
                >
                  <Download className="w-3 h-3 text-[#21D4FD]" />
                  Resume
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 xl:px-3.5 xl:py-2 rounded-lg font-heading font-medium text-[11px] xl:text-xs text-[#A4ABC2] border border-[rgba(150,160,220,0.22)] bg-[#10172A]/80 hover:text-[#F4F6FF] hover:border-[#E879F9]/55 transition-colors"
                >
                  <Mail className="w-3 h-3 text-[#E879F9]" />
                  Connect
                </a>
              </div>
            </div>
          </div>

          {/* 3-Column Live Interactive Project Cards inside the Monitor */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 xl:gap-4">
            {topProjects.map((project, idx) => (
              <TiltCard
                key={project.id}
                maxTilt={6}
                glowColor={idx === 1 ? 'rgba(33, 212, 253, 0.16)' : 'rgba(151, 71, 255, 0.18)'}
                className="h-full rounded-xl neon-card group"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className={`relative z-[2] w-full h-full text-left flex flex-col gap-2 focus:outline-none focus:ring-2 focus:ring-[#21D4FD]/60 rounded-xl ${
                    showMonitorMode ? 'p-2.5 xl:p-3.5' : 'p-4'
                  }`}
                >
                  <ProjectThumbnail
                    theme={project.visual_theme}
                    code={project.code}
                    compact
                  />
                  <div className="space-y-1 flex-1 min-w-0">
                    <h3
                      className={`font-heading font-bold uppercase tracking-wide text-[#F4F6FF] leading-snug group-hover:text-[#21D4FD] transition-colors ${
                        showMonitorMode ? 'text-[11px] xl:text-[13px]' : 'text-sm'
                      }`}
                    >
                      PROJECT {project.code}:{' '}
                      <span className="block truncate">{project.title}</span>
                    </h3>
                    <p
                      className={`text-[#A4ABC2] leading-snug line-clamp-2 ${
                        showMonitorMode ? 'text-[10px] xl:text-[11px]' : 'text-xs'
                      }`}
                    >
                      {project.short_description}
                    </p>
                  </div>
                  <div className="pt-1.5 border-t border-[rgba(150,160,220,0.14)] w-full">
                    <p className="font-mono text-[9px] xl:text-[10px] text-[#21D4FD] uppercase tracking-wider">
                      Tech Stack
                    </p>
                    <p className="font-mono text-[10px] text-[#A4ABC2] truncate mt-0.5">
                      {project.technologies.join(', ')}
                    </p>
                  </div>
                </button>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom subtle monitor status footer bar */}
      {showMonitorMode && (
        <div className="relative z-10 flex items-center justify-between pt-2 text-[10px] font-mono text-[#A4ABC2]/75">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#21D4FD]" />
            Live Interactive Session • Click any project card or nav item
          </span>
          <a href="#projects" className="text-[#21D4FD] hover:text-[#E879F9] transition-colors">
            View all {projects.length} projects ↓
          </a>
        </div>
      )}
    </div>
  );

  // Fullscreen / Mobile Mode — clean responsive layout
  if (!showMonitorMode) {
    return (
      <section
        id="hero"
        className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-[#070A14]"
      >
        {liveScreenContent}

        {!isMobile && (
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel-strong font-mono text-xs text-[#F4F6FF] border border-[#21D4FD]/45 hover:border-[#E879F9] shadow-glow transition-all"
          >
            <Minimize2 className="w-3.5 h-3.5 text-[#21D4FD]" />
            3D Monitor View
          </button>
        )}

        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      </section>
    );
  }

  // Flagship 3D FUTURISTIC DESKTOP WORKSTATION MONITOR MODE
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#05060E] px-4 lg:px-8 pt-6 pb-16"
    >
      {/* Real Three.js / R3F Workstation Environment: Desk, Stand, RGB Strip, Succulent Pot, PC Tower */}
      <WorkstationScene mouse={mouseRef} />

      {/* Top Subtle Workstation Controls */}
      <div className="relative z-30 w-full max-w-[1160px] flex items-center justify-between mb-3 px-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10172A]/75 border border-[rgba(150,160,220,0.22)] backdrop-blur-md font-mono text-[10px] tracking-[0.18em] uppercase text-[#A4ABC2]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E879F9] shadow-[0_0_8px_#E879F9]" />
          Interactive 3D Workstation
        </div>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#10172A]/82 border border-[#21D4FD]/40 hover:border-[#21D4FD] font-mono text-[11px] text-[#F4F6FF] backdrop-blur-md transition-all"
        >
          <Maximize2 className="w-3.5 h-3.5 text-[#21D4FD]" />
          Full Screen
        </button>
      </div>

      {/* Realistic 16:9 Matte-Black Metallic Monitor Chassis Synchronized with Mouse Parallax */}
      <motion.div
        initial={{ opacity: 1, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-full max-w-[1160px]"
        style={{
          perspective: '1800px',
        }}
      >
        <div
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.14s ease-out',
          }}
          className="relative"
        >
          {/* Ambient Purple/Cyan RGB Backlight Halo Behind Monitor */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-[34px] blur-[46px] opacity-60"
            style={{
              background:
                'radial-gradient(ellipse at 25% 40%, rgba(151,71,255,0.48), transparent 60%), radial-gradient(ellipse at 78% 48%, rgba(33,212,253,0.42), transparent 60%)',
            }}
            aria-hidden="true"
          />

          {/* Metallic Monitor Frame Bezel */}
          <div
            className="relative rounded-[22px] p-[11px] sm:p-[13px] pb-[22px] sm:pb-[26px] border border-[#2B324A] shadow-[0_38px_90px_rgba(0,0,0,0.88),inset_0_1px_1px_rgba(255,255,255,0.18)]"
            style={{
              background:
                'linear-gradient(155deg, #222638 0%, #0D101B 38%, #070910 100%)',
            }}
          >
            {/* Subtle top webcam dot */}
            <div className="absolute top-[5px] left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1C2133] border border-[#2E3652]" />
            </div>

            {/* Inner 16:9 Live Screen Viewport */}
            <div className="relative w-full aspect-[16/9] rounded-[11px] overflow-hidden border border-[#1E253B] bg-[#070A14] shadow-[inset_0_0_24px_rgba(0,0,0,0.75)]">
              {liveScreenContent}
            </div>

            {/* Monitor Chin Strip with Brand & Power LED */}
            <div className="absolute bottom-[6px] inset-x-6 flex items-center justify-between">
              <span className="w-10" />
              <span className="font-mono text-[9px] tracking-[0.38em] uppercase text-[#6D7596]">
                SAIKUMARI • 3D STUDIO
              </span>
              <span
                className="h-1.5 w-5 rounded-full bg-[#21D4FD] shadow-[0_0_10px_#21D4FD]"
                title="Monitor Power On"
              />
            </div>
          </div>

          {/* Grounded Stand Collar Bridge connecting Monitor Chassis visually to 3D Neck */}
          <div className="mx-auto w-28 h-5 bg-gradient-to-b from-[#0E111D] to-[#1A1E2E] border-x border-[#2B324A]/60 shadow-[0_14px_30px_rgba(0,0,0,0.75)]" />
        </div>
      </motion.div>

      {/* Scroll Down Cue below the monitor */}
      <motion.a
        href="#about"
        initial={{ opacity: 0.8 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 mt-6 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#A4ABC2] hover:text-[#21D4FD] transition-colors"
        aria-label="Scroll down to explore full portfolio sections"
      >
        <span>Scroll past desk to explore full portfolio</span>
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
