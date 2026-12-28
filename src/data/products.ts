export type Category = "headphones" | "earbuds";

export interface Product {
  id: number;
  title: string;
  category: Category;
  type: string;
  price: number;
  img: string;
  specs: {
    battery: string;
    noiseCancelling: string;
    weight: string;
    waterRating?: string;
  };
}

// Invented specs: Sonora is a demo store
export const products: Product[] = [
  {
    id: 1,
    title: "Halo",
    category: "headphones",
    type: "Over-ear headphones",
    price: 299,
    img: "/assets/products/halo.webp",
    specs: {
      battery: "40 h",
      noiseCancelling: "Active",
      weight: "265 g",
    },
  },
  {
    id: 2,
    title: "Halo Forest",
    category: "headphones",
    type: "Over-ear headphones",
    price: 299,
    img: "/assets/products/halo-forest.webp",
    specs: {
      battery: "40 h",
      noiseCancelling: "Active",
      weight: "265 g",
    },
  },
  {
    id: 3,
    title: "Drift",
    category: "headphones",
    type: "On-ear headphones",
    price: 179,
    img: "/assets/products/drift.webp",
    specs: {
      battery: "30 h",
      noiseCancelling: "No",
      weight: "180 g",
    },
  },
  {
    id: 4,
    title: "Pebble",
    category: "earbuds",
    type: "Wireless earbuds",
    price: 129,
    img: "/assets/products/pebble.webp",
    specs: {
      battery: "6 h + 24 h case",
      noiseCancelling: "No",
      weight: "4.8 g per bud",
      waterRating: "IPX4",
    },
  },
  {
    id: 5,
    title: "Pebble Pro",
    category: "earbuds",
    type: "Stem earbuds",
    price: 179,
    img: "/assets/products/pebble-pro.webp",
    specs: {
      battery: "7 h + 28 h case",
      noiseCancelling: "Active",
      weight: "5.2 g per bud",
      waterRating: "IPX4",
    },
  },
  {
    id: 6,
    title: "Stride",
    category: "earbuds",
    type: "Sport earbuds",
    price: 149,
    img: "/assets/products/stride.webp",
    specs: {
      battery: "8 h + 32 h case",
      noiseCancelling: "No",
      weight: "7.5 g per bud",
      waterRating: "IPX5",
    },
  },
];

export const sharedSpecs = { charging: "USB-C", bluetooth: "5.3" };
