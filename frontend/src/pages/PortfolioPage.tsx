import { useCallback, useEffect, useRef, useState } from 'react';
import { Code2, Maximize2, Minimize2 } from 'lucide-react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Toast, ToastMessage } from '../components/common/Toast';
import { WorkstationScene } from '../components/three/WorkstationScene';
import { MonitorDashboardHome } from '../components/sections/MonitorDashboardHome';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ProjectModal } from '../components/sections/ProjectModal';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { EducationSection } from '../components/sections/EducationSection';
import { ContactSection } from '../components/sections/ContactSection';
import { usePortfolio } from '../hooks/usePortfolio';
import { useIsMobile, useReducedMotion } from '../hooks/useReducedMotion';
import { ProjectItem } from '../types/portfolio';

const TOP_NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

const TRACKED_SECTIONS = [
  'home',
  'about',
  'skills',
  'services',
  'experience',
  'projects',
  'achievements',
  'education',
  'contact',
] as const;

export function PortfolioPage() {
  const { data, apiConnected } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile(768);

  const monitorScrollRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [fullscreen, setFullscreen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollPercent, setScrollPercent] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0.6, ry: -2.0 });
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showMonitorMode = !isMobile && !fullscreen;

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
      // Subtle angled perspective mirroring reference monitor photo
      setTilt({
        rx: 0.5 - ny * 0.9,
        ry: -2.0 + nx * 1.4,
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [showMonitorMode, prefersReduced]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) setFullscreen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fullscreen && !activeProjectModal) {
        setFullscreen(false);
        if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fullscreen, activeProjectModal]);

  const handleMonitorScroll = useCallback(() => {
    const el = monitorScrollRef.current;
    if (!el) return;
    const max = Math.max(el.scrollHeight - el.clientHeight, 1);
    setScrollPercent(Math.min(Math.max((el.scrollTop / max) * 100, 0), 100));

    const containerRect = el.getBoundingClientRect();
    let current = 'home';
    for (const id of TRACKED_SECTIONS) {
      const node = el.querySelector<HTMLElement>(`#${id}`);
      if (!node) continue;
      if (node.getBoundingClientRect().top - containerRect.top <= 140) {
        current = id;
      }
    }
    setActiveSection(current);
  }, []);

  const scrollToMonitorSection = useCallback(
    (sectionId: string) => {
      const container = monitorScrollRef.current;
      if (container && !isMobile) {
        const target = container.querySelector<HTMLElement>(`#${sectionId}`);
        if (target) {
          const containerTop = container.getBoundingClientRect().top;
          const targetTop = target.getBoundingClientRect().top;
          const offset = sectionId === 'home' ? 0 : 48;
          container.scrollTo({
            top: Math.max(container.scrollTop + (targetTop - containerTop) - offset, 0),
            behavior: 'smooth',
          });
          setActiveSection(sectionId);
          container.focus({ preventScroll: true });
          return;
        }
      }
      const el = document.getElementById(sectionId === 'home' ? 'hero' : sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [isMobile]
  );

  const toggleFullscreen = useCallback(() => {
    setFullscreen((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
      return next;
    });
  }, []);

  const notify = (msg: ToastMessage) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 5000);
  };

  const allPortfolioSections = (inMonitor: boolean) => (
    <div className={inMonitor ? 'monitor-sections' : ''}>
      <MonitorDashboardHome
        profile={data.profile}
        inMonitor={inMonitor}
        onNavigate={scrollToMonitorSection}
      />
      <AboutSection profile={data.profile} />
      <SkillsSection categories={data.skill_categories} />
      <ServicesSection />
      <ExperienceSection
        experiences={data.experiences}
        achievements={data.achievements}
      />
      <ProjectsSection
        projects={data.projects}
        onSelectProject={setActiveProjectModal}
      />
      <AchievementsSection achievements={data.achievements} />
      <EducationSection education={data.education} />
      <ContactSection
        profile={data.profile}
        apiConnected={apiConnected}
        onNotify={notify}
      />
      <Footer profile={data.profile} />
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen bg-[#05070D] text-[#F5F7FA] relative">
        <Navbar />
        <main id="hero">{allPortfolioSections(false)}</main>
        <ProjectModal
          project={activeProjectModal}
          onClose={() => setActiveProjectModal(null)}
        />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#05070D] text-[#F5F7FA] flex flex-col items-center justify-center">
      {showMonitorMode && <WorkstationScene mouse={mouseRef} />}

      {/* Subtle Full Screen Toggle floating top-right */}
      {showMonitorMode && (
        <button
          type="button"
          onClick={toggleFullscreen}
          className="fixed top-4 right-5 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1220]/70 border border-white/10 hover:border-[#55C7E8]/50 text-[11px] font-light text-[#A7B0C0] hover:text-[#F5F7FA] backdrop-blur-sm transition-colors"
        >
          <Maximize2 className="w-3 h-3 text-[#55C7E8]" />
          Full Screen
        </button>
      )}

      {/* Large Widescreen Thin-Bezel Desktop Monitor */}
      <div
        className={`relative z-20 transition-all duration-500 ease-out ${
          fullscreen
            ? 'w-screen h-screen p-0'
            : 'w-[min(93vw,1180px,calc((100vh-88px)*16/9))]'
        }`}
        style={showMonitorMode ? { perspective: '1900px' } : undefined}
      >
        <div
          style={
            showMonitorMode
              ? {
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 0.2s ease-out',
                }
              : undefined
          }
          className={`relative ${fullscreen ? 'w-full h-full' : 'w-full'}`}
        >
          {/* Thin Black Matte Monitor Frame Bezel */}
          <div
            className={
              fullscreen
                ? 'relative w-full h-full bg-[#05070D]'
                : 'relative rounded-[14px] p-[9px] sm:p-[11px] pb-[14px] border border-[#1E222E] shadow-[0_38px_85px_rgba(0,0,0,0.88)]'
            }
            style={
              fullscreen
                ? undefined
                : {
                    background: 'linear-gradient(160deg, #171A23 0%, #090A0F 55%, #05060A 100%)',
                  }
            }
          >
            {/* INNER 16:9 CLIPPED SCROLLABLE SCREEN */}
            <div
              className={`relative w-full overflow-hidden bg-[#05070D] flex flex-col ${
                fullscreen
                  ? 'h-full rounded-none'
                  : 'aspect-[16/9] rounded-[6px] border border-white/[0.04]'
              }`}
            >
              {/* Soft diagonal screen reflection sheen */}
              {showMonitorMode && (
                <div
                  className="pointer-events-none absolute inset-0 z-[45]"
                  style={{
                    background:
                      'linear-gradient(122deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0.008) 28%, transparent 50%)',
                  }}
                  aria-hidden="true"
                />
              )}

              {/* MINIMAL TOP NAVIGATION BAR (Matches reference: Logo left | 5 Links center | White Hire Me pill right) */}
              <header className="relative z-40 shrink-0 bg-[#05070D]/92 backdrop-blur-sm border-b border-white/[0.06]">
                <div className="px-6 xl:px-10 h-12 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToMonitorSection('home')}
                    className="flex items-center gap-2 font-heading text-[13px] font-medium tracking-wide text-[#F5F7FA] whitespace-nowrap shrink-0 focus:outline-none"
                  >
                    <Code2 className="w-4 h-4 text-[#55C7E8]" strokeWidth={1.7} />
                    <span>SAIKUMARI PILLI</span>
                  </button>

                  <nav className="flex items-center gap-5 xl:gap-7" aria-label="Monitor navigation">
                    {TOP_NAV_LINKS.map((item) => {
                      const active = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToMonitorSection(item.id)}
                          className={`text-[11px] xl:text-[12px] font-light tracking-wide transition-colors whitespace-nowrap ${
                            active
                              ? 'text-[#55C7E8]'
                              : 'text-[#A7B0C0] hover:text-[#F5F7FA]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </nav>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollToMonitorSection('contact')}
                      className="px-4 py-1.5 rounded-full bg-[#F5F7FA] text-[#05070D] text-[11px] font-medium hover:bg-white transition-colors whitespace-nowrap"
                    >
                      Hire Me
                    </button>
                    {fullscreen && (
                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/15 text-[10px] text-[#A7B0C0] hover:text-[#F5F7FA]"
                      >
                        <Minimize2 className="w-3 h-3 text-[#55C7E8]" />
                        Exit
                      </button>
                    )}
                  </div>
                </div>

                {/* Hairline scroll progress accent */}
                <div className="h-[1px] w-full bg-white/[0.04]">
                  <div
                    className="h-full bg-[#55C7E8]/75 transition-[width] duration-75"
                    style={{ width: `${scrollPercent}%` }}
                  />
                </div>
              </header>

              {/* REAL INTERNALLY SCROLLABLE WEBSITE CONTAINER */}
              <div
                ref={monitorScrollRef}
                onScroll={handleMonitorScroll}
                tabIndex={0}
                role="region"
                aria-label="Scrollable portfolio website inside desktop monitor"
                className="monitor-screen-scroll flex-1 w-full overflow-y-auto overflow-x-hidden focus:outline-none"
              >
                {allPortfolioSections(true)}
              </div>
            </div>
          </div>

          {/* Grounded Aluminum Stand Collar visually connecting monitor to 3D desk stand */}
          {showMonitorMode && (
            <div className="mx-auto w-36 h-6 bg-gradient-to-b from-[#171B26] to-[#232836] border-x border-white/[0.06] shadow-[0_14px_26px_rgba(0,0,0,0.72)]" />
          )}
        </div>
      </div>

      {/* Unclipped Project Details Modal */}
      <ProjectModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
