"use client";
import Link from "next/link";
import { Product as ProductType } from "@/types/producst";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setSelectedProduct } from "@/slices/productSlice";

interface ProductCardProps {
  product: ProductType;
  variant?: "carousel" | "grid";
}

export default function ProductCard({
  product,
  variant = "grid"
}: ProductCardProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  if (variant === "carousel") {
    return (
      <div
        onClick={async () => {
          console.log('product selected', product);
          await dispatch(setSelectedProduct(product))
          router.push(`/products/${product.id}`);
        }}
        className="flex-none w-72 md:w-80 group"
      >
        <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-md kindred-shadow-1 bg-white">
          {product?.thumbnail ? (
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500 object-cover"
              style={{ backgroundImage: `url('${product?.thumbnail}')` }}
            />
          ) : (
            <div className="skeleton-image absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" />
          )}
          <button
            type="button"
            className="absolute bottom-md left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md text-primary font-bold px-lg py-sm rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 kindred-shadow-2"
          >
            Add to Cart
          </button>
          {/* {product.badge && (
            <span className="absolute top-md left-md bg-secondary text-white text-[10px] uppercase font-bold tracking-widest px-sm py-1 rounded-full">
              {product.badge}
            </span>
          )} */}
        </div>
        <h4 className="font-body-md text-primary font-bold">{product.title}</h4>
        <p className="text-on-surface-variant text-label-sm mb-xs">
          {product.category?.charAt(0).toUpperCase() +
            product.category?.slice(1)}
        </p>
        <p className="text-primary font-label-sm font-bold">
          ${product.price.toFixed(2)}
        </p>
      </div>
    );
  }

  return (
    <div
    onClick={async () => {
      console.log('product selected', product);
      await dispatch(setSelectedProduct(product))
      router.push(`/products/${product.id}`);
    }}
      className="group bg-surface-container-lowest rounded-lg overflow-hidden kindred-shadow-1 transition-all duration-300 hover:kindred-shadow-2"
    >
      <div className="relative aspect-square overflow-hidden bg-tertiary-fixed">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url('${product.images[0]}')` }}
        />
        {/* {product.badge && (
          <div className="absolute top-md left-md">
            <span className="bg-secondary-container text-on-secondary-container px-md py-xs rounded-full text-label-sm font-bold uppercase tracking-wider">
              {product.badge}
            </span>
          </div>
        )} */}
        <button
          type="button"
          className="absolute top-md right-md w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary transition-colors hover:bg-white"
        >
          <span className="material-symbols-outlined">favorite</span>
        </button>
      </div>
      <div className="p-md space-y-sm">
        <div className="flex justify-between items-start">
          <h3 className="font-headline-lg-mobile text-primary">
            {product.title}
          </h3>
          <span className="font-bold text-primary">${product.price}</span>
        </div>
        {product.rating && (
          <div className="flex items-center gap-xs">
            <div className="flex text-secondary-fixed-dim">
              {Array.from({ length: Math.round(product.rating * 10) / 10 }).map(
                (_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-[18px] filled-icon"
                  >
                    star
                  </span>
                ),
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
