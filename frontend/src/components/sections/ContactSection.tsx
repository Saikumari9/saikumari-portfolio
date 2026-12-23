import React, { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ApiError, api } from '../../services/api';
import { PortfolioProfile } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';
import { ToastMessage } from '../common/Toast';

interface ContactSectionProps {
  profile: PortfolioProfile;
  apiConnected: boolean;
  onNotify: (toast: ToastMessage) => void;
}

export function ContactSection({
  profile,
  apiConnected,
  onNotify,
}: ContactSectionProps) {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.full_name.trim().length < 2) {
      next.full_name = 'Please enter your full name.';
    }
    if (!/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await api.submitContact(form);
      setSubmitted(true);
      setForm({ full_name: '', email: '', subject: '', message: '', website: '' });
      setErrors({});
      onNotify({ type: 'success', text: res.message || 'Message sent successfully!' });
    } catch (err) {
      if (err instanceof ApiError && err.details) {
        const fieldErrors: Record<string, string> = {};
        Object.entries(err.details).forEach(([k, v]) => {
          fieldErrors[k] = Array.isArray(v) ? v[0] : String(v);
        });
        setErrors(fieldErrors);
        onNotify({ type: 'error', text: 'Please check the highlighted form fields.' });
      } else {
        onNotify({
          type: 'error',
          text:
            err instanceof Error
              ? err.message
              : 'Unable to send message right now. Please reach out via email directly.',
        });
      }
    } finally {
      setSubmitting(false);
    }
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

            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-[#05070D] border border-white/10 hover:border-[#55C7E8]/45 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#55C7E8] shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A7B0C0]">
                  Phone
                </p>
                <p className="text-sm text-[#F5F7FA]">{profile.phone}</p>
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

            <p className="font-mono text-[10px] text-[#A7B0C0]/70 pt-1">
              API Status: {apiConnected ? 'Connected' : 'Backend offline'}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl bg-[#05070D] border border-white/10 p-6 sm:p-7 space-y-4"
          >
            {submitted && (
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#0B1220] border border-[#55C7E8]/40 text-xs text-[#F5F7FA]">
                <CheckCircle2 className="w-4 h-4 text-[#55C7E8] shrink-0" />
                <span>Your message has been sent successfully. I will get back to you soon!</span>
              </div>
            )}

            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block font-mono text-[10px] uppercase tracking-wider text-[#A7B0C0]">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  placeholder="Your name"
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0B1220] border text-sm text-[#F5F7FA] placeholder:text-[#A7B0C0]/40 focus:outline-none focus:border-[#55C7E8] ${
                    errors.full_name ? 'border-[#55C7E8]' : 'border-white/10'
                  }`}
                />
                {errors.full_name && <p className="text-xs text-[#55C7E8]">{errors.full_name}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block font-mono text-[10px] uppercase tracking-wider text-[#A7B0C0]">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0B1220] border text-sm text-[#F5F7FA] placeholder:text-[#A7B0C0]/40 focus:outline-none focus:border-[#55C7E8] ${
                    errors.email ? 'border-[#55C7E8]' : 'border-white/10'
                  }`}
                />
                {errors.email && <p className="text-xs text-[#55C7E8]">{errors.email}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="block font-mono text-[10px] uppercase tracking-wider text-[#A7B0C0]">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Software engineering opportunity / collaboration"
                className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0B1220] border text-sm text-[#F5F7FA] placeholder:text-[#A7B0C0]/40 focus:outline-none focus:border-[#55C7E8] ${
                  errors.subject ? 'border-[#55C7E8]' : 'border-white/10'
                }`}
              />
              {errors.subject && <p className="text-xs text-[#55C7E8]">{errors.subject}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block font-mono text-[10px] uppercase tracking-wider text-[#A7B0C0]">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message..."
                className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0B1220] border text-sm text-[#F5F7FA] placeholder:text-[#A7B0C0]/40 focus:outline-none focus:border-[#55C7E8] resize-y ${
                  errors.message ? 'border-[#55C7E8]' : 'border-white/10'
                }`}
              />
              {errors.message && <p className="text-xs text-[#55C7E8]">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#F5F7FA] text-[#05070D] text-xs font-medium hover:bg-white disabled:opacity-60 transition-colors"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
