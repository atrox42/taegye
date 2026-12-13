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
};

function squareRasterSize(src: string) {
  const path = src.split("?")[0];
  if (path.includes("/products/wall212-") && !path.includes("detail")) {
    return { width: 1024, height: 1024 };
  }
  return { width: 1254, height: 1254 };
}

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
}: ProductPhotoProps) {
  const imgClass = cn(fill ? "product-photo-img" : null, className);
  const size = width && height ? { width, height } : squareRasterSize(src);
  const img = (
    // Native img so <picture> can swap files at max-width: 767px without a CSS filter.
    // eslint-disable-next-line @next/next/no-img-element -- photographic PNG/WebP must stay raster
    <img
      src={src}
      alt={alt}
      className={imgClass}
      width={size.width}
      height={size.height}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );

  if (!mobileSrc || mobileSrc === src) {
    return fill ? <span className="product-photo-fill">{img}</span> : img;
  }

  return (
    <picture className={fill ? "product-photo-fill" : undefined}>
      <source media={PRODUCT_MOBILE_MEDIA} srcSet={mobileSrc} />
      {img}
    </picture>
  );
}
