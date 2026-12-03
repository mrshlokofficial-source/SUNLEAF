import { useEffect, useMemo, useState } from 'react';
import { Camera } from 'lucide-react';
import type { ProductImage as ProductImageType } from '@/types/database';
import { getImageCandidates } from '@/lib/productImages';

interface ProductImageProps {
  image?: ProductImageType;
  productName: string;
  variant?: 'studio' | 'cutout' | 'thumb';
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function ProductImage({
  image,
  productName,
  variant = 'studio',
  className = '',
  width = 480,
  height = 560,
  priority = false,
}: ProductImageProps) {
  const candidates = useMemo(
    () => getImageCandidates(image, variant),
    [image, variant]
  );
  const candidatesKey = candidates.join('|');
  const [attemptIdx, setAttemptIdx] = useState(0);

  useEffect(() => {
    setAttemptIdx(0);
  }, [candidatesKey]);

  const src = candidates[attemptIdx];
  const showPlaceholder = !src;

  if (showPlaceholder) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-card-sm bg-gradient-to-br from-[#F7F0DC] to-[#EFE5CA] border border-ink/10 p-6 text-center ${className}`}
        style={{ aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label={image?.alt_text || `${productName} — Photo coming soon`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-leaf shadow-sm">
          <Camera className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-serif text-base font-semibold text-deep leading-snug line-clamp-2">
          {productName}
        </span>
        <span className="mt-1.5 inline-flex items-center rounded-full bg-cream px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-ink/70">
          Photo coming soon
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={image?.alt_text || productName}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setAttemptIdx((prev) => prev + 1)}
      className={className}
    />
  );
}
