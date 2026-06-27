import Header from "./Header";
import Footer from "./Footer";
import MobileNav from "./MobileNav";

interface ShopLayoutProps {
  children: React.ReactNode;
  headerVariant?: "sticky" | "fixed";
  activeNav?: string;
  showSearch?: boolean;
  showMobileNav?: boolean;
}

export default function ShopLayout({
  children,
  headerVariant = "sticky",
  activeNav,
  showSearch = true,
  showMobileNav = true,
}: ShopLayoutProps) {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      <Header
        variant={headerVariant}
        activeNav={activeNav}
        showSearch={showSearch}
      />
      {children}
      <Footer />
      {showMobileNav && <MobileNav />}
      {showMobileNav && <div className="h-20 md:hidden" />}
    </div>
  );
}
