import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-8", variant = 'full', light = false }) => {
  const primaryColor = light ? "#FFFFFF" : "#0A2540";
  const accentColor = "#D4AF37"; // Dourado
  const techColor = "#0066CC"; // Azul Tecnológico

  if (variant === 'icon') {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 20H50C66.5685 20 80 33.4315 80 50C80 66.5685 66.5685 80 50 80H20V20Z" stroke={primaryColor} strokeWidth="8" strokeLinejoin="round"/>
        <path d="M45 20V80" stroke={techColor} strokeWidth="8" strokeLinecap="round"/>
        <path d="M45 50H70" stroke={accentColor} strokeWidth="8" strokeLinecap="round"/>
        <circle cx="35" cy="35" r="5" fill={techColor} />
      </svg>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 20H50C66.5685 20 80 33.4315 80 50C80 66.5685 66.5685 80 50 80H20V20Z" stroke={primaryColor} strokeWidth="8" strokeLinejoin="round"/>
        <path d="M45 20V80" stroke={techColor} strokeWidth="8" strokeLinecap="round"/>
        <path d="M45 50H70" stroke={accentColor} strokeWidth="8" strokeLinecap="round"/>
      </svg>
      <span className={`text-2xl font-bold tracking-tighter ${light ? 'text-white' : 'text-[#0A2540]'}`}>
        DR<span className="text-[#0066CC]">TECH</span>
      </span>
    </div>
  );
};

export default Logo;