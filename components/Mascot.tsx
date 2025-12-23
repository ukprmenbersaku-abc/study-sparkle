import React from 'react';

interface MascotProps {
  emotion: 'happy' | 'thinking' | 'celebrate' | 'neutral';
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Mascot: React.FC<MascotProps> = ({ emotion, message, size = 'md' }) => {
  const getEmoji = () => {
    switch (emotion) {
      case 'happy': return '😺';
      case 'thinking': return '😼';
      case 'celebrate': return '😻';
      default: return '🐱';
    }
  };

  const sizeClasses = {
    sm: 'text-4xl',
    md: 'text-6xl',
    lg: 'text-8xl'
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative group">
        <div className={`${sizeClasses[size]} filter drop-shadow-sm transition-transform group-hover:scale-110 duration-300`}>
          {getEmoji()}
        </div>
        {message && (
          <div className="absolute top-0 left-full ml-4 bg-white px-4 py-2 rounded-xl rounded-tl-none shadow-md border border-gray-100 w-48 text-gray-600 text-sm font-bold z-10 animate-fade-in">
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mascot;