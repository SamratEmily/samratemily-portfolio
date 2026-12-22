import React from 'react';
import ContactForm from '../components/ContactForm';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20">
      <section className="py-12" style={{ background: 'var(--cta-bg)' }}>
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow block mb-3">CONTACT ME</span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)] tracking-tight leading-tight mb-4">
              Let's build something great together.
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Available for full-time software engineering roles, WordPress/WooCommerce projects, and AI/ML research collaborations.
            </p>
          </div>

          <div className="theme-card rounded-3xl p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
