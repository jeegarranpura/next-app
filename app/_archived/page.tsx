// Archived — unlinked from routing. Original home page preserved for reference.
"use client";
import { useGetProductsQuery } from "@/queries/authApis";
import { Product as ProductType } from "@/types/producst";
import Image from "next/image";

import Product from "@/components/Product";

export default function Home() {
  const { data, isLoading, error } = useGetProductsQuery(undefined);
  console.log(data?.products);
  console.log(isLoading);
  console.log(error);
  return (
    <>
      <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans p-4">
        <span className="text-2xl font-bold">Posts</span>
      </div>
      <div className="flex gap-4 p-4">
        <div className="w-[40rem] h-full overflow-y-none sticky top-0 sidebar p-4 rounded-2xl shadow-[0_0_10px_0_rgba(0,0,0,0.1)] shadow-black/20">
          <div className="flex flex-col gap-2 mb-4">Sidebar</div>
        </div>
        <div className="grid xl:grid-cols-3 sm:grid-cols-1 md:grid-cols-2 gap-3 w-full bg-white shadow-[0_0_10px_0_rgba(0,0,0,0.1)] shadow-black/20 p-4 rounded-2xl">
          {isLoading && (
            <div className="col-span-2 lg:col-span-5 text-center">
              Loading...
            </div>
          )}
          {data?.products?.map((items: ProductType) => {
            return <Product key={items.id} product={items} />;
          })}
        </div>
      </div>
    </>
  );
}
