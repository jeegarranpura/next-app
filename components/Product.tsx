import React, { useState, useEffect } from "react";
import { Product as ProductType } from "@/types/producst";
import Image from "next/image";
import { motion } from "framer-motion";

const Product = ({ product }: { product: ProductType }) => {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const handleNextImage = () => {
    setCurrentImageIndex(currentImageIndex + 1);
    if (currentImageIndex + 1 > product.images.length - 1) {
      setCurrentImageIndex(0);
      setSelectedImage(product.images[0]);
    } else {
      setSelectedImage(product.images[currentImageIndex + 1]);
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };
  const handlePreviousImage = () => {
    setCurrentImageIndex(currentImageIndex - 1);
    if (currentImageIndex - 1 < 0) {
      setCurrentImageIndex(product.images.length - 1);
    } else {
      setSelectedImage(product.images[currentImageIndex - 1]);
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  useEffect(() => {
    const autoRotate = setInterval(() => {
      handleNextImage();
    }, 2000);
    return () => clearInterval(autoRotate);
  }, [currentImageIndex]);

  return (
    <div
      className=" relative card rounded-2xl flex flex-col w-full h-full shadow-[0_0_10px_0_rgba(0,0,0,0.1)] shadow-black/20 transition-all duration-300
        bg-white"
    >
      <div className="relative flex justify-center items-center hover:cursor-pointer bg-surface-muted">
        {/* {product.images.length > 1 && (
          <>
            <span
              className="flex absolute top-[50%] right-0 translate-y-[-50%] bg-white rounded-full p-2 z-10"
              onClick={handleNextImage}
            >
              <span className="material-symbols-outlined filled-icon text-text-muted">
                arrow_forward
              </span>
            </span>

            <span
              className="flex absolute top-[50%] left-0 translate-y-[-50%] bg-white rounded-full p-2 z-10"
              onClick={handlePreviousImage}
            >
              <span className="material-symbols-outlined filled-icon text-text-muted">
                arrow_back
              </span>
            </span>
          </>
        )} */}

        <div className="flex gap-2 absolute bottom-2 left-[50%] translate-x-[-50%]">
          {product.images?.length > 1 &&
            product.images?.map((items) => (
              <span
                className={`dot-indicator  text-text-muted text-sm content-center rounded-full p-1 bg-brand-hover transition-all duration-1000 ease-in-out ${selectedImage === items ? "w-[20px]" : "w-0"}`}
                key={items}
              ></span>
            ))}
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.5, ease: "easeInOut", delay: 0.2 }}
        >
          <Image
            src={selectedImage}
            alt={product.title}
            className="object-cover hover:scale-105 transition-all duration-300 bg-red cursor-pointer transition-transform duration-300 ease-in-out"
            width={320}
            height={340}
          />
        </motion.div>
      </div>
      <div className="flex flex-col gap-4 justify-between h-full p-2">
        {/* title and rating and category */}
        <div className="flex flex-col items-start">
          {/* title and rating */}
          <div className="flex gap-2 justify-between items-start w-full">
            <span className="text-xl font-bold text-text-muted  cursor-pointer transition-all duration-300">
              {product.title}
            </span>
            <span className="flex items-end justify-end gap-1">
              <span className="material-symbols-outlined filled-icon text-text-muted">
                star
              </span>
              <span className="text-md text-text-muted">
                {Math.round(product.rating * 10) / 10}
              </span>
              <span className="text-sm text-text-muted">
                ({product.reviews.length})
              </span>
            </span>
          </div>
          {/* category */}
          <span className="text-sm text-text-muted">{product.category}</span>
        </div>
        {/* pricing and button */}
        <div className="flex justify-between items-center">
          <span className="text-lg hover:cursor-pointer hover:scale-105 transition-all duration-300">
            $ {product.price.toFixed(2)}
            <span className="text-sm text-text-muted pl-2">
              {product.discountPercentage.toFixed(2)}% off
            </span>
          </span>
          <button className="text-md hover:cursor-pointer hover:scale-105 transition-all duration-300 bg-brand text-white p-2 rounded-lg">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
