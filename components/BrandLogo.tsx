import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 40, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="sh-brand-grad" x1="2" y1="2" x2="42" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#702fff" />
        <stop offset="55%" stopColor="#8522ff" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
      <linearGradient id="sh-brand-shine" x1="6" y1="4" x2="26" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Squircle background */}
    <rect x="2" y="2" width="40" height="40" rx="12" fill="url(#sh-brand-grad)" />
    <rect x="2" y="2" width="40" height="40" rx="12" fill="url(#sh-brand-shine)" />
    {/* Code-inspired S / H monogram */}
    <path
      d="M17.2 15.6C17.2 14.3 15.9 13.5 14.3 13.5C12.5 13.5 11.4 14.3 11.4 15.5C11.4 16.6 12.2 17.1 14.5 17.6C17.6 18.2 19.2 19.3 19.2 21.8C19.2 24.4 17.1 26.2 14.2 26.2C11.1 26.2 9.2 24.6 9.1 22.3H11.7C11.8 23.4 12.7 24.1 14.2 24.1C15.8 24.1 16.7 23.3 16.7 22.1C16.7 21 15.9 20.4 13.7 19.9C10.8 19.3 9 18.2 9 15.7C9 13.2 11.1 11.5 14.2 11.5C17.2 11.5 19.1 13.1 19.2 15.6H17.2Z"
      fill="#ffffff"
    />
    {/* Diagonal accent slash */}
    <path d="M24.2 11.2L19.8 32.8" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.1" strokeLinecap="round" />
    {/* Crisp H */}
    <path
      d="M25.6 18.2H28.1V23.2H32.5V18.2H35V30.5H32.5V25.3H28.1V30.5H25.6V18.2Z"
      fill="#ffffff"
    />
    {/* Small accent dot */}
    <circle cx="33.8" cy="13.2" r="1.9" fill="#34d399" />
  </svg>
);

export default BrandLogo;
