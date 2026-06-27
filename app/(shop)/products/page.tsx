"use client";
import ShopLayout from "@/components/layout/ShopLayout";
import ProductFilterSidebar from "@/components/products/ProductFilterSidebar";
import ProductCard from "@/components/products/ProductCard";
import { Product as ProductType } from "@/types/producst";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";


export default function ProductsPage() {
  const products = useSelector((state: RootState) => state.product.products);
  console.log('Products Slices',products);
  return (
    <ShopLayout headerVariant="fixed" activeNav="cats">
      <main className="pt-32 pb-xl px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto min-h-screen">
        <div className="mb-xl text-center md:text-left">
          <h1 className="font-display-lg text-display-lg text-primary mb-sm">
            Curated Pet Heritage
          </h1>
          <p className="text-on-surface-variant max-w-2xl">
            Discover a legacy of care and craft. Each item in our collection is
            handpicked to reflect ancestral warmth and modern sophistication for
            your cherished companions.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-gutter">
          <ProductFilterSidebar />
          <div className="flex-1">
            <div className="flex justify-between items-center mb-md">
              <p className="text-label-sm text-on-surface-variant">
                Showing {products.length} of {products.length} items
              </p>
              <div className="flex items-center gap-sm">
                <span className="text-label-sm text-on-surface-variant">
                  Sort by:
                </span>
                <select className="bg-transparent border-none focus:ring-0 text-label-sm font-bold text-primary cursor-pointer outline-none">
                  <option>Curated Choice</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Heritage</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
              {products.map((product: ProductType) => (
                <ProductCard key={product.id} product={product}/>
              ))}
            </div>
          </div>
        </div>
      </main>
    </ShopLayout>
  );
}
