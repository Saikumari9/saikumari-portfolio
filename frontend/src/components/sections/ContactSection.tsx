import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PortfolioProfile } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';
import { ToastMessage } from '../common/Toast';

interface ContactSectionProps {
  profile: PortfolioProfile;
  onNotify?: (toast: ToastMessage) => void;
}

export function ContactSection({ profile, onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [opening, setOpening] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanSubject = subject.trim() || 'Portfolio Inquiry';
    const cleanMessage = message.trim();

    const bodyLines: string[] = [];
    if (cleanMessage) bodyLines.push(cleanMessage);
    if (cleanName) bodyLines.push(`\n— ${cleanName}`);

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    setOpening(true);
    onNotify?.({ type: 'success', text: 'Opening email client...' });

    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.click();
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-24 bg-[#0B1220] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Get in Touch"
          subtitle="Open to backend software engineering discussions, opportunities, and collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#55C7E8]/45 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#55C7E8] shrink-0" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A7B0C0]">
                  Email
                </p>
                <p className="text-sm text-[#F5F7FA] truncate">{profile.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#05070D] border border-white/10">
              <MapPin className="w-4 h-4 text-[#55C7E8] shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A7B0C0]">
                  Location
                </p>
                <p className="text-sm text-[#F5F7FA]">{profile.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {profile.linkedin_url ? (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#55C7E8]/45 text-xs text-[#F5F7FA]"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#55C7E8]" />
                  LinkedIn
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#05070D]/60 border border-white/10 text-xs text-[#A7B0C0]/60">
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </div>
              )}

              {profile.github_url ? (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#55C7E8]/45 text-xs text-[#F5F7FA]"
                >
                  <Github className="w-3.5 h-3.5 text-[#55C7E8]" />
                  GitHub
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#05070D]/60 border border-white/10 text-xs text-[#A7B0C0]/60">
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </div>
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-[#05070D] border border-white/10 p-6 sm:p-7 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                id="contact-name"
                aria-label="Your name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (opening) setOpening(false);
                }}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-[#070B13] border border-white/15 text-sm text-[#F5F7FA] placeholder:text-[#A7B0C0]/55 focus:outline-none focus:border-[#38BDF8] transition-colors"
              />
              <input
                id="contact-subject"
                aria-label="Subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (opening) setOpening(false);
                }}
                placeholder="Subject (e.g. Software Developer Role)"
                className="w-full px-4 py-3 rounded-xl bg-[#070B13] border border-white/15 text-sm text-[#F5F7FA] placeholder:text-[#A7B0C0]/55 focus:outline-none focus:border-[#38BDF8] transition-colors"
              />
            </div>

            <textarea
              id="contact-message"
              aria-label="Short message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (opening) setOpening(false);
              }}
              placeholder="Short message..."
              className="w-full px-4 py-3 rounded-xl bg-[#070B13] border border-white/15 text-sm text-[#F5F7FA] placeholder:text-[#A7B0C0]/55 focus:outline-none focus:border-[#38BDF8] resize-y transition-colors"
            />

            <div className="flex items-center justify-between gap-4 pt-1">
              <span
                role="status"
                aria-live="polite"
                className="font-mono text-xs text-[#22D3A0] min-h-[1rem]"
              >
                {opening ? 'Opening email client...' : ''}
              </span>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#22C9A6] text-[#05070D] text-sm font-semibold hover:brightness-110 transition-all whitespace-nowrap"
              >
                Send Email →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
