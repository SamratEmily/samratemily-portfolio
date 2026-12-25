import React, { useEffect, useState } from 'react';
import { EXPERIENCES, EDUCATION, PERSONAL_INFO } from '../constants';

const ExperienceSection: React.FC = () => {
  const [showCeremonyLightbox, setShowCeremonyLightbox] = useState(false);

  useEffect(() => {
    if (!showCeremonyLightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowCeremonyLightbox(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCeremonyLightbox]);

  return (
    <section id="experience" className="py-20 md:py-24 border-t border-[var(--border-muted)]">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="eyebrow block mb-2">CAREER &amp; EDUCATION</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] tracking-tight">
            Work Experience &amp; Academic Background
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Experience Column */}
          <div className="lg:col-span-8 space-y-6">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.company}-${exp.duration}`} className="theme-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-muted)]">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-display font-semibold uppercase tracking-wider bg-[#702fff]/15 text-[var(--accent-text)] mb-3">
                      {exp.duration}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="text-base font-medium text-[var(--accent-text)] mt-1">
                      {exp.companyUrl ? (
                        <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {exp.company} ↗
                        </a>
                      ) : (
                        exp.company
                      )}{' '}
                      <span className="text-xs text-[var(--text-muted)] font-normal">· {exp.location}</span>
                    </p>
                  </div>
                </div>

                {/* Experience Bullets */}
                <ul className="mt-5 space-y-3">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#702fff] shrink-0" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                {exp.technologies && (
                  <div className="mt-5 pt-4 border-t border-[var(--border-muted)] flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-display font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--bg-raised)] border border-[var(--border-muted)] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Key Projects */}
                {exp.keyProjects && exp.keyProjects.length > 0 && (
                  <div className="mt-7 pt-6 border-t border-[var(--border-muted)]">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--text-primary)] mb-4">
                      Key Production Projects
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {exp.keyProjects.map((kp) => (
                        <div
                          key={kp.name}
                          className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-muted)]"
                        >
                          <div className="font-display font-bold text-base text-[var(--text-primary)] mb-1.5">
                            {kp.name}
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-3">
                            {kp.detail}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {kp.stack.map((tech) => (
                              <span
                                key={tech}
                                className="text-[10px] font-display font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-muted)] text-[var(--text-muted)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Education & Languages Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="theme-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              <div
                className="absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl opacity-20 pointer-events-none"
                style={{ background: '#702fff' }}
                aria-hidden="true"
              />
              <span className="inline-block px-3 py-1 rounded-full text-xs font-display font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-500 mb-4">
                {EDUCATION.duration} · {EDUCATION.status}
              </span>
              <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] leading-snug mb-2">
                {EDUCATION.degree}
              </h3>
              <p className="text-sm font-semibold text-[var(--accent-text)] mb-4">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>

              {EDUCATION.ceremonyPhoto && (
                <figure className="mb-5">
                  <button
                    type="button"
                    onClick={() => setShowCeremonyLightbox(true)}
                    className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border-muted)] bg-[var(--bg-raised)] text-left focus:outline-none focus:ring-2 focus:ring-[#702fff]"
                    aria-label="View graduation ceremony photo larger"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={EDUCATION.ceremonyPhoto}
                        alt={EDUCATION.ceremonyCaption || 'Graduation Ceremony'}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-display font-semibold tracking-wide bg-black/55 text-white backdrop-blur-sm border border-white/15">
                      Expand ↗
                    </span>
                    {EDUCATION.ceremonyCaption && (
                      <figcaption className="absolute bottom-2.5 left-3 right-3 text-[11px] font-medium text-white/95 leading-snug drop-shadow">
                        {EDUCATION.ceremonyCaption}
                      </figcaption>
                    )}
                  </button>
                </figure>
              )}

              <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-muted)] flex items-center justify-between mb-5">
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    CGPA
                  </span>
                  <span className="font-display font-bold text-3xl text-[var(--text-primary)]">
                    {EDUCATION.cgpa}
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)] font-medium">
                  out of {EDUCATION.cgpaScale}
                </span>
              </div>

              <div className="mb-5">
                <div className="text-[11px] font-display font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Core Coursework
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-raised)] border border-[var(--border-muted)] text-[var(--text-muted)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={PERSONAL_INFO.certificate}
                download="Samrat_Hossen_BSC_Certificate.pdf"
                className="water-btn w-full text-sm"
              >
                <span>Download B.Sc Certificate</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            {/* HSC & SSC */}
            <div className="theme-card rounded-2xl p-6 space-y-4">
              <div className="text-xs font-display font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Earlier Education
              </div>
              {EDUCATION.previousEducation.map((edu) => (
                <div key={edu.level} className="pb-3 last:pb-0 border-b last:border-b-0 border-[var(--border-muted)]">
                  <div className="font-display font-bold text-sm text-[var(--text-primary)]">{edu.level}</div>
                  <div className="text-xs text-[var(--accent-text)] mt-0.5">{edu.institution}</div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    {edu.duration} · {edu.location} · {edu.eqf}
                  </div>
                </div>
              ))}
            </div>

            {/* Language Skills */}
            <div className="theme-card rounded-2xl p-6 space-y-3">
              <div className="text-xs font-display font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Language Skills
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-[var(--text-primary)]">Bengali</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--bg-raised)] text-[var(--text-muted)]">
                  Mother Tongue
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-[var(--text-primary)]">English</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#702fff]/15 text-[var(--accent-text)] font-semibold">
                  C1 Proficient (All Skills)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showCeremonyLightbox && EDUCATION.ceremonyPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={EDUCATION.ceremonyCaption || 'Graduation Ceremony Photo'}
          onClick={() => setShowCeremonyLightbox(false)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowCeremonyLightbox(false)}
              className="absolute -top-11 right-0 px-3 py-1 rounded-full text-xs font-display font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
            >
              Close ✕
            </button>
            <img
              src={EDUCATION.ceremonyPhoto}
              alt={EDUCATION.ceremonyCaption || 'Graduation Ceremony'}
              className="w-full max-h-[82vh] object-contain rounded-2xl border border-white/15 shadow-2xl"
            />
            {EDUCATION.ceremonyCaption && (
              <p className="text-center text-xs sm:text-sm text-white/85 mt-3">
                {EDUCATION.ceremonyCaption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default ExperienceSection;
