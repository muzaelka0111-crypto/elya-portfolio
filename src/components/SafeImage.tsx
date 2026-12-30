import {useState} from 'react';
import {LayoutTemplate} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackTone?: 'lavender' | 'blush' | 'cream';
}

const TONE_CLASSES: Record<NonNullable<SafeImageProps['fallbackTone']>, string> = {
  lavender: 'bg-[#ECE8EF]',
  blush: 'bg-[#E9E0D5]',
  cream: 'bg-[#EDE5DA]',
};

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackTone = 'cream',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center ${TONE_CLASSES[fallbackTone]} text-[#655A68] p-6 text-center ${className}`}
      >
        <LayoutTemplate className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.5} />
        <span className="text-sm font-medium tracking-tight text-[#29212D]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
