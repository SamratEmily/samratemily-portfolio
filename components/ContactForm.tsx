import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { PERSONAL_INFO } from '../constants';

const FORMSPREE_FORM_ID = 'xkogdzbj';

const inputClass =
  'w-full bg-[var(--bg-raised)] border border-[var(--border-muted)] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#702fff] transition-all text-[var(--text-primary)] placeholder:text-[var(--text-muted)]';

const ContactForm: React.FC = () => {
  const [state, handleSubmit, reset] = useForm(FORMSPREE_FORM_ID);

  if (state.succeeded) {
    return (
      <div className="text-center py-10" role="status">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 mb-5">
          <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
          Message Sent Successfully!
        </h3>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          Thanks for reaching out! I'll get back to you as soon as possible.
        </p>
        <button type="button" onClick={reset} className="water-btn water-btn--filled">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="md:col-span-5 space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-[#702fff]/10 border border-[#702fff]/20 flex items-center justify-center text-[var(--accent-text)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-display font-bold uppercase tracking-widest text-[var(--text-muted)]">
              Email
            </p>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-sm sm:text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors break-all"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-[#702fff]/10 border border-[#702fff]/20 flex items-center justify-center text-[var(--accent-text)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div>
            <p className="text-[11px] font-display font-bold uppercase tracking-widest text-[var(--text-muted)]">
              Phone
            </p>
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/[^\d+]/g, '')}`}
              className="text-sm sm:text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
            >
              {PERSONAL_INFO.phone}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-[#702fff]/10 border border-[#702fff]/20 flex items-center justify-center text-[var(--accent-text)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <p className="text-[11px] font-display font-bold uppercase tracking-widest text-[var(--text-muted)]">
              Location
            </p>
            <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
              {PERSONAL_INFO.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full border border-[var(--border-muted)] bg-[var(--bg-raised)] text-xs font-display font-semibold text-[var(--text-primary)] hover:border-[#702fff] transition-colors"
          >
            GitHub (@{PERSONAL_INFO.githubHandle}) ↗
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full border border-[var(--border-muted)] bg-[var(--bg-raised)] text-xs font-display font-semibold text-[var(--text-primary)] hover:border-[#702fff] transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="sr-only">Your Name</label>
            <input id="name" type="text" name="name" placeholder="Your Name" autoComplete="name" className={inputClass} required />
            <ValidationError prefix="Name" field="name" errors={state.errors} className="text-rose-500 text-xs mt-1" />
          </div>
          <div>
            <label htmlFor="email" className="sr-only">Email Address</label>
            <input id="email" type="email" name="email" placeholder="Email Address" autoComplete="email" className={inputClass} required />
            <ValidationError prefix="Email" field="email" errors={state.errors} className="text-rose-500 text-xs mt-1" />
          </div>
        </div>
        <div>
          <label htmlFor="message" className="sr-only">Your Message</label>
          <textarea id="message" name="message" placeholder="Tell me about your project or opportunity..." rows={4} className={`${inputClass} resize-none`} required />
          <ValidationError prefix="Message" field="message" errors={state.errors} className="text-rose-500 text-xs mt-1" />
        </div>
        <ValidationError errors={state.errors} className="text-rose-500 text-xs" />
        <button
          type="submit"
          disabled={state.submitting}
          className="water-btn water-btn--filled w-full sm:w-auto disabled:opacity-50"
        >
          <span>{state.submitting ? 'Sending...' : 'Send Message'}</span>
          <span aria-hidden="true">↗</span>
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
