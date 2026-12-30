import { useState } from 'react';
import { Cross } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAF7FC] text-[#078BC5] ${className}`}
        style={style}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#078BC5] shadow-sm">
          <Cross className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="mt-3 px-4 text-center text-sm font-medium text-[#15334A]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
