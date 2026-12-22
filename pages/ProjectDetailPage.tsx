import React from 'react';
import { FEATURED_PROJECTS } from '../constants';
import { navigate } from '../router';

interface ProjectDetailPageProps {
  slug: string;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug }) => {
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-36 pb-24 max-w-[1170px] mx-auto px-4 sm:px-6 text-center">
        <span className="eyebrow block mb-3">404 · NOT FOUND</span>
        <h1 className="font-display font-bold text-4xl text-[var(--text-primary)] mb-4">
          Project Case Study Not Found
        </h1>
        <button type="button" onClick={() => navigate('/portfolio')} className="water-btn water-btn--filled">
          ← Back to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 pt-4">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => navigate('/portfolio')}
          className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors mb-8"
        >
          <span aria-hidden="true">←</span>
          <span>Portfolio</span>
        </button>

        {/* Case Study Header */}
        <div className="theme-card rounded-3xl p-6 sm:p-10 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#702fff]/15 text-[var(--accent-text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="water-btn water-btn--filled text-sm py-2 px-5"
              >
                <span>Visit Live / Repo</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight mb-2">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="text-base sm:text-lg font-medium text-[var(--accent-text)] mb-5">
              {project.subtitle}
            </p>
          )}
          <p className="text-base text-[var(--text-muted)] leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* KPI Strip */}
          {project.kpis && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-[var(--border-muted)]">
              {project.kpis.map((kpi) => (
                <div key={kpi.label} className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-muted)]">
                  <div className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 01 & 02 Sections */}
        <div className="grid md:grid-cols-2 gap-6">
          {project.highlights && project.highlights.length > 0 && (
            <div className="theme-card rounded-2xl p-6 sm:p-8">
              <span className="eyebrow block mb-2">01 — KEY FEATURES</span>
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-5">
                Core Capabilities
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#702fff] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.architecture && project.architecture.length > 0 && (
            <div className="theme-card rounded-2xl p-6 sm:p-8">
              <span className="eyebrow block mb-2">02 — ARCHITECTURE</span>
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-5">
                Technical Implementation
              </h2>
              <ul className="space-y-3">
                {project.architecture.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
