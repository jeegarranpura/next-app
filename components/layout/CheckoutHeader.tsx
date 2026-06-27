import Link from "next/link";
import { BRAND_NAME } from "@/constants/navigation";

export default function CheckoutHeader() {
  return (
    <header className="bg-surface shadow-sm sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-margin-desktop py-md max-w-[1440px] mx-auto">
        <Link
          href="/"
          className="text-headline-lg font-display-lg font-bold text-primary"
        >
          {BRAND_NAME}
        </Link>
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-on-surface-variant">
            lock
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
            Secure Checkout
          </span>
        </div>
      </div>
    </header>
  );
}
