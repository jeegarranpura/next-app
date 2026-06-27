import Link from "next/link";
import {
  BRAND_NAME,
  FOOTER_BRAND,
  FOOTER_COLLECTIONS,
  FOOTER_SUPPORT,
} from "@/constants/navigation";

interface FooterProps {
  variant?: "full" | "compact";
}

export default function Footer({ variant = "full" }: FooterProps) {
  if (variant === "compact") {
    return (
      <footer className="mt-xl py-lg border-t border-surface-variant">
        <div className="max-w-[1440px] mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-md">
          <p className="font-label-sm text-label-sm text-on-surface-variant">
            © 2024 {BRAND_NAME}. Kindred Heritage.
          </p>
          <div className="flex gap-lg">
            <Link
              href="#"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Contact Care
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-surface-container-low rounded-t-xl overflow-hidden mt-xl">
      <div className="flex flex-col md:flex-row justify-between items-start w-full px-margin-desktop py-xl max-w-[1440px] mx-auto gap-lg">
        <div className="">
          <div className="text-headline-lg font-display-lg text-primary mb-md">
            {BRAND_NAME}
          </div>
          <p className="text-on-surface-variant text-body-md mb-lg">
            A modern legacy of curated pet lifestyle, honoring the deep bond
            between humans and their kindred companions.
          </p>
          <div className="flex gap-md">
            {["public", "camera", "mail"].map((icon) => (
              <Link
                key={icon}
                href="#"
                className="text-on-surface-variant hover:text-secondary transition-opacity opacity-80 hover:opacity-100"
              >
                <span className="material-symbols-outlined">{icon}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-xl">
          <div>
            <h5 className="font-label-sm text-primary uppercase font-bold mb-md">
              Collections
            </h5>
            <ul className="space-y-sm">
              {FOOTER_COLLECTIONS.map((item) => (
                <li key={item}>
                  <Link
                    href="/products"
                    className="text-on-surface-variant hover:text-secondary transition-colors text-body-md"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-label-sm text-primary uppercase font-bold mb-md">
              The Brand
            </h5>
            <ul className="space-y-sm">
              {FOOTER_BRAND.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-on-surface-variant hover:text-secondary transition-colors text-body-md"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h5 className="font-label-sm text-primary uppercase font-bold mb-md">
              Support
            </h5>
            <ul className="space-y-sm">
              {FOOTER_SUPPORT.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-on-surface-variant hover:text-secondary transition-colors text-body-md"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="w-full px-margin-desktop py-lg border-t border-outline-variant/10 max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-md">
        <p className="text-label-sm text-on-surface-variant">
          © 2024 {BRAND_NAME}. Kindred Heritage.
        </p>
        <div className="flex flex-wrap justify-center gap-md">
          <Link
            href="#"
            className="text-label-sm text-on-surface-variant hover:text-primary"
          >
            Privacy Policy
          </Link>
          <Link
            href="#"
            className="text-label-sm text-on-surface-variant hover:text-primary"
          >
            Terms of Service
          </Link>
          <Link
            href="#"
            className="text-label-sm text-on-surface-variant hover:text-primary"
          >
            Cookie Settings
          </Link>
        </div>
      </div>
    </footer>
  );
}
