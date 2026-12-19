import { PRODUCT_MOBILE_MEDIA } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProductPhotoProps = {
  src: string;
  mobileSrc?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
};

function squareRasterSize(src: string) {
  const path = src.split("?")[0];
  if (path.includes("/products/wall212-") && !path.includes("detail")) {
    return { width: 1024, height: 1024 };
  }
  return { width: 1254, height: 1254 };
}

function splitSrc(src: string) {
  const q = src.indexOf("?");
  if (q === -1) return { path: src, query: "" };
  return { path: src.slice(0, q), query: src.slice(q) };
}

/** Catalog/PDP PNGs have matching alpha AVIF/WebP at the original raster size. */
function optimizedSources(src: string) {
  const { path, query } = splitSrc(src);
  if (!path.startsWith("/products/") || !path.endsWith(".png")) return null;
  if (path.includes("detail") || path.includes("guide") || path.includes("grid-")) return null;
  const stem = path.slice(0, -4);
  return {
    avif: `${stem}.avif${query}`,
    webp: `${stem}.webp${query}`,
  };
}

const DEFAULT_FILL_SIZES = "(max-width: 767px) 46vw, 24vw";
const DEFAULT_SIZES = "(max-width: 767px) 92vw, 40vw";

/** Desktop originals via `src`. Brightened rasters only at the mobile breakpoint. */
export function ProductPhoto({
  src,
  mobileSrc,
  alt,
  className,
  fill = false,
  priority = false,
  width,
  height,
  sizes,
}: ProductPhotoProps) {
  const imgClass = cn(fill ? "product-photo-img" : null, className);
  const size = width && height ? { width, height } : squareRasterSize(src);
  const resolvedSizes = sizes ?? (fill ? DEFAULT_FILL_SIZES : DEFAULT_SIZES);
  const desktop = optimizedSources(src);
  const mobile = mobileSrc && mobileSrc !== src ? optimizedSources(mobileSrc) : null;
  const img = (
    // Native img so <picture> can swap files at max-width: 767px without a CSS filter.
    // PNG stays the fallback src so Force Dark and layout checks keep the original raster path.
    // eslint-disable-next-line @next/next/no-img-element -- photographic PNG/WebP must stay raster
    <img
      src={src}
      alt={alt}
      className={imgClass}
      width={size.width}
      height={size.height}
      sizes={resolvedSizes}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "low"}
    />
  );

  const sources = (
    <>
      {mobile && mobileSrc ? (
        <>
          {mobile.avif ? (
            <source media={PRODUCT_MOBILE_MEDIA} type="image/avif" srcSet={mobile.avif} sizes={resolvedSizes} />
          ) : null}
          {mobile.webp ? (
            <source media={PRODUCT_MOBILE_MEDIA} type="image/webp" srcSet={mobile.webp} sizes={resolvedSizes} />
          ) : null}
          <source media={PRODUCT_MOBILE_MEDIA} srcSet={mobileSrc} />
        </>
      ) : null}
      {desktop?.avif ? <source type="image/avif" srcSet={desktop.avif} sizes={resolvedSizes} /> : null}
      {desktop?.webp ? <source type="image/webp" srcSet={desktop.webp} sizes={resolvedSizes} /> : null}
    </>
  );

  if (!desktop && (!mobileSrc || mobileSrc === src)) {
    return fill ? <span className="product-photo-fill">{img}</span> : img;
  }

  return (
    <picture className={fill ? "product-photo-fill" : undefined}>
      {sources}
      {img}
    </picture>
  );
}
