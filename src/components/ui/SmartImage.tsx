import type { CSSProperties, ImgHTMLAttributes } from "react";

type ImageVariant = "hero" | "card" | "featured" | "gallery" | "thumbnail";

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
  referrerPolicy?: ImgHTMLAttributes<HTMLImageElement>["referrerPolicy"];
  style?: CSSProperties;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
  dataLightboxSrc?: string;
  onError?: ImgHTMLAttributes<HTMLImageElement>["onError"];
}

const CLOUDINARY_HOST = "res.cloudinary.com";

const VARIANT_CONFIG: Record<
  ImageVariant,
  {
    widths: number[];
    quality: number;
  }
> = {
  hero: {
    widths: [1280, 1600, 1920],
    quality: 80,
  },
  featured: {
    widths: [640, 960, 1200],
    quality: 75,
  },
  gallery: {
    widths: [960, 1280, 1600],
    quality: 75,
  },
  card: {
    widths: [480, 768, 960],
    quality: 68,
  },
  thumbnail: {
    widths: [320, 480, 640],
    quality: 60,
  },
};

function isCloudinaryUrl(src: string): boolean {
  return (
    typeof src === "string" &&
    src.includes(CLOUDINARY_HOST) &&
    src.includes("/upload/")
  );
}

function hasCloudinaryTransformations(src: string): boolean {
  if (!isCloudinaryUrl(src)) return false;

  const match = src.match(/\/upload\/([^/]+)\//);

  if (!match) return false;

  return !match[1].startsWith("v");
}

function transformCloudinaryUrl(
  src: string,
  width: number,
  quality: number
): string {
  if (!isCloudinaryUrl(src)) return src;

  if (hasCloudinaryTransformations(src)) return src;

  const uploadIndex = src.indexOf("/upload/");

  if (uploadIndex === -1) return src;

  const params = `f_auto,q_${quality},c_limit,w_${width}`;

  const insertAt = uploadIndex + "/upload/".length;

  return (
    src.slice(0, insertAt) +
    params +
    "/" +
    src.slice(insertAt)
  );
}

function generateSrcSet(
  src: string,
  widths: number[],
  quality: number
): string {
  if (!isCloudinaryUrl(src)) return "";

  return widths
    .map((width) => {
      const url = transformCloudinaryUrl(src, width, quality);
      return `${url} ${width}w`;
    })
    .join(", ");
}

export function SmartImage({
  src,
  alt,
  width,
  height,
  fill,
  className = "",
  priority = false,
  sizes,
  aspectRatio,
  variant = "card",
  referrerPolicy,
  style,
  loading,
  decoding,
  dataLightboxSrc,
  onError,
}: SmartImageProps) {
  const config = VARIANT_CONFIG[variant];

  const srcSet = generateSrcSet(
    src,
    config.widths,
    config.quality
  );

  const defaultWidth =
    config.widths[config.widths.length - 1];

  const defaultSrc = transformCloudinaryUrl(
    src,
    defaultWidth,
    config.quality
  );

  const layoutStyle: CSSProperties | undefined = fill
    ? {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }
    : aspectRatio
      ? {
          aspectRatio,
          width: "100%",
          height: variant === "hero" ? "100%" : "auto",
        }
      : undefined;

  return (
    <img
      src={defaultSrc}
      alt={alt}
      srcSet={srcSet || undefined}
      sizes={
        sizes ??
        (variant === "hero"
          ? "100vw"
          : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw")
      }
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={loading ?? (priority ? "eager" : "lazy")}
      fetchPriority={priority ? "high" : "auto"}
      decoding={decoding ?? "async"}
      draggable={false}
      className={className}
      referrerPolicy={referrerPolicy}
      data-lightbox-src={dataLightboxSrc}
      style={{
        ...layoutStyle,
        ...style,
      }}
      onError={onError}
    />
  );
}