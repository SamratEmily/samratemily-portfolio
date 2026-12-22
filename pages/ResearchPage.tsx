import React from 'react';
import PublicationsSection from '../components/PublicationsSection';
import AchievementsSection from '../components/AchievementsSection';

const ResearchPage: React.FC = () => {
  return (
    <div className="pt-20">
      <PublicationsSection />
      <AchievementsSection />
    </div>
  );
};

export default ResearchPage;
