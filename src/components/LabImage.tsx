import { useState } from 'react';

interface LabImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function LabImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'biotech',
  fallbackLabel = 'IMMULAB Blida',
}: LabImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low via-surface-container to-secondary-container text-primary p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-secondary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-title text-body-sm font-semibold text-primary max-w-xs">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
