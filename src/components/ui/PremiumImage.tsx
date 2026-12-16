import manifest from '@/lib/image-manifest.json';

interface ImageEntry {
  width: number;
  height: number;
  widths: number[];
}

const IMAGES = manifest as Record<string, ImageEntry>;

interface Props {
  /** Original raster path, e.g. /images/kerala_hero_bg.png */
  src: string;
  alt: string;
  sizes?: string;
  /** Above-the-fold / LCP image: eager + high fetch priority */
  priority?: boolean;
  /** Object-cover inside a positioned parent (same contract as next/image fill) */
  fill?: boolean;
  className?: string;
}

// Renders the pre-generated AVIF / WebP variants (see scripts/optimize-images.mjs)
// with the original PNG as the fallback, widths come from the manifest so the
// browser picks a real size instead of the framework upscaling a 1024px source.
export default function PremiumImage({
  src,
  alt,
  sizes = '100vw',
  priority = false,
  fill = false,
  className = '',
}: Props) {
  const entry = IMAGES[src];
  const base = src.replace(/\.(png|jpe?g)$/i, '');
  const widths = entry?.widths ?? [];
  const srcSet = (format: 'avif' | 'webp') =>
    widths.map((w) => `${base}-${w}.${format} ${w}w`).join(', ');

  const img = (
    <img
      src={src}
      alt={alt}
      width={entry?.width}
      height={entry?.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={fill ? `absolute inset-0 h-full w-full ${className}` : className}
    />
  );

  if (!widths.length) return img;

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      {img}
    </picture>
  );
}
