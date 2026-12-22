import React, { useEffect, useState } from 'react';
import { PERSONAL_INFO, WORDPRESS_PLUGINS } from '../constants';
import { navigate } from '../router';

const Footer: React.FC = () => {
  const [dhakaTime, setDhakaTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setDhakaTime(formatted);
      } catch {
        setDhakaTime('');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer
      className="rounded-t-[2rem] mt-10 pt-14 pb-24 border-t border-[var(--border-muted)]"
      style={{ backgroundColor: 'var(--footer-bg)', color: 'var(--footer-text)' }}
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Left Brand & Plugins */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #702fff 0%, #910bfc 100%)' }}
              >
                {PERSONAL_INFO.initials}
              </span>
              <div>
                <div className="font-display font-bold text-lg leading-tight">{PERSONAL_INFO.name}</div>
                <div className="text-xs" style={{ color: 'var(--footer-muted)' }}>
                  {PERSONAL_INFO.headlineRole}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--footer-muted)' }}>
              {PERSONAL_INFO.availabilityNote}
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {WORDPRESS_PLUGINS.slice(0, 3).map((p) => (
                <a
                  key={p.slug}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/10 hover:bg-[#702fff] transition-colors"
                >
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-display font-bold text-xs uppercase tracking-widest opacity-60">
              Navigation
            </div>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--footer-muted)' }}>
              <li><a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/about-me" onClick={(e) => { e.preventDefault(); navigate('/about-me'); }} className="hover:text-white transition-colors">About Me</a></li>
              <li><a href="/portfolio" onClick={(e) => { e.preventDefault(); navigate('/portfolio'); }} className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="/plugins" onClick={(e) => { e.preventDefault(); navigate('/plugins'); }} className="hover:text-white transition-colors">WP Plugins</a></li>
              <li><a href="/research" onClick={(e) => { e.preventDefault(); navigate('/research'); }} className="hover:text-white transition-colors">Research</a></li>
              <li><a href="/contact-me" onClick={(e) => { e.preventDefault(); navigate('/contact-me'); }} className="hover:text-white transition-colors">Contact Me</a></li>
            </ul>
          </div>

          {/* Contact & Live Dhaka Clock */}
          <div className="md:col-span-4 space-y-4">
            <div className="font-display font-bold text-xs uppercase tracking-widest opacity-60">
              Get In Touch
            </div>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="block font-display font-semibold text-lg hover:text-[#9d78ff] transition-colors break-all"
            >
              {PERSONAL_INFO.email}
            </a>
            <div className="flex items-center gap-2.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#702fff] flex items-center justify-center transition-colors text-xs font-bold"
              >
                GH
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#702fff] flex items-center justify-center transition-colors text-xs font-bold"
              >
                IN
              </a>
              <a
                href={PERSONAL_INFO.resume}
                download="Samrat_Hossen_Resume.pdf"
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-[#702fff] text-xs font-display font-semibold transition-colors"
              >
                Resume PDF ↓
              </a>
            </div>
            {dhakaTime && (
              <div className="text-xs pt-2" style={{ color: 'var(--footer-muted)' }}>
                Dhaka, Bangladesh (GMT+6) · <span className="font-semibold text-white">{dhakaTime}</span>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: 'var(--footer-muted)' }}>
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p>Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
