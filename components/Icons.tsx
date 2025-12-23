import React from 'react';

export type IconKey = 
  | 'sparkle' | 'settings' | 'home' | 'back' | 'check' | 'close' | 'hint' | 'bulb'
  | 'elementary' | 'junior' | 'high' | 'arrow-right'
  | 'calc' | 'shape' | 'clock' | 'ruler' | 'graph' | 'volume' | 'fraction' | 'scale' | 'pencil'
  | 'count' | 'train' | 'unknown' | 'sad-face';

interface IconProps {
  name: string; // string to allow flexible keys from constants
  className?: string;
}

const Icons: React.FC<IconProps> = ({ name, className = "w-6 h-6" }) => {
  const commonProps = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24"
  };

  switch (name) {
    // --- UI Icons ---
    case 'sparkle':
      return (
        <svg {...commonProps}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    case 'settings':
      return (
        <svg {...commonProps}>
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'home':
      return (
        <svg {...commonProps}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'back':
      return (
        <svg {...commonProps}>
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...commonProps}>
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      );
    case 'hint':
    case 'bulb':
      return (
        <svg {...commonProps}>
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
        </svg>
      );
    case 'sad-face':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      );
    
    // --- Category Icons ---
    case 'elementary': // Backpack style
      return (
        <svg {...commonProps}>
          <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10z" />
          <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
          <path d="M9 12h6" />
        </svg>
      );
    case 'junior': // School building style
      return (
        <svg {...commonProps}>
          <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5" />
          <rect x="9" y="9" width="6" height="4" />
        </svg>
      );
    case 'high': // Mortarboard / Grad cap
      return (
        <svg {...commonProps}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );

    // --- Math Topic Icons ---
    case 'calc': // +/-
      return (
        <svg {...commonProps}>
          <path d="M12 5v14M5 12h14" />
          <circle cx="12" cy="12" r="10" strokeOpacity="0.2"/>
        </svg>
      );
    case 'shape': // Triangle/Square
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="7" height="7" />
          <circle cx="17.5" cy="17.5" r="3.5" />
          <path d="M16.5 3.5l3.5 6h-7z" />
        </svg>
      );
    case 'clock': // Watch/Clock
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'ruler':
      return (
        <svg {...commonProps}>
           <path d="M2 12h20" />
           <path d="M4 12v-3" />
           <path d="M8 12v-4" />
           <path d="M12 12v-3" />
           <path d="M16 12v-4" />
           <path d="M20 12v-3" />
        </svg>
      );
    case 'graph':
      return (
        <svg {...commonProps}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'volume': // Cup/Liquid
      return (
        <svg {...commonProps}>
          <path d="M6 4h12l-2 16H8L6 4z" />
          <path d="M6 8h12" strokeDasharray="2 2"/>
        </svg>
      );
    case 'fraction': // Pie chart ish
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 12h10" />
          <path d="M12 12V2" />
        </svg>
      );
    case 'count': // 1, 2, 3
      return (
        <svg {...commonProps}>
           <path d="M4 8l2-2v14" /> {/* 1 */}
           <path d="M14 8c0-2 2-2 2-2s2 0 2 2c0 2-4 6-4 6h4" /> {/* 2 */}
        </svg>
      );
    case 'scale': // Balance
      return (
        <svg {...commonProps}>
           <path d="M12 3v17" />
           <path d="M5 13h14" />
           <path d="M5 13l-2 4h4z" />
           <path d="M19 13l-2 4h4z" />
        </svg>
      );
    case 'pencil':
      return (
        <svg {...commonProps}>
          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
        </svg>
      );
     case 'train':
      return (
        <svg {...commonProps}>
          <rect x="4" y="5" width="16" height="12" rx="2" />
          <path d="M8 21h8" />
          <path d="M8 17v4" />
          <path d="M16 17v4" />
          <circle cx="8" cy="14" r="1" />
          <circle cx="16" cy="14" r="1" />
        </svg>
      );
    
    // Default
    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
      );
  }
};

export default Icons;