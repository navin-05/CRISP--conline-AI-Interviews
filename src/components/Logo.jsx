import React from 'react';

const Logo = ({ size = 'md', showText = true, className = '' }) => {
  const sizes = {
    sm: { container: 'w-8 h-8', text: 'text-lg', icon: 'text-sm' },
    md: { container: 'w-12 h-12', text: 'text-2xl', icon: 'text-base' },
    lg: { container: 'w-16 h-16', text: 'text-3xl', icon: 'text-xl' },
    xl: { container: 'w-24 h-24', text: 'text-5xl', icon: 'text-3xl' }
  };

  const sizeConfig = sizes[size] || sizes.md;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Icon */}
      <div className={`${sizeConfig.container} bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-xl shadow-lg flex items-center justify-center transform hover:scale-105 transition-transform duration-200`}>
        <div className="relative">
          {/* C Letter with modern design */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={`${sizeConfig.icon} w-full h-full`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 8C17 6 15 5 12 5C8 5 5 8 5 12C5 16 8 19 12 19C15 19 17 18 18 16"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="2" fill="white" />
          </svg>
        </div>
      </div>

      {/* Brand Name */}
      {showText && (
        <div className="flex flex-col">
          <span className={`${sizeConfig.text} font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent leading-none`}>
            CRISP
          </span>
          <span className="text-xs text-gray-500 font-medium tracking-wide">
            AI Interview Assistant
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
