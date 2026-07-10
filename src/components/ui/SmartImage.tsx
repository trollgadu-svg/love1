'use client';

import Image from 'next/image';

type ImageVariant = 'hero' | 'card' | 'featured' | 'gallery' | 'thumbnail';

interface SmartImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  aspectRatio?: string;
  variant?: ImageVariant;
  referrerPolicy?: string;
}

const CLOUDINARY_HOST = 'res.cloudinary.com';

const VARIANT_CONFIG: Record<ImageVariant, { widths: number[]; quality: number }> = {
  hero:      { widths: [1280, 1600, 1920], quality: 70 },
  card:      { widths: [480, 768, 960],     quality: 70 },
  featured:  { widths: [640, 960, 1200],    quality: 70 },
  gallery:   { widths: [960, 1280, 1600],   quality: 70 },
  thumbnail: { widths: [320, 480, 640],     quality: 70 },
};

// ─── Cloudinary helpers ───────────────────────────────────────────────

function isCloudinaryUrl(src: string): boolean {
  return (
    typeof src === 'string' &&
    src.includes(CLOUDINARY_HOST) &&
    src.includes('/upload/')
  );
}

function hasCloudinaryTransformations(src: string): boolean {
  if (!isCloudinaryUrl(src)) return false;
  const match = src.match(/\/upload\/([^/]+)\//);
  if (!match) return false;
  return !match[1].startsWith('v');
}

function transformCloudinaryUrl(src: string, params: string): string {
  if (!isCloudinaryUrl(src)) return src;
  if (hasCloudinaryTransformations(src)) return src;

  const uploadIndex = src.indexOf('/upload/');
  if (uploadIndex === -1) return src;

  const insertAt = uploadIndex + '/upload/'.length;
  return src.slice(0, insertAt) + params + '/' + src.slice(insertAt);
}

function generateSrcSet(src: string, widths: number[]): string {
  if (!isCloudinaryUrl(src)) return '';
  return widths
    .map((w) => {
      const url = transformCloudinaryUrl(src, `f_auto,q_auto,c_limit,w_${w}`);
      return `${url} ${w}w`;
    })
    .join(', ');
}

// ─── Component ────────────────────────────────────────────────────────

export function SmartImage({
  src,
  alt,
  width,
  height,
  fill,
  className = '',
  priority = false,
  sizes,
  aspectRatio,
  variant = 'card',
  referrerPolicy,
}: SmartImageProps) {
  const config = VARIANT_CONFIG[variant];

  // ── HERO / PRIORITY: use next/image (skip for Cloudinary URLs, or when no dimensions) ──
  if (priority && !isCloudinaryUrl(src) && (fill || (width && height))) {
    const heroWidths = VARIANT_CONFIG.hero.widths;
    const heroSrc = transformCloudinaryUrl(src, `f_auto,q_auto,c_limit,w_${heroWidths[heroWidths.length - 1]}`);

    if (fill) {
      return (
        <Image
          src={heroSrc}
          alt={alt}
          fill
          className={className}
          priority
          fetchPriority="high"
          sizes={sizes || "100vw"}
          quality={config.quality}
          referrerPolicy={referrerPolicy as any}
        />
      );
    }

    return (
      <Image
        src={heroSrc}
        alt={alt}
        width={width}
        height={height}
        className={className}
        priority
        fetchPriority="high"
        sizes={sizes || "100vw"}
        quality={config.quality}
        referrerPolicy={referrerPolicy as any}
      />
    );
  }

  // ── DECORATIVE / LAZY: native <img> with srcSet ──
  const widths =
    variant === "hero"
      ? VARIANT_CONFIG.hero.widths
      : config.widths;
  const srcSet = generateSrcSet(src, widths);
  const defaultWidth = widths[widths.length - 1];
  const defaultSrc = transformCloudinaryUrl(src, `f_auto,q_auto,c_limit,w_${defaultWidth}`);

  return (
    <img
      src={defaultSrc}
      alt={alt}
      srcSet={srcSet || undefined}
      sizes={
        sizes ??
        (variant === "hero"
          ? "100vw"
          : "(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw")
      }
      width={width || undefined}
      height={height || undefined}
      loading={variant === "hero" ? "eager" : "lazy"}
      fetchPriority={variant === "hero" ? "high" : "auto"}
      decoding={variant === "hero" ? "sync" : "async"}
      className={className}
      referrerPolicy={referrerPolicy as any}
      style={
        aspectRatio
          ? {
              aspectRatio,
              width: "100%",
              ...(variant !== "hero" && { height: "auto" }),
            }
          : undefined
      }
    />
  );
}