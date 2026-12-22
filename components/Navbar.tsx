import React, { useState, useRef, useEffect } from 'react';
import { PERSONAL_INFO } from '../constants';
import { navigate } from '../router';
import type { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  pathname: string;
}

const navLinks = [
  { path: '/', name: 'Home' },
  { path: '/about-me', name: 'About Me' },
  { path: '/portfolio', name: 'Portfolio' },
  { path: '/plugins', name: 'WP Plugins' },
  { path: '/research', name: 'Research' },
  { path: '/contact-me', name: 'Contact Me' },
];

const themeOptions: { id: ThemeMode; label: string; desc: string }[] = [
  { id: 'dark', label: 'Dark Mode', desc: 'Deep obsidian' },
  { id: 'light', label: 'Light Mode', desc: 'Crisp navy & white' },
  { id: 'reading', label: 'Reading Mode', desc: 'Warm paper' },
];

const ThemeIcon: React.FC<{ mode: ThemeMode; className?: string }> = ({ mode, className = 'w-4 h-4' }) => {
  if (mode === 'dark') {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    );
  }
  if (mode === 'light') {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
};

const Navbar: React.FC<NavbarProps> = ({ theme, onThemeChange, pathname }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isRouteActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-colors">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between gap-4">
        {/* Left Brand Monogram */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="flex items-center gap-3 group shrink-0 glass-pill pl-1.5 pr-4 py-1.5 rounded-full shadow-sm"
        >
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs text-white shadow-md transition-transform group-hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #702fff 0%, #910bfc 100%)' }}
          >
            {PERSONAL_INFO.initials}
          </span>
          <span className="leading-tight hidden sm:block">
            <span className="block font-display font-bold text-sm tracking-tight text-[var(--text-primary)]">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="block text-[10px] font-medium text-[var(--text-muted)]">
              {PERSONAL_INFO.role}
            </span>
          </span>
        </a>

        {/* Center Frosted Glass Pill Bar (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-full glass-pill shadow-sm"
        >
          {navLinks.map((link) => {
            const isActive = isRouteActive(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.path);
                }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--nav-active-bg)',
                        color: 'var(--nav-active-text)',
                      }
                    : undefined
                }
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Theme Switcher + Mobile Menu */}
        <div className="flex items-center gap-2">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setThemeOpen((prev) => !prev)}
              aria-label="Choose theme"
              aria-expanded={themeOpen}
              className="w-10 h-10 rounded-full glass-pill flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--ai-purple)] transition-colors"
              title="Choose theme"
            >
              <ThemeIcon mode={theme} className="w-[18px] h-[18px]" />
            </button>

            {themeOpen && (
              <div
                role="menu"
                aria-label="Theme options"
                className="absolute right-0 mt-2 w-48 rounded-2xl theme-card shadow-2xl p-1.5 z-50"
              >
                {themeOptions.map((opt) => {
                  const selected = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onThemeChange(opt.id);
                        setThemeOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                        selected
                          ? 'bg-[#702fff]/15 text-[var(--accent-text)] font-semibold'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-raised)]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <ThemeIcon mode={opt.id} className="w-4 h-4 shrink-0" />
                        <span>
                          <span className="block leading-tight">{opt.label}</span>
                          <span className="block text-[11px] text-[var(--text-muted)] font-normal">
                            {opt.desc}
                          </span>
                        </span>
                      </span>
                      {selected && (
                        <span className="w-2 h-2 rounded-full bg-[#702fff]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full glass-pill flex items-center justify-center text-[var(--text-primary)]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        inert={!mobileOpen}
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 mt-2 p-3 rounded-2xl theme-card shadow-xl space-y-1">
          {navLinks.map((link) => {
            const isActive = isRouteActive(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.path);
                  setMobileOpen(false);
                }}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--nav-active-bg)',
                        color: 'var(--nav-active-text)',
                      }
                    : { color: 'var(--text-primary)' }
                }
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
