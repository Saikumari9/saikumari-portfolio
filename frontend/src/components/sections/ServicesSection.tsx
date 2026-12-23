import { motion } from 'framer-motion';
import { Bot, Globe, Server, Webhook } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';

const SERVICES = [
  {
    number: '01',
    title: 'Python Backend Development',
    description:
      'Production-grade Python and Flask services designed for reliability, maintainability, and clean architecture.',
    Icon: Server,
  },
  {
    number: '02',
    title: 'REST API Engineering',
    description:
      'Well-structured REST APIs with input validation, JWT authentication, error handling, and seamless frontend integration.',
    Icon: Webhook,
  },
  {
    number: '03',
    title: 'Web Scraping & Automation',
    description:
      'Automated extraction pipelines using BeautifulSoup, Regex, and shell scripting to deliver structured business data.',
    Icon: Globe,
  },
  {
    number: '04',
    title: 'AI Agents & LLM Extensions',
    description:
      'Exploring LLM-based browser extensions, prompt engineering workflows, and intelligent software automation.',
    Icon: Bot,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-24 bg-[#05070D] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Services"
          subtitle="Focused engineering capabilities backed by real production experience."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.map(({ number, title, description, Icon }, idx) => (
            <motion.div
              key={number}
              initial={{ opacity: 1, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-xl bg-[#0B1220] border border-white/10 hover:border-[#55C7E8]/35 p-6 space-y-3 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Icon className="w-5 h-5 text-[#55C7E8]" strokeWidth={1.6} />
                <span className="font-mono text-xs text-[#A7B0C0]/60">{number}</span>
              </div>
              <h3 className="font-heading text-lg font-normal text-[#F5F7FA]">{title}</h3>
              <p className="text-sm font-light text-[#A7B0C0] leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
