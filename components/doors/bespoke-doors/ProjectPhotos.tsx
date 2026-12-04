import photos from "@/lib/high-security-gallery.json";
import styles from "@/components/seo-content/SeoBlocks.module.css";

// Photos from the site's door gallery that show a made-to-measure feature:
// arched heads, wide pairs, side lights, glazing, unusual sizes and finishes.
const FILES = [
  "Arched-white-door",
  "Oversized-black-door-arch-lion-knocker",
  "Double-door-lira-triangle-glass-panel",
  "double-batman-door-with-top-windows",
  "timber_door",
  "narrow-black-security-doors",
  "narrow-green-high-security-doors",
  "narrow-white-high-security-doors-with-glasses",
  "orange_door_.",
  "security-doors-for-horses",
  "stained_glass_doors",
  "structural_glazing_modern_door_triangle",
  "creative-high-security-doors",
  "burgundy-high-security-doors",
  "white-and-black-security-doors",
  "double-door-grey-bespoke-handles",
];

const selected = FILES.map((file) => {
  const photo = photos.find((p) => p.href.split("/").pop()!.startsWith(file));
  if (!photo) throw new Error(`Bespoke gallery: no photo named ${file}`);
  return photo;
});

export default function ProjectPhotos() {
  return (
    <ul className={styles.photoGrid}>
      {selected.map((photo) => (
        <li key={photo.href}>
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes="(max-width: 640px) 50vw, 285px"
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}
