"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const VIDEO_EXT = /\.(mp4|webm|ogg)(\?|$)/i;

function isVideo(src: string): boolean {
  return VIDEO_EXT.test(src);
}

export interface OptimizedMediaProps {
  src: string;
  alt: string;
  /** Only for images; use e.g. "16 / 9" or "3 / 4" */
  aspectRatio?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  /** Fired when the underlying <img> finishes loading (only for images). */
  onLoadingComplete?: (img: HTMLImageElement) => void;
  /** Fired when the underlying <img> errors (only for images). */
  onError?: (err: unknown) => void;
  /** For video: poster image URL to show before play */
  poster?: string;
  /** For video: play silently on a loop, like a GIF, unless the visitor prefers reduced motion */
  loop?: boolean;
  /** Extra class for the wrapper */
  className?: string;
  /** Border radius - applied as style */
  radius?: string;
  /** Enlarge on click (for video we don't implement; for image wrap in a modal if needed) */
  enlarge?: boolean;
  style?: React.CSSProperties;
}

export function OptimizedMedia({
  src,
  alt,
  aspectRatio = "16 / 9",
  priority = false,
  sizes = "(max-width: 960px) 100vw, 960px",
  quality = 75,
  onLoadingComplete,
  onError,
  poster,
  loop = false,
  className,
  radius = "var(--radius-m, 8px)",
  style,
}: OptimizedMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!loop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Browsers may refuse to autoplay; the controls still work.
    videoRef.current?.play().catch(() => {});
  }, [loop]);

  if (isVideo(src)) {
    return (
      <div
        className={className}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio,
          borderRadius: radius,
          overflow: "hidden",
          ...style,
        }}
      >
        <video
          ref={videoRef}
          loop={loop}
          muted={loop}
          src={src}
          poster={poster}
          preload={poster ? "none" : "metadata"}
          controls
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          aria-label={alt}
        />
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio,
        borderRadius: radius,
        overflow: "hidden",
        ...style,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        loading={priority ? "eager" : "lazy"}
        onLoadingComplete={onLoadingComplete}
        onError={onError}
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}

/** For use in MDX or when you only need an image (no video). */
export function OptimizedImage(
  props: Omit<OptimizedMediaProps, "aspectRatio"> & { aspectRatio?: string }
) {
  return <OptimizedMedia {...props} />;
}
