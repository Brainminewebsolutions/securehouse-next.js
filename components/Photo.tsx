import images from "@/lib/optimised-images.json";

export type PhotoName = keyof typeof images;

type Variant = { width: number; height: number; avif: string; webp: string; src: string };
type Entry = Variant & { mobile?: Variant };

const MOBILE = "(max-width: 640px)";

/**
 * AVIF/WebP <picture> built from lib/optimised-images.json. `fill` makes it
 * cover a parent that has `position: relative` and `isolation: isolate`, behind
 * that parent's content (replacing a CSS background). `priority` is for the
 * largest first-paint image only. Entries with a `mobile` crop use it on small
 * screens.
 */
export default function Photo({
  name,
  alt,
  sizes = "100vw",
  fill,
  priority,
  position,
  className,
}: {
  name: PhotoName;
  alt: string;
  sizes?: string;
  fill?: boolean;
  priority?: boolean;
  position?: string;
  className?: string;
}) {
  const image: Entry = images[name];
  const small = image.mobile;
  return (
    <picture style={fill ? { position: "absolute", inset: 0, zIndex: -1, overflow: "hidden" } : undefined}>
      {small && <source media={MOBILE} type="image/avif" srcSet={small.avif} sizes="100vw" width={small.width} height={small.height} />}
      {small && <source media={MOBILE} type="image/webp" srcSet={small.webp} sizes="100vw" width={small.width} height={small.height} />}
      <source type="image/avif" srcSet={image.avif} sizes={sizes} />
      <img
        className={className}
        src={image.src}
        srcSet={image.webp}
        sizes={sizes}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        style={fill ? { width: "100%", height: "100%", objectFit: "cover", objectPosition: position } : undefined}
      />
    </picture>
  );
}
