import React from 'react';
import { ACHIEVEMENTS, PROBLEM_SOLVING } from '../constants';

const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 md:py-24 border-t border-[var(--border-muted)]">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="eyebrow block mb-2">PROBLEM SOLVING &amp; CONTESTS</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] tracking-tight">
            Competitive Programming &amp; Achievements
          </h2>
        </div>

        {/* Problem Solving Summary Card */}
        <div className="theme-card rounded-2xl p-6 sm:p-8 mb-10">
          <div className="grid md:grid-cols-3 gap-6 pb-8 border-b border-[var(--border-muted)]">
            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)]">
                {PROBLEM_SOLVING.problemsSolved}
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1">Problems Solved on Online Judges</p>
            </div>
            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)]">
                {PROBLEM_SOLVING.onlineContests}
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1">Online Programming Contests</p>
            </div>
            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)]">
                {PROBLEM_SOLVING.nationalContests}
              </div>
              <p className="text-sm text-[var(--text-muted)] mt-1">National &amp; Regional Contests (NCPC, ICPC)</p>
            </div>
          </div>

          <div className="pt-6 grid lg:grid-cols-12 gap-6 items-center">
            <ul className="lg:col-span-7 space-y-2.5">
              {PROBLEM_SOLVING.summaryPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#702fff] shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
              {PROBLEM_SOLVING.onlineJudges.map((oj) => (
                <span
                  key={oj}
                  className="px-3.5 py-1.5 rounded-full text-xs font-display font-semibold tracking-wide bg-[var(--bg-raised)] border border-[var(--border-muted)] text-[var(--text-primary)]"
                >
                  {oj}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* All 8 Contest Achievements */}
        <div className="grid sm:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((ach, index) => (
            <div
              key={`${ach.rank}-${ach.contest}`}
              className="theme-card rounded-xl p-5 flex items-center justify-between gap-4 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-14 h-14 rounded-xl bg-[#702fff]/10 border border-[#702fff]/25 flex flex-col items-center justify-center shrink-0">
                  <span className="font-display font-bold text-lg text-[var(--accent-text)] leading-none">
                    {ach.rank}
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)] mt-1">{ach.year}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                    {ach.contest}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Team: <span className="font-medium text-[var(--text-primary)]">{ach.team}</span>
                  </p>
                </div>
              </div>
              <span className="font-display font-bold text-2xl text-[var(--border-color)] select-none shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
