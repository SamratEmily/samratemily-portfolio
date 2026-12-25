import React, { useEffect, useState } from 'react';
import {
  PERSONAL_INFO,
  EXPERIENCES,
  EDUCATION,
  SKILL_COLUMNS,
  ACADEMIC_REFERENCES,
} from '../constants';
import { navigate } from '../router';

const AboutPage: React.FC = () => {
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
    <div className="pt-28 pb-20">
      {/* Cover Header & Profile */}
      <section className="pb-12 border-b border-[var(--border-muted)] hero-grid-bg">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6 pt-4">
          <div className="theme-card rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-5">
              <img
                src={PERSONAL_INFO.coverPhoto}
                alt={PERSONAL_INFO.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-[#702fff]"
              />
              <div>
                <span className="eyebrow block mb-1">ABOUT ME</span>
                <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm sm:text-base text-[var(--text-muted)] mt-1">
                  {PERSONAL_INFO.headlineRole} · {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/contact-me')}
                className="water-btn water-btn--filled"
              >
                <span>Contact Me</span>
                <span aria-hidden="true">↗</span>
              </button>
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

          {/* In-page anchor sub-nav */}
          <div className="flex flex-wrap gap-2 mt-6">
            {[
              { href: '#about-summary', label: 'About' },
              { href: '#work-experience', label: 'Experience' },
              { href: '#education-history', label: 'Education' },
              { href: '#core-skills', label: 'Skills' },
              { href: '#references', label: 'References' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-1.5 rounded-full glass-pill text-xs font-display font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content: Left Sidebar + Right Details */}
      <section className="py-14">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="theme-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">
                Intro
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {PERSONAL_INFO.availabilityNote}
              </p>
              <div className="pt-3 border-t border-[var(--border-muted)] space-y-2 text-xs">
                <div>
                  <span className="text-[var(--text-muted)]">Email:</span>{' '}
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[var(--accent-text)] font-medium">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Phone:</span>{' '}
                  <span className="text-[var(--text-primary)] font-medium">{PERSONAL_INFO.phone}</span>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="theme-card rounded-2xl p-6 space-y-3">
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">
                Languages
              </h2>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-[var(--text-primary)]">Bengali</span>
                <span className="text-xs text-[var(--text-muted)]">Mother Tongue</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-[var(--text-primary)]">English</span>
                <span className="text-xs text-[var(--accent-text)] font-semibold">C1 Proficient</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="theme-card rounded-2xl p-6 space-y-3">
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-[var(--text-muted)]">
                Social Links
              </h2>
              <div className="flex flex-col gap-2 text-sm">
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-[var(--text-primary)] hover:text-[var(--accent-text)]">
                  GitHub (@{PERSONAL_INFO.githubHandle}) ↗
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-[var(--text-primary)] hover:text-[var(--accent-text)]">
                  LinkedIn ({PERSONAL_INFO.linkedinHandle}) ↗
                </a>
                <a href={PERSONAL_INFO.wpOrgSearch} target="_blank" rel="noopener noreferrer" className="text-[var(--text-primary)] hover:text-[var(--accent-text)]">
                  WordPress.org Plugins ↗
                </a>
              </div>
            </div>
          </aside>

          {/* Main Right Column */}
          <div className="lg:col-span-8 space-y-8">
            <div id="about-summary" className="theme-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-4">About Me</h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Experience */}
            <div id="work-experience" className="space-y-5">
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Work Experience</h2>
              {EXPERIENCES.map((exp) => (
                <div key={`${exp.company}-${exp.duration}`} className="theme-card rounded-2xl p-6 sm:p-8">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-display font-semibold uppercase tracking-wider bg-[#702fff]/15 text-[var(--accent-text)] mb-3">
                    {exp.duration}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">{exp.role}</h3>
                  <p className="text-sm font-medium text-[var(--accent-text)] mb-4">
                    {exp.companyUrl ? (
                      <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {exp.company} ↗
                      </a>
                    ) : (
                      exp.company
                    )}{' '}
                    · {exp.location}
                  </p>
                  <ul className="space-y-2">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#702fff] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education */}
            <div id="education-history" className="theme-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Education &amp; Training</h2>
                <a
                  href={PERSONAL_INFO.certificate}
                  download="Samrat_Hossen_BSC_Certificate.pdf"
                  className="text-xs font-display font-semibold text-[var(--accent-text)] hover:underline"
                >
                  Download B.Sc Certificate ↓
                </a>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-muted)] space-y-4">
                <div>
                  <div className="font-display font-bold text-lg text-[var(--text-primary)]">{EDUCATION.degree}</div>
                  <div className="text-sm text-[var(--accent-text)] mt-0.5">
                    {EDUCATION.institution} · {EDUCATION.duration} · CGPA {EDUCATION.cgpa}/{EDUCATION.cgpaScale}
                  </div>
                </div>

                {EDUCATION.ceremonyPhoto && (
                  <figure>
                    <button
                      type="button"
                      onClick={() => setShowCeremonyLightbox(true)}
                      className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border-muted)] bg-[var(--bg-card)] text-left focus:outline-none focus:ring-2 focus:ring-[#702fff]"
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
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-display font-semibold tracking-wide bg-black/55 text-white backdrop-blur-sm border border-white/15">
                        Expand ↗
                      </span>
                      {EDUCATION.ceremonyCaption && (
                        <figcaption className="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-white/95 leading-snug drop-shadow">
                          {EDUCATION.ceremonyCaption}
                        </figcaption>
                      )}
                    </button>
                  </figure>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((c) => (
                    <span key={c} className="text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-muted)] text-[var(--text-muted)]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {EDUCATION.previousEducation.map((edu) => (
                  <div key={edu.level} className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-muted)]">
                    <div className="font-display font-bold text-sm text-[var(--text-primary)]">{edu.level}</div>
                    <div className="text-xs text-[var(--accent-text)] mt-0.5">{edu.institution}</div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-1">
                      {edu.duration} · {edu.eqf}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div id="core-skills" className="theme-card rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Technical Skills</h2>
              <div className="grid sm:grid-cols-3 gap-5">
                {SKILL_COLUMNS.map((col) => (
                  <div key={col.title}>
                    <h3 className="font-display font-bold text-sm text-[var(--accent-text)] mb-2">{col.title}</h3>
                    <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                      {col.items.map((item) => (
                        <li key={item}>+ {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic References */}
            <div id="references" className="space-y-4">
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Academic References</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {ACADEMIC_REFERENCES.map((ref) => (
                  <div key={ref.email} className="theme-card rounded-xl p-5">
                    <div className="font-display font-bold text-base text-[var(--text-primary)]">{ref.name}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">{ref.title}</div>
                    <div className="text-xs text-[var(--text-muted)]">{ref.institution}</div>
                    <a href={`mailto:${ref.email}`} className="inline-block mt-2 text-xs font-medium text-[var(--accent-text)] hover:underline">
                      {ref.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default AboutPage;
