import React, { useState } from 'react';
import { FEATURED_PROJECTS } from '../constants';
import { navigate } from '../router';
import type { Project } from '../types';

const accentGlow: Record<NonNullable<Project['accent']>, string> = {
  purple: 'rgba(112, 47, 255, 0.16)',
  blue: 'rgba(0, 112, 243, 0.16)',
  amber: 'rgba(245, 158, 11, 0.16)',
  teal: 'rgba(20, 184, 166, 0.16)',
  indigo: 'rgba(99, 102, 241, 0.16)',
  rose: 'rgba(244, 63, 94, 0.16)',
};

const tabs: { id: 'all' | Project['category']; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'live', label: 'Live Platforms' },
  { id: 'professional', label: 'Client & E-Commerce' },
  { id: 'personal', label: 'Full-Stack' },
];

const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | Project['category']>('all');

  const filtered =
    filter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="pt-28 pb-20">
      <section className="pb-12 border-b border-[var(--border-muted)] hero-grid-bg">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6 pt-6">
          <span className="eyebrow block mb-2">PORTFOLIO &amp; CASE STUDIES</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-[var(--text-primary)] tracking-tight mb-4">
            Selected Work &amp; Production Systems
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mb-8">
            Click any project to view its dedicated case study, architecture highlights, and live deployment links.
          </p>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full glass-pill">
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--nav-active-bg)',
                          color: 'var(--nav-active-text)',
                        }
                      : { color: 'var(--text-muted)' }
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => {
              const glow = accentGlow[proj.accent || 'purple'];
              return (
                <article
                  key={proj.slug}
                  onClick={() => navigate(`/portfolio/${proj.slug}`)}
                  className="cursor-pointer group theme-card rounded-2xl overflow-hidden flex flex-col justify-between relative hover:-translate-y-1 transition-all"
                >
                  <div
                    className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full blur-2xl opacity-70"
                    style={{ background: `radial-gradient(circle, ${glow} 0%, transparent 70%)` }}
                    aria-hidden="true"
                  />

                  {proj.previewImage && (
                    <div className="relative h-44 overflow-hidden border-b border-[var(--border-muted)] bg-[var(--bg-raised)]">
                      <img
                        src={proj.previewImage}
                        alt={`${proj.title} preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      {proj.videos && proj.videos.length > 0 && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm text-white text-[10px] font-display font-bold uppercase tracking-wider flex items-center gap-1">
                          <span className="text-[#a855f7]">▶</span> Demo Video
                        </span>
                      )}
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-display font-bold tracking-widest uppercase bg-[var(--bg-raised)] border border-[var(--border-muted)] text-[var(--accent-text)]">
                        {proj.technologies.join(' · ')}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[var(--border-muted)] flex items-center justify-center text-xs text-[var(--text-muted)] group-hover:bg-[#702fff] group-hover:border-[#702fff] group-hover:text-white transition-all shrink-0">
                        ↗
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-xl text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors mb-1">
                      {proj.title}
                    </h2>
                    {proj.subtitle && (
                      <p className="text-xs font-medium text-[var(--accent-text)] mb-3">
                        {proj.subtitle}
                      </p>
                    )}

                    <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5 flex-1">
                      {proj.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="rounded-xl border border-[var(--border-muted)] bg-[var(--bg-raised)] px-3 py-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-rose-400/70" />
                          <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                          <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                        </div>
                        <span className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                          {proj.domain || proj.slug}
                        </span>
                        <span className="text-[10px] font-display font-semibold uppercase tracking-wider text-[var(--accent-text)] shrink-0">
                          Case study
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
