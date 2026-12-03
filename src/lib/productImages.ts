import type { Product, ProductImage } from '@/types/database';

type ProductImageWithOrder = ProductImage & { sort_order?: number | null };

function cleanUrl(url?: string | null): string | null {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function hasImageUrl(image?: ProductImage | null): boolean {
  if (!image) return false;
  return Boolean(
    cleanUrl(image.cutout_url) ||
      cleanUrl(image.studio_url) ||
      cleanUrl(image.thumb_url)
  );
}

export function sortProductImages(images: ProductImage[]): ProductImage[] {
  return [...images].sort((a, b) => {
    const aHasUrl = hasImageUrl(a) ? 1 : 0;
    const bHasUrl = hasImageUrl(b) ? 1 : 0;
    if (aHasUrl !== bHasUrl) return bHasUrl - aHasUrl;

    const aReady = a.needs_reshoot ? 0 : 1;
    const bReady = b.needs_reshoot ? 0 : 1;
    if (aReady !== bReady) return bReady - aReady;

    const aPrimary = a.is_primary ? 1 : 0;
    const bPrimary = b.is_primary ? 1 : 0;
    if (aPrimary !== bPrimary) return bPrimary - aPrimary;

    const aOrder = (a as ProductImageWithOrder).sort_order ?? 0;
    const bOrder = (b as ProductImageWithOrder).sort_order ?? 0;
    return aOrder - bOrder;
  });
}

export function getPrimaryProductImage(product?: Product | null): ProductImage | undefined {
  if (!product?.images || product.images.length === 0) return undefined;
  return sortProductImages(product.images)[0];
}

export function hasProductPhoto(product?: Product | null): boolean {
  return hasImageUrl(getPrimaryProductImage(product));
}

export function getImageCandidates(
  image?: ProductImage | null,
  variant: 'studio' | 'cutout' | 'thumb' = 'studio'
): string[] {
  if (!image) return [];
  const raw =
    variant === 'cutout'
      ? [image.cutout_url, image.studio_url, image.thumb_url]
      : variant === 'thumb'
        ? [image.thumb_url, image.studio_url, image.cutout_url]
        : [image.studio_url, image.cutout_url, image.thumb_url];

  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    const url = cleanUrl(item);
    if (url && !seen.has(url)) {
      seen.add(url);
      out.push(url);
    }
  }
  return out;
}
