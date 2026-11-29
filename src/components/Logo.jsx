import React from 'react';

export default function Logo({ size = 'default', showTagline = false, className = '' }) {
  const isSmall = size === 'small';
  const isLarge = size === 'large';

  const iconSize = isSmall ? 'w-8 h-8' : isLarge ? 'w-12 h-12' : 'w-10 h-10';
  const titleSize = isSmall ? 'text-lg' : isLarge ? 'text-2xl' : 'text-xl';

  return (
    <div className={`flex items-center gap-2.5 group cursor-pointer ${className}`}>
      {/* Custom Geometric Spark + Code Bracket Icon */}
      <div className={`relative ${iconSize} flex-shrink-0 transition-transform duration-300 group-hover:scale-105`}>
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* Background Rounded Shield */}
          <rect width="64" height="64" rx="14" fill="#0B4DBA" />
          
          {/* Subtle Glow Overlay */}
          <rect width="64" height="64" rx="14" fill="url(#blue_gradient)" />
          
          {/* Code bracket left */}
          <path 
            d="M21 21L11 32L21 43" 
            stroke="#FFFFFF" 
            strokeWidth="4.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          
          {/* Code bracket right */}
          <path 
            d="M43 21L53 32L43 43" 
            stroke="#FFFFFF" 
            strokeWidth="4.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          
          {/* Dynamic 8-Point Geometric Spark in Vibrant Orange */}
          <path 
            d="M32 12L34.6 25.2L46 27.5L36.8 33.2L38.5 45.5L30.5 37.2L20.5 41.5L25.8 31.8L19.5 24.2L30.2 24.8L32 12Z" 
            fill="#FF6B00" 
          />
          
          {/* Bright Core Center */}
          <circle cx="32" cy="32" r="3.2" fill="#FFFFFF" />

          <defs>
            <linearGradient id="blue_gradient" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E40AF" stopOpacity="0.4" />
              <stop offset="1" stopColor="#0B4DBA" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center tracking-tight font-extrabold font-sans">
          <span className={`${titleSize} text-brand-blue tracking-tight`}>Spark</span>
          <span className={`${titleSize} text-brand-orange tracking-tight`}>Nexz</span>
        </div>
        {showTagline && (
          <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 -mt-1">
            Software & Web Studio
          </span>
        )}
      </div>
    </div>
  );
}
