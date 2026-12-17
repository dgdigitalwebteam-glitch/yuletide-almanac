import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  eager?: boolean;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  eager = false,
  caption,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div className={`relative overflow-hidden bg-[#F2ECE1] border border-[#E5DDD0] rounded-md ${aspectClass}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F2ECE1] via-[#FAF7F2] to-[#EBE3D5] text-[#143D2B]">
            <Sparkles className="w-6 h-6 text-[#9A7B3E] mb-2" aria-hidden="true" />
            <span className="font-serif text-sm text-[#1C1917] max-w-xs">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="text-xs font-serif italic text-[#57534E] mt-2 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
