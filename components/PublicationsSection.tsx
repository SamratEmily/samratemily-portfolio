import React from 'react';
import { PUBLICATIONS, ACADEMIC_REFERENCES } from '../constants';

const PublicationsSection: React.FC = () => {
  return (
    <section
      id="publications"
      className="py-20 md:py-24 border-t border-[var(--border-muted)]"
      style={{ backgroundColor: 'var(--bg-section)' }}
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="eyebrow block mb-2">RESEARCH &amp; PUBLICATIONS</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] tracking-tight">
            IEEE Accepted Research
          </h2>
        </div>

        <div className="space-y-8">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.title}
              className="theme-card rounded-2xl p-6 sm:p-10 relative overflow-hidden"
            >
              <div
                className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20"
                style={{ background: '#702fff' }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#702fff]/15 text-[var(--accent-text)]">
                      {pub.publisher} · Accepted 2026
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-raised)] border border-[var(--border-muted)] text-[var(--text-muted)]">
                      {pub.date}
                    </span>
                  </div>

                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="water-btn text-xs sm:text-sm py-2 px-4"
                  >
                    <span>Read Paper</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)] leading-snug mb-2">
                  {pub.title}
                </h3>
                <p className="text-sm font-medium text-[var(--accent-text)] mb-4">
                  {pub.venue}
                </p>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed mb-6">
                  {pub.summary}
                </p>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {pub.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-muted)]"
                    >
                      <div className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
                        {m.value}
                      </div>
                      <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2 mb-6">
                  {pub.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#702fff] shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Authors & Research Areas */}
                <div className="pt-5 border-t border-[var(--border-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">Authors:</span>{' '}
                    {pub.authors.join(', ')}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pub.researchAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-full bg-[var(--bg-raised)] border border-[var(--border-muted)] text-[11px] font-medium text-[var(--accent-text)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Academic References */}
          <div className="pt-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-[var(--text-muted)] mb-4">
              Academic References
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {ACADEMIC_REFERENCES.map((ref) => (
                <div key={ref.email} className="theme-card rounded-xl p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display font-bold text-base text-[var(--text-primary)]">
                      {ref.name}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{ref.title}</div>
                    <div className="text-xs text-[var(--text-muted)]">{ref.institution}</div>
                  </div>
                  <a
                    href={`mailto:${ref.email}`}
                    className="px-3 py-1.5 rounded-full bg-[var(--bg-raised)] border border-[var(--border-muted)] text-xs font-medium text-[var(--accent-text)] hover:border-[#702fff] transition-colors shrink-0"
                  >
                    {ref.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
