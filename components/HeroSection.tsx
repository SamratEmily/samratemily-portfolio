import React from 'react';
import { PERSONAL_INFO, HERO_METRICS } from '../constants';
import { navigate } from '../router';

const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative pt-24 pb-12 md:pt-28 md:pb-16 overflow-hidden hero-grid-bg border-b border-[var(--border-muted)]"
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
        {/* Layered Giant Name + Transparent Cutout Portrait + Stroke Overlay */}
        <div className="relative flex flex-col items-center justify-center pt-4 md:pt-8">
          {/* Layer 1: Solid Giant Single-Line Name (Behind Portrait) */}
          <h1
            className="w-full text-center font-display font-extrabold uppercase tracking-tight leading-[0.9] text-[clamp(2.5rem,9.1vw,7.3rem)] text-[var(--text-primary)] select-none z-0"
          >
            {PERSONAL_INFO.displayName}
          </h1>

          {/* Layer 3: Outlined Stroke Overlay (In Front of Portrait Hair) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none w-full text-center font-display font-extrabold uppercase tracking-tight leading-[0.9] text-[clamp(2.5rem,9.1vw,7.3rem)] hero-outline-text absolute top-4 md:top-8 left-0 right-0 z-20"
          >
            {PERSONAL_INFO.displayName}
          </div>

          {/* Horizontal Role Bar flanking the portrait */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-4 mt-2 md:-mt-4 relative z-10">
            {/* Left Role */}
            <div className="md:col-span-4 flex items-center justify-center md:justify-start gap-3 order-2 md:order-1">
              <span className="w-2 h-2 rounded-full bg-[#702fff] shrink-0" aria-hidden="true" />
              <span className="font-display font-medium text-base sm:text-lg text-[var(--text-primary)] whitespace-nowrap">
                {PERSONAL_INFO.role}
              </span>
              <span className="hidden md:block h-px flex-1 bg-gradient-to-r from-[#702fff]/60 to-transparent" aria-hidden="true" />
            </div>

            {/* Center Cutout Portrait */}
            <div className="md:col-span-4 flex justify-center relative order-1 md:order-2 -mt-6 sm:-mt-10 md:-mt-14">
              {/* Soft Purple Radial Glow behind portrait */}
              <div
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full blur-3xl opacity-35"
                style={{ background: 'radial-gradient(circle, #702fff 0%, #910bfc 40%, transparent 72%)' }}
                aria-hidden="true"
              />
              <img
                src={PERSONAL_INFO.heroPortrait}
                alt={PERSONAL_INFO.name}
                className="relative z-10 w-[260px] sm:w-[310px] md:w-[340px] h-auto object-contain select-none"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                }}
              />
            </div>

            {/* Right Role */}
            <div className="md:col-span-4 flex items-center justify-center md:justify-end gap-3 order-3">
              <span className="hidden md:block h-px flex-1 bg-gradient-to-l from-[#702fff]/60 to-transparent" aria-hidden="true" />
              <span className="font-display font-medium text-base sm:text-lg text-[var(--text-primary)] whitespace-nowrap">
                Full-Stack <span className="text-[var(--accent-text)]">&amp;</span> WordPress
              </span>
              <span className="w-2 h-2 rounded-full bg-[#702fff] shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Bottom Split: Left #OPENTOWORK + Tagline | Right KPIs + Water-Wave CTA */}
        <div className="relative z-20 -mt-6 md:-mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="max-w-sm space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-display font-bold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              #OPENTOWORK
            </div>
            <p className="text-sm sm:text-[15px] text-[var(--text-primary)] opacity-85 leading-relaxed">
              {PERSONAL_INFO.heroTagline}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-5 w-full md:w-auto">
            {/* KPI Counters */}
            <div className="flex items-center gap-7 sm:gap-9">
              {HERO_METRICS.map((kpi) => {
                const hasPlus = kpi.value.endsWith('+');
                const num = hasPlus ? kpi.value.slice(0, -1) : kpi.value;
                return (
                  <div key={kpi.label} className="md:text-right">
                    <div className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] leading-none">
                      {num}
                      {hasPlus && <span className="text-[var(--accent-text)]">+</span>}
                    </div>
                    <div className="font-display font-semibold text-[10px] tracking-widest uppercase text-[var(--text-muted)] mt-1.5">
                      {kpi.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Water-Wave CTA */}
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
