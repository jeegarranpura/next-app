"use client";
import ShopLayout from "@/components/layout/ShopLayout";
import HeroSection from "@/components/home/HeroSection";
import CategoryBento from "@/components/home/CategoryBento";
import BestSellers from "@/components/home/BestSellers";
import NewsletterSection from "@/components/home/NewsletterSection";
import ValuesSection from "@/components/home/ValuesSection";
import { useGetProductsQuery } from "@/queries/productApis";

export default function HomePage() {
  const { data, isLoading, error } = useGetProductsQuery(undefined);
  return (
    <ShopLayout>
      <main>
        <HeroSection />
        <CategoryBento />
        {isLoading && (
          <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
          </div>
        )}
        {error && (
          <div className="flex justify-center items-center h-screen">
            <div className="text-red-500">Error: {error as string}</div>
          </div>
        )}
        {data && (
          <BestSellers products={data?.products} />
        )}
        <NewsletterSection />
        <ValuesSection />
      </main>
    </ShopLayout>
  );
}
