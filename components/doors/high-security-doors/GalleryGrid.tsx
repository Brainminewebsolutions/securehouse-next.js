"use client";

import { useState } from "react";

export type GalleryItem = {
  href: string;
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
};

const BATCH = 12;

function Item({ item, index }: { item: GalleryItem; index: number }) {
  return (
    <div className="fusion-grid-column fusion-gallery-column fusion-gallery-column-4" style={{ padding: "8px" }}>
      <div className="fusion-gallery-image fusion-gallery-image-liftup">
        <a className="fusion-lightbox" data-rel="iLightbox[gallery_image_1]" href={item.href}>
          <img
            loading="lazy"
            decoding="async"
            className="img-responsive"
            alt={item.alt}
            src={item.src}
            srcSet={item.srcSet}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            width={item.width}
            height={item.height}
            data-index={index}
            // One crop shape for every tile, so the floated grid has no gaps.
            style={{ width: "100%", height: "auto", aspectRatio: "3 / 4", objectFit: "cover" }}
          />
        </a>
      </div>
    </div>
  );
}

// Only the first batch is server rendered. The rest of the photo list is a
// separate chunk fetched the first time "See more" is pressed, which keeps the
// initial HTML small. All photos are also listed in sitemap.xml.
export default function GalleryGrid({ initial, total }: { initial: GalleryItem[]; total: number }) {
  const [items, setItems] = useState(initial);

  async function showMore() {
    const all = (await import("@/lib/high-security-gallery.json")).default as GalleryItem[];
    setItems((current) => all.slice(0, current.length + BATCH));
  }

  return (
    <div className="awb-gallery-wrapper awb-gallery-wrapper-1 button-span-no" style={{ "--more-btn-alignment": "center" } as React.CSSProperties}>
      <div
        className={`fusion-gallery fusion-gallery-container fusion-grid-4 fusion-columns-total-${total} fusion-gallery-layout-grid fusion-gallery-1`}
        style={{ margin: "-8px", "--awb-bordersize": "0px" } as React.CSSProperties}
      >
        {items.map((item, i) => (
          <Item key={item.href} item={item} index={i} />
        ))}
      </div>
      {items.length < total && (
        <div className="awb-gallery-buttons">
          <button
            type="button"
            className="fusion-button button-flat button-default fusion-button-default-size awb-gallery-load-more-btn"
            data-self-managed="true"
            onClick={showMore}
          >
            See more
          </button>
        </div>
      )}
    </div>
  );
}
