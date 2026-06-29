'use client';
import ShopLayout from "@/components/layout/ShopLayout";
import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import ProductDetailsTabs from "@/components/products/ProductDetailsTabs";

export default function ProductDetailPage() {
  const selectedProduct = useSelector((state: RootState) => state.product.selectedProduct);
  console.log('Selected Product',selectedProduct);

  return (
    <ShopLayout headerVariant="fixed" activeNav="pharmacy" showMobileNav={false}>
      <main className="pt-32 pb-xl px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto">
        <nav className="flex items-center gap-xs mb-lg overflow-x-auto whitespace-nowrap">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            Shop
          </span>
          <span className="material-symbols-outlined text-[16px] text-outline">
            chevron_right
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {selectedProduct.category}
          </span>
          <span className="material-symbols-outlined text-[16px] text-outline">
            chevron_right
          </span>
          <span className="font-label-sm text-label-sm text-primary font-bold">
            {selectedProduct.title}
          </span>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
          <ProductGallery images={selectedProduct.images} />
          <ProductInfo
            productId={selectedProduct.id}
            name={selectedProduct.title}
            price={selectedProduct.price}
            description={selectedProduct.description}
            rating={selectedProduct.rating}
            reviewCount={Math.round(selectedProduct.rating * 10) / 10}
            inStock={selectedProduct.stock > 0 ? true : false}
            warrantyInformation={selectedProduct.warrantyInformation}
            shippingInformation={selectedProduct.shippingInformation}
            returnPolicy={selectedProduct.returnPolicy}
          />
        </div>
        <ProductDetailsTabs
          reviews={selectedProduct.reviews}
        />
      </main>
    </ShopLayout>
  );
}
