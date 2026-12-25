import React, { useState } from 'react';
import { WORDPRESS_PLUGINS, PERSONAL_INFO } from '../constants';
import { navigate } from '../router';

const valuePillars = [
  {
    title: 'Reviewed & Approved',
    desc: 'Every plugin follows WordPress.org coding standards, sanitization, and security best practices.',
  },
  {
    title: 'Lightweight',
    desc: 'Zero bloat and minimal database overhead — built to keep admin and frontend pages fast.',
  },
  {
    title: 'Free & Open Source',
    desc: '100% free on the official WordPress.org Plugin Directory with clean, readable PHP & JS.',
  },
  {
    title: 'Production Tested',
    desc: 'Informed by hands-on engineering across 25+ WooCommerce, Dokan, and enterprise WordPress sites.',
  },
];

const PluginsPage: React.FC = () => {
  const featured = WORDPRESS_PLUGINS[0];
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  return (
    <div className="pt-28 pb-16">
      {/* Hero Section matching aminurislam.me/plugins */}
      <section className="pb-16 hero-grid-bg border-b border-[var(--border-muted)]">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6 pt-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-display font-bold tracking-wider uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            LIVE · {WORDPRESS_PLUGINS.length} plugins approved on WordPress.org
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-[var(--text-primary)] tracking-tight leading-[1.05] max-w-3xl mb-5">
            WordPress plugins, crafted for real-world sites.
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed mb-8">
            Free, open-source, and lightweight. Each plugin solves one real problem cleanly — from{' '}
            <code className="text-[var(--accent-text)]">wp_mail()</code> auditing to intelligent page caching and URL access control.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a href="#all-plugins" className="water-btn water-btn--filled">
              <span>Explore Plugins</span>
              <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              onClick={() => navigate('/contact-me')}
              className="water-btn"
            >
              <span>Request a Custom Plugin</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          {/* 4-Column Stats Card */}
          <div className="theme-card rounded-2xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-muted)]">
            <div className="lg:pr-6">
              <div className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">03</div>
              <div className="text-xs font-display font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                Approved Plugins
              </div>
            </div>
            <div className="pt-4 lg:pt-0 lg:px-6">
              <div className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">25+</div>
              <div className="text-xs font-display font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                E-Commerce Sites
              </div>
            </div>
            <div className="pt-4 lg:pt-0 lg:px-6">
              <div className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">02+</div>
              <div className="text-xs font-display font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                Years WordPress Exp
              </div>
            </div>
            <div className="pt-4 lg:pt-0 lg:pl-6">
              <div className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">100%</div>
              <div className="text-xs font-display font-semibold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                Free &amp; Open Source
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plugin Spotlight */}
      <section className="py-16 md:py-20 border-b border-[var(--border-muted)]">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
          <div className="theme-card rounded-3xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="eyebrow">FEATURED PLUGIN</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold bg-[#702fff]/15 text-[var(--accent-text)]">
                  {featured.version}
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">
                {featured.name}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {featured.description}
              </p>

              <ul className="space-y-2.5">
                {featured.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={featured.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="water-btn water-btn--filled"
                >
                  <span>Download Free</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href={featured.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="water-btn"
                >
                  <span>View on WordPress.org</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* Browser Mockup Preview with Real Official Banner */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--border-muted)] bg-[var(--bg-raised)] overflow-hidden shadow-xl">
                <div className="px-4 py-3 border-b border-[var(--border-muted)] flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    wordpress.org/plugins/{featured.slug}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox({ src: featured.banner, title: `${featured.name} (${featured.version})` })}
                  className="block w-full overflow-hidden group"
                  aria-label={`Preview ${featured.name} banner`}
                >
                  <img
                    src={featured.banner}
                    alt={`${featured.name} WordPress.org official banner`}
                    className="w-full aspect-[3/1] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[var(--accent-text)]">wp_mail() hook → Admin Log</span>
                    <span className="px-2.5 py-0.5 rounded-full font-semibold bg-emerald-500/15 text-emerald-500">
                      Tested WP 7.1+
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-muted)] text-xs text-[var(--text-muted)] font-mono">
                    [OK] WooCommerce order confirmation logged · 12ms
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Plugins Grid */}
      <section id="all-plugins" className="py-16 md:py-20" style={{ backgroundColor: 'var(--bg-section)' }}>
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow block mb-2">PLUGIN COLLECTION</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)]">
                All Approved Plugins
              </h2>
            </div>
            <a
              href={PERSONAL_INFO.wpOrgSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-display font-semibold text-[var(--accent-text)] hover:underline"
            >
              Browse WordPress.org Profile ↗
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {WORDPRESS_PLUGINS.map((plugin) => (
              <article
                key={plugin.slug}
                className="theme-card rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all"
              >
                <div>
                  {/* Browser Frame Header */}
                  <div className="px-4 py-2.5 bg-[var(--bg-raised)] border-b border-[var(--border-muted)] flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-rose-400/70" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                    </div>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                      /plugins/{plugin.slug}
                    </span>
                  </div>

                  {/* Official WordPress.org Banner */}
                  <button
                    type="button"
                    onClick={() => setLightbox({ src: plugin.banner, title: `${plugin.name} (${plugin.version})` })}
                    className="relative block w-full aspect-[3/1] overflow-hidden border-b border-[var(--border-muted)] bg-[var(--bg-raised)] group"
                    aria-label={`Enlarge ${plugin.name} banner`}
                  >
                    <img
                      src={plugin.banner}
                      alt={`${plugin.name} banner`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/75 text-white text-[10px] font-display font-bold">
                      {plugin.version}
                    </span>
                  </button>

                  <div className="p-6">
                    <div className="mb-3">
                      <h3 className="font-display font-bold text-xl text-[var(--text-primary)] leading-tight">
                        {plugin.name}
                      </h3>
                      <span className="text-xs font-medium text-[var(--accent-text)]">
                        {plugin.highlight}
                      </span>
                    </div>

                    <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                      {plugin.description}
                    </p>

                    <ul className="space-y-1.5 mb-5">
                      {plugin.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#702fff] shrink-0" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[var(--border-muted)] flex items-center gap-2">
                  <a
                    href={plugin.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-4 py-2 rounded-full border border-[var(--border-color)] text-xs font-display font-semibold text-[var(--text-primary)] hover:bg-[#702fff] hover:border-[#702fff] hover:text-white transition-colors"
                  >
                    WordPress.org ↗
                  </a>
                  <a
                    href={plugin.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-[var(--bg-raised)] border border-[var(--border-muted)] text-xs font-display font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    .ZIP ↓
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions Grid */}
      <section className="py-16 border-t border-[var(--border-muted)]">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {valuePillars.map((pillar, i) => (
              <div key={pillar.title} className="theme-card rounded-2xl p-6">
                <div className="font-display font-bold text-xs uppercase tracking-widest text-[var(--accent-text)] mb-3">
                  0{i + 1}
                </div>
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="theme-card rounded-3xl p-8 sm:p-12 text-center" style={{ background: 'var(--cta-bg)' }}>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] mb-3">
              Need a custom WordPress or WooCommerce plugin?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto mb-6">
              From Dokan multi-vendor extensions to custom REST APIs and performance plugins — let's build it cleanly.
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact-me')}
              className="water-btn water-btn--filled"
            >
              <span>Contact Me Now</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Plugin Banners */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-4xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between text-white">
              <span className="text-sm font-medium">{lightbox.title}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm"
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full rounded-2xl border border-white/15 bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PluginsPage;
