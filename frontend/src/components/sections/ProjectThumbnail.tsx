import {
  AudioWaveform,
  CalendarCheck2,
  Cloud,
  Cpu,
  Globe,
  Server,
  Video,
} from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';

interface ProjectThumbnailProps {
  theme: ProjectItem['visual_theme'];
  code: string;
  compact?: boolean;
}

export function ProjectThumbnail({ theme, code, compact = false }: ProjectThumbnailProps) {
  const Icon =
    theme === 'audio'
      ? AudioWaveform
      : theme === 'video'
      ? Video
      : theme === 'scraper'
      ? Globe
      : theme === 'hospital'
      ? CalendarCheck2
      : theme === 'ai'
      ? Cpu
      : theme === 'cloud'
      ? Cloud
      : Server;

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#05070D] flex items-center justify-center ${
        compact
          ? 'h-28 rounded-lg border border-white/[0.08]'
          : 'h-40 rounded-t-xl border-b border-white/[0.08]'
      }`}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(85,199,232,0.12), transparent 65%)',
        }}
      />
      <span className="absolute top-3 left-3.5 font-mono text-[10px] tracking-[0.18em] text-[#A7B0C0]/70">
        PROJECT {code}
      </span>
      <div className="relative flex items-center justify-center h-14 w-14 rounded-2xl border border-white/10 bg-[#0B1220]">
        <Icon className="w-6 h-6 text-[#55C7E8]" strokeWidth={1.5} />
      </div>
    </div>
  );
}
