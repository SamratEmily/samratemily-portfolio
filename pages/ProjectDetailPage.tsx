import React, { useState } from 'react';
import { FEATURED_PROJECTS } from '../constants';
import { navigate } from '../router';

interface ProjectDetailPageProps {
  slug: string;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug }) => {
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);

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

  const activeVideo = project.videos?.[activeVideoIdx] || project.videos?.[0];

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

        {/* Embedded Video Walkthroughs (YouTube / MP4) */}
        {activeVideo && project.videos && (
          <div className="theme-card rounded-3xl p-6 sm:p-8 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <span className="eyebrow block mb-1">LIVE DEMO</span>
                <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                  Video Walkthrough{project.videos.length > 1 ? 's' : ''}
                </h2>
              </div>

              {project.videos.length > 1 && (
                <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full glass-pill self-start">
                  {project.videos.map((v, idx) => {
                    const isSelected = idx === activeVideoIdx;
                    return (
                      <button
                        key={v.title}
                        type="button"
                        onClick={() => setActiveVideoIdx(idx)}
                        className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
                        style={
                          isSelected
                            ? { backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-text)' }
                            : { color: 'var(--text-muted)' }
                        }
                      >
                        {v.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[var(--border-muted)] bg-black">
              {activeVideo.type === 'youtube' ? (
                <iframe
                  key={activeVideo.url}
                  src={activeVideo.url}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <video
                  key={activeVideo.url}
                  src={activeVideo.url}
                  controls
                  playsInline
                  poster={project.previewImage}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </div>
        )}

        {/* Screenshots Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="theme-card rounded-3xl p-6 sm:p-8 mb-8">
            <span className="eyebrow block mb-1">PRODUCT PREVIEW</span>
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-5">
              Interface Screenshots
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.gallery.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxImg(img)}
                  className="group text-left rounded-2xl overflow-hidden border border-[var(--border-muted)] bg-[var(--bg-raised)] hover:border-[#702fff] transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 text-xs font-medium text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                    {img.caption}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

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

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.caption}
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-5xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between text-white">
              <span className="text-sm font-medium">{lightboxImg.caption}</span>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm"
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption}
              className="w-full max-h-[82vh] object-contain rounded-2xl border border-white/15 bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetailPage;
