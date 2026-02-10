import React, { useState } from 'react';

interface Props {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: number;
}

export const ProgressiveImage: React.FC<Props> = ({ src, alt, className = '', aspectRatio }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      className={`relative overflow-hidden bg-gray-200 ${className}`}
      style={aspectRatio ? { paddingBottom: `${(1/aspectRatio) * 100}%` } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`
          absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out
          ${isLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'}
        `}
      />
    </div>
  );
};