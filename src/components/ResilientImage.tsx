import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col items-center justify-center bg-[#0A1720] bg-engineering-subgrid p-6 text-center ${className}`}
      >
        <Layers className="mb-3 h-7 w-7 text-[#0FD759]" aria-hidden="true" />
        <span className="font-display text-base font-medium text-[#E8ECEA]">{title}</span>
        <span className="mt-1 font-mono-tech text-xs text-[#858C93]">
          Architectural schematic view
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
