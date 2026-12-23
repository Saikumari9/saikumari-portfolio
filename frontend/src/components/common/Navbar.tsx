import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  forceHidden?: boolean;
}

export function Navbar({ forceHidden = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      for (const item of [...NAV_ITEMS].reverse()) {
        const id = item.href.slice(1);
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveId(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        forceHidden ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      } ${
        scrolled
          ? 'bg-[#05070D]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#05070D]/75 backdrop-blur-sm border-b border-white/[0.06]'
      }`}
      aria-hidden={forceHidden}
    >
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Minimal Developer Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 font-heading text-sm font-medium tracking-wide text-[#F5F7FA] whitespace-nowrap shrink-0"
        >
          <Code2 className="w-4 h-4 text-[#55C7E8]" strokeWidth={1.8} />
          <span>SAIKUMARI PILLI</span>
        </a>

        {/* Clean Minimal Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`text-[13px] font-light transition-colors whitespace-nowrap ${
                  active ? 'text-[#55C7E8]' : 'text-[#A7B0C0] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Clean Solid White Hire Me Pill on desktop */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="px-4 py-1.5 rounded-full bg-[#F5F7FA] text-[#05070D] text-xs font-medium hover:bg-white transition-colors whitespace-nowrap"
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-white/10 text-[#F5F7FA]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-b border-white/10 bg-[#05070D]"
          >
            <div className="px-5 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-light text-[#A7B0C0] hover:text-[#F5F7FA]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 flex items-center border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 rounded-full bg-[#F5F7FA] text-[#05070D] text-xs font-medium"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
