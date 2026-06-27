export const BRAND_NAME = "PAW & COUTURE";

export const NAV_LINKS = [
  { label: "Dogs", href: "/products?category=dogs" },
  { label: "Cats", href: "/products?category=cats" },
  { label: "Birds", href: "/products?category=birds" },
  { label: "Small Pets", href: "/products?category=small-pets" },
  { label: "Pharmacy", href: "/products?category=pharmacy" },
] as const;

export const MOBILE_NAV_ITEMS = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Shop", href: "/products", icon: "explore" },
  { label: "Saved", href: "/profile", icon: "favorite" },
  { label: "Profile", href: "/profile", icon: "person" },
] as const;

export const FOOTER_COLLECTIONS = [
  "Canine Couture",
  "Feline Fine",
  "Artisan Beds",
  "Heritage Leathers",
];

export const FOOTER_BRAND = [
  "Our Heritage",
  "Sustainability",
  "Careers",
  "Press Room",
];

export const FOOTER_SUPPORT = [
  "Pet Care Resources",
  "Veterinary Advice",
  "Shipping & Returns",
];
