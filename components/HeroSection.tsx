import React, { useState } from 'react';
import { PERSONAL_INFO, HERO_METRICS } from '../constants';
import { navigate } from '../router';

const HeroSection: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden hero-grid-bg border-b border-[var(--border-muted)]"
    >
      {/* Architectural side crosshair rails */}
      <div className="pointer-events-none absolute inset-y-0 left-4 lg:left-10 hidden md:flex flex-col justify-between py-24 text-[var(--text-muted)] opacity-35 select-none font-mono text-xs">
        <span>+</span>
        <span>+</span>
        <span>+</span>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-4 lg:right-10 hidden md:flex flex-col justify-between py-24 text-[var(--text-muted)] opacity-35 select-none font-mono text-xs">
        <span>+</span>
        <span>+</span>
        <span>+</span>
      </div>

      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 relative">
        {/* Split Display Headline + Central Portrait */}
        <div className="relative flex flex-col items-center justify-center pt-4 pb-6 md:py-10">
          {/* Giant Background Display Name */}
          <div className="w-full text-center select-none pointer-events-none">
            <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.88] text-[clamp(3.2rem,10.5vw,8.2rem)]">
              <span className="block text-[var(--text-primary)]">SAMRAT</span>
              <span className="block hero-outline-text">HOSSEN</span>
            </h1>
          </div>

          {/* Central Portrait with Purple Radial Glow */}
          <div className="relative -mt-10 sm:-mt-16 md:-mt-24 z-10 flex flex-col items-center">
            <div
              className="absolute -inset-6 rounded-full blur-3xl opacity-35 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #702fff 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full p-1.5 bg-gradient-to-br from-[#702fff] via-[#910bfc] to-transparent shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-[var(--bg-card)] border-2 border-[var(--bg-page)]">
                {imgFailed ? (
                  <div className="w-full h-full flex items-center justify-center bg-[#702fff] text-white font-display font-bold text-5xl">
                    SH
                  </div>
                ) : (
                  <img
                    src={PERSONAL_INFO.coverPhoto}
                    alt={PERSONAL_INFO.name}
                    width={240}
                    height={240}
                    className="w-full h-full object-cover object-top"
                    onError={() => setImgFailed(true)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Role Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 my-6 text-center">
          <span className="font-display font-semibold text-sm sm:text-base tracking-wide text-[var(--text-primary)]">
            <span className="text-[#702fff] mr-2">•</span>
            {PERSONAL_INFO.role}
          </span>
          <span className="hidden sm:block h-px w-16 md:w-28 bg-[var(--border-color)]" aria-hidden="true" />
          <span className="font-display font-semibold text-sm sm:text-base tracking-wide text-[var(--text-muted)]">
            {PERSONAL_INFO.headlineRole}
            <span className="text-[#702fff] ml-2">•</span>
          </span>
        </div>

        {/* Bottom Split: Left #OPENTOWORK + Summary | Right KPIs + CTAs */}
        <div className="mt-10 pt-8 border-t border-[var(--border-muted)] grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-display font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              #OPENTOWORK
            </div>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:items-end gap-6">
            {/* KPI Counters */}
            <div className="grid grid-cols-3 gap-6 sm:gap-8 w-full sm:w-auto">
              {HERO_METRICS.map((kpi) => (
                <div key={kpi.label} className="sm:text-right">
                  <div className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] leading-none">
                    {kpi.value}
                  </div>
                  <div className="font-display font-semibold text-[11px] tracking-widest uppercase text-[var(--text-muted)] mt-1.5">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Water-Wave CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/contact-me"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact-me');
                }}
                className="water-btn water-btn--filled"
              >
                <span>Contact Me</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PERSONAL_INFO.resume}
                download="Samrat_Hossen_Resume.pdf"
                className="water-btn"
              >
                <span>Download Resume</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
