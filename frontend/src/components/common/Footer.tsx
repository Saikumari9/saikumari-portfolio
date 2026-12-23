import { Code2, Mail, Phone } from 'lucide-react';
import { PortfolioProfile } from '../../types/portfolio';

interface FooterProps {
  profile: PortfolioProfile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="bg-[#05070D] border-t border-white/[0.08] py-8 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7B0C0]">
        <div className="flex items-center gap-2 font-heading text-[#F5F7FA]">
          <Code2 className="w-3.5 h-3.5 text-[#55C7E8]" />
          <span>{profile.full_name}</span>
          <span className="text-[#A7B0C0]/60">• {profile.location}</span>
        </div>
        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} className="hover:text-[#55C7E8]" aria-label="Email">
            <Mail className="w-3.5 h-3.5" />
          </a>
          <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="hover:text-[#55C7E8]" aria-label="Phone">
            <Phone className="w-3.5 h-3.5" />
          </a>
          <span className="text-[#A7B0C0]/50">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
