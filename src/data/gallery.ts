export const PRODUCT_GALLERY = [
  {
    src: "/pegasus-main.jpg",
    alt: "Nike Pegasus 43 — product shot",
  },
  {
    src: "/pegasus-side-sq.jpg",
    alt: "Nike Pegasus 43 — side profile",
  },
  {
    src: "/pegasus-02-sq.jpg",
    alt: "Nike Pegasus 43 — three-quarter view",
  },
  {
    src: "/pegasus-03-sq.jpg",
    alt: "Nike Pegasus 43 — heel and midsole",
  },
] as const;

export type GalleryImage = (typeof PRODUCT_GALLERY)[number];
