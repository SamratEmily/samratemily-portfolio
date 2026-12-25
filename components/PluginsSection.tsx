import React from 'react';
import { WORDPRESS_PLUGINS } from '../constants';
import { navigate } from '../router';

const PluginsSection: React.FC = () => {
  return (
    <section id="plugins" className="py-20 md:py-24 border-t border-[var(--border-muted)]" style={{ backgroundColor: 'var(--bg-section)' }}>
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow block mb-2">OPEN-SOURCE CONTRIBUTIONS</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] tracking-tight">
              Published Plugins on WordPress.org
            </h2>
          </div>
          <a
            href="/plugins"
            onClick={(e) => {
              e.preventDefault();
              navigate('/plugins');
            }}
            className="water-btn self-start md:self-auto"
          >
            <span>Explore Plugins Page</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {WORDPRESS_PLUGINS.map((plugin) => (
            <a
              key={plugin.slug}
              href={plugin.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group theme-card rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all"
            >
              <div>
                {/* Official WordPress.org Banner Preview */}
                <div className="relative aspect-[3/1] overflow-hidden border-b border-[var(--border-muted)] bg-[var(--bg-raised)]">
                  <img
                    src={plugin.banner}
                    alt={`${plugin.name} WordPress.org banner`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-sm text-white text-[10px] font-display font-bold tracking-wider">
                    {plugin.version}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display font-bold text-xl text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                        {plugin.name}
                      </h3>
                      <div className="flex items-center gap-1 mt-1" aria-label={`${plugin.stars} out of 5 stars`}>
                        {Array.from({ length: plugin.stars }).map((_, idx) => (
                          <svg key={idx} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="text-xs text-[var(--text-muted)] ml-1">({plugin.stars})</span>
                      </div>
                    </div>

                    <span className="w-8 h-8 rounded-full border border-[var(--border-muted)] flex items-center justify-center text-xs text-[var(--text-muted)] group-hover:bg-[#702fff] group-hover:border-[#702fff] group-hover:text-white transition-all shrink-0">
                      ↗
                    </span>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {plugin.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[var(--border-muted)] flex items-center justify-between gap-2 text-xs">
                <span className="font-display font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  {plugin.highlight}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-raised)] text-[var(--text-muted)] font-medium">
                  WP.org
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PluginsSection;
