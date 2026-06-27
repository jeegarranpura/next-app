"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_NAME, NAV_LINKS } from "@/constants/navigation";

interface HeaderProps {
  variant?: "sticky" | "fixed";
  activeNav?: string;
  showSearch?: boolean;
}

export default function Header({
  variant = "sticky",
  activeNav,
  showSearch = true,
}: HeaderProps) {
  const pathname = usePathname();
  const positionClass =
    variant === "fixed"
      ? "fixed top-0 left-0 right-0"
      : "sticky top-0";

  return (
    <header
      className={`${positionClass} z-50 bg-surface shadow-[0px_4px_20px_rgba(44,62,80,0.04)]`}
    >
      <nav className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-md max-w-[1440px] mx-auto">
        <Link
          href="/"
          className="text-headline-lg font-display-lg font-bold text-primary tracking-tight"
        >
          {BRAND_NAME}
        </Link>

        <div className="hidden md:flex items-center gap-lg">
          {NAV_LINKS.map((link) => {
            const isActive =
              activeNav === link.label.toLowerCase() ||
              pathname.startsWith(link.href.split("?")[0]);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`font-body-md text-body-md transition-colors duration-200 ${
                  isActive
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-md">
          {showSearch && (
            <div className="hidden lg:flex items-center bg-surface-container rounded-full px-sm py-xs border border-outline-variant/30">
              <span className="material-symbols-outlined text-on-surface-variant mr-xs">
                search
              </span>
              <input
                className="bg-transparent border-none focus:ring-0 text-label-sm w-48 outline-none"
                placeholder="Search curated collections..."
                type="text"
              />
            </div>
          )}
          <Link
            href="/login"
            className="text-on-surface-variant hover:text-primary transition-transform active:scale-95 duration-200"
          >
            <span className="material-symbols-outlined">person</span>
          </Link>
          <Link
            href="/checkout"
            className="text-on-surface-variant hover:text-primary transition-transform active:scale-95 duration-200 relative"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="absolute -top-1 -right-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              2
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
