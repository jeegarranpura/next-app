"use client";

import { useState } from "react";
import { useCreateOrderMutation, useVerifyOrderMutation } from "@/queries/orderApis";

interface ProductInfoProps {
  productId: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
}

export default function ProductInfo({
  productId,
  name,
  price,
  description,
  rating,
  reviewCount,
  inStock,
  warrantyInformation,
  shippingInformation,
  returnPolicy,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);

  const [createOrder, { data, isLoading, error, isSuccess }] =
    useCreateOrderMutation();
    const [verifyOrder, { data: verifyData, isLoading: verifyLoading, error: verifyError, isSuccess: verifySuccess }] = useVerifyOrderMutation()
  const handleCreateOrder = async () => {
    try {
      console.log('quantity', quantity);
      console.log('productId', productId);
      console.log('price', price);
      const response = await createOrder({
        productId: productId,
        amount: Number((quantity * price).toFixed(0)),
      });

      if (response.data) {
        console.log("response", response.data);
        console.log('process.env.RAZORPAY_TEST_KEY', process.env.NEXT_PUBLIC_RAZORPAY_TEST_KEY)
        const orderId = response.data.order.id;
        const amount = Number(response.data.order.amount);
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_TEST_KEY, // Enter the Key ID generated from the Dashboard
          amount: amount, // Amount is in currency subunits.
          currency: "INR",
          name: "Acme Corp",
          description: "Test Transaction",
          image: "https://example.com/your_logo",
          order_id: orderId, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          handler: async function (response: any) {
            const verifyOrderRes = await verifyOrder({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
            });
            if (verifyOrderRes.data) {
              console.log("verifyOrder success", verifyOrderRes.data);
            } else {
              console.log("verifyOrder error", verifyOrderRes.error);
              alert(verifyOrderRes.error);
            }
          },
          prefill: {
            name: "Gaurav Kumar",
            email: "gaurav.kumar@example.com",
            contact: "+919876543210",
          },
          notes: {
            address: "Razorpay Corporate Office",
          },
          theme: {
            color: "#3399cc",
          },
        };
        const rzp1 = new window.Razorpay(options);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        rzp1.on("payment.failed", function (response: any) {
          alert(response.error.code);
          alert(response.error.description);
          alert(response.error.source);
          alert(response.error.step);
          alert(response.error.reason);
          alert(response.error.metadata.order_id);
          alert(response.error.metadata.payment_id);
        });
        rzp1.open();
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <div className="lg:col-span-5 flex flex-col gap-lg">
      <div className="space-y-sm">
        <div className="flex items-center gap-sm">
          {inStock && (
            <span className="flex items-center gap-xs px-sm py-xs bg-surface-container-low rounded-full text-on-surface-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px] text-secondary">
                verified
              </span>
              In Stock
            </span>
          )}
          <div className="flex gap-xs items-center">
            {Array.from({ length: rating }).map((_, i) => (
              <span
                key={i}
                className="material-symbols-outlined text-secondary-fixed-dim filled-icon text-[18px]"
              >
                star
              </span>
            ))}
            <span className="font-label-sm text-label-sm text-on-surface-variant ml-xs">
              ({reviewCount} Reviews)
            </span>
          </div>
        </div>
        <h1 className="font-display-lg text-display-lg text-primary">{name}</h1>
        <p className="text-headline-lg font-headline-lg text-primary-container">
          ${price.toFixed(2)}
        </p>
      </div>

      <div className="space-y-md">
        <p className="text-on-surface-variant font-body-md text-body-md leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-md py-md border-y border-outline-variant">
        {[
          { icon: "license", label: warrantyInformation },
          { icon: "local_shipping", label: shippingInformation },
          { icon: "hand_package", label: returnPolicy },
        ].map((marker) => (
          <div key={marker.label} className="flex items-center gap-sm">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">
                {marker.icon}
              </span>
            </div>
            <span className="font-label-sm text-label-sm font-bold">
              {marker.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-md">
        <div className="flex items-center gap-md">
          <div className="flex items-center border border-outline rounded-full px-md py-sm">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-xs hover:text-secondary"
            >
              <span className="material-symbols-outlined text-[20px]">
                remove
              </span>
            </button>
            <span className="px-md font-body-md">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="p-xs hover:text-secondary"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
            </button>
          </div>
          <button
            type="button"
            className="flex-1 bg-primary text-on-primary py-md px-lg rounded-full font-bold hover:bg-primary-container transition-all duration-300 transform active:scale-95 shadow-md flex items-center justify-center gap-sm"
          >
            <span
              className="material-symbols-outlined"
              onClick={handleCreateOrder}
            >
              shopping_bag
            </span>
            Add to Carts
          </button>
        </div>
        <button
          type="button"
          className="w-full border border-primary text-primary py-md px-lg rounded-full font-bold hover:bg-surface-container-low transition-all duration-300 flex items-center justify-center gap-sm"
        >
          <span className="material-symbols-outlined">favorite</span>
          Add to Wishlist
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        <div className="flex items-start gap-sm">
          <span className="material-symbols-outlined text-on-surface-variant">
            local_shipping
          </span>
          <div>
            <p className="font-bold text-body-md">Complimentary Shipping</p>
            <p className="text-label-sm text-on-surface-variant">
              On orders over $150
            </p>
          </div>
        </div>
        <div className="flex items-start gap-sm">
          <span className="material-symbols-outlined text-on-surface-variant">
            lock
          </span>
          <div>
            <p className="font-bold text-body-md">Secure Transaction</p>
            <p className="text-label-sm text-on-surface-variant">
              256-bit SSL Encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
