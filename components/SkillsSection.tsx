import React from 'react';
import { SKILL_COLUMNS } from '../constants';
import type { SkillColumn } from '../types';

const accentStyles: Record<
  SkillColumn['accent'],
  { bg: string; underline: string; plusBg: string; plusText: string }
> = {
  purple: {
    bg: '#702fff',
    underline: 'rgba(112, 47, 255, 0.28)',
    plusBg: 'rgba(112, 47, 255, 0.14)',
    plusText: '#702fff',
  },
  blue: {
    bg: '#0070f3',
    underline: 'rgba(0, 112, 243, 0.28)',
    plusBg: 'rgba(0, 112, 243, 0.14)',
    plusText: '#0070f3',
  },
  coral: {
    bg: '#ff5a5f',
    underline: 'rgba(255, 90, 95, 0.28)',
    plusBg: 'rgba(255, 90, 95, 0.14)',
    plusText: '#ff5a5f',
  },
};

const ColumnIcon: React.FC<{ accent: SkillColumn['accent'] }> = ({ accent }) => {
  if (accent === 'purple') {
    return (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    );
  }
  if (accent === 'blue') {
    return (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
};

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="eyebrow block mb-2">SPECIALTIES</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] tracking-tight">
            My Core Skills &amp; Expertise
          </h2>
        </div>

        {/* Single 3-Column Divided Card matching aminurislam.me */}
        <div className="theme-card rounded-[12px] overflow-hidden grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-muted)]">
          {SKILL_COLUMNS.map((col) => {
            const style = accentStyles[col.accent];
            return (
              <div key={col.title} className="specialty-col p-8 sm:p-10">
                {/* Offset Soft Tile + Circle Icon */}
                <div className="relative w-16 h-16 mb-8">
                  <div
                    className="w-14 h-16 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-muted)]"
                    aria-hidden="true"
                  />
                  <div
                    className="specialty-icon absolute top-2 left-6 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: style.bg }}
                  >
                    <ColumnIcon accent={col.accent} />
                  </div>
                </div>

                {/* Title with Partial Colored Underline */}
                <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-6 leading-snug">
                  <span
                    className="box-decoration-clone px-0.5"
                    style={{
                      backgroundImage: `linear-gradient(transparent 62%, ${style.underline} 62%)`,
                    }}
                  >
                    {col.title}
                  </span>
                </h3>

                {/* '+' Prefixed Items */}
                <ul className="space-y-3.5">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
                      <span
                        className="mt-0.5 w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-xs font-bold"
                        style={{ backgroundColor: style.plusBg, color: style.plusText }}
                        aria-hidden="true"
                      >
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
