import Image from "next/image";
import { CHECKOUT_ITEMS } from "@/constants/mockData";

export default function CheckoutForm() {
  const subtotal = CHECKOUT_ITEMS.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="max-w-[1440px] mx-auto px-margin-desktop py-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
        <div className="lg:col-span-8 space-y-lg">
          <div className="flex items-center gap-md mb-lg">
            {["Shipping", "Payment", "Review"].map((step, index) => (
              <div key={step} className="contents">
                <div className="flex items-center gap-xs">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      index === 0
                        ? "bg-primary text-on-primary"
                        : "bg-surface-variant text-on-surface-variant"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={
                      index === 0
                        ? "font-bold text-primary"
                        : "text-on-surface-variant"
                    }
                  >
                    {step}
                  </span>
                </div>
                {index < 2 && (
                  <div className="h-px bg-surface-variant flex-1" />
                )}
              </div>
            ))}
          </div>

          <section className="bg-surface-container-lowest rounded-lg p-lg kindred-shadow-1">
            <div className="flex justify-between items-center mb-md">
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Shipping Details
              </h2>
              <span className="material-symbols-outlined text-primary">
                local_shipping
              </span>
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {[
                { label: "First Name", placeholder: "Kindred" },
                { label: "Last Name", placeholder: "Heritage" },
              ].map((field) => (
                <div key={field.label} className="space-y-xs">
                  <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                    {field.label}
                  </label>
                  <input
                    className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all outline-none"
                    placeholder={field.placeholder}
                    type="text"
                  />
                </div>
              ))}
              <div className="md:col-span-2 space-y-xs">
                <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                  Address
                </label>
                <input
                  className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all outline-none"
                  placeholder="123 Serenity Lane"
                  type="text"
                />
              </div>
              <div className="space-y-xs">
                <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                  City
                </label>
                <input
                  className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all outline-none"
                  placeholder="London"
                  type="text"
                />
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div className="space-y-xs">
                  <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                    Postal Code
                  </label>
                  <input
                    className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all outline-none"
                    placeholder="W1A 1AA"
                    type="text"
                  />
                </div>
                <div className="space-y-xs">
                  <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                    Country
                  </label>
                  <select className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all appearance-none outline-none">
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>France</option>
                  </select>
                </div>
              </div>
            </form>
          </section>

          <section className="bg-surface-container-lowest rounded-lg p-lg kindred-shadow-1">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-md">
              Delivery Method
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="relative flex items-center p-md rounded-lg border-2 border-primary bg-surface-container-low cursor-pointer">
                <input
                  defaultChecked
                  className="hidden"
                  name="delivery"
                  type="radio"
                />
                <div className="flex-1">
                  <p className="font-bold text-primary">Standard Shipping</p>
                  <p className="text-sm text-on-surface-variant">
                    3-5 business days
                  </p>
                </div>
                <span className="font-bold text-primary">FREE</span>
              </label>
              <label className="flex items-center p-md rounded-lg border-2 border-surface-variant hover:border-on-primary-container cursor-pointer transition-all">
                <input className="hidden" name="delivery" type="radio" />
                <div className="flex-1">
                  <p className="font-bold text-on-surface">Express Courier</p>
                  <p className="text-sm text-on-surface-variant">
                    Next Day Delivery
                  </p>
                </div>
                <span className="font-bold text-on-surface">£12.00</span>
              </label>
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-lg p-lg kindred-shadow-1">
            <div className="flex justify-between items-center mb-md">
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Payment Information
              </h2>
              <div className="flex gap-xs">
                <span className="material-symbols-outlined text-on-surface-variant">
                  credit_card
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  payments
                </span>
              </div>
            </div>
            <div className="space-y-md">
              <div className="space-y-xs">
                <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                  Cardholder Name
                </label>
                <input
                  className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all uppercase outline-none"
                  placeholder="KINDRED HERITAGE"
                  type="text"
                />
              </div>
              <div className="space-y-xs">
                <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                  Card Number
                </label>
                <div className="relative">
                  <input
                    className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all pl-12 outline-none"
                    placeholder="•••• •••• •••• ••••"
                    type="text"
                  />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    lock
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div className="space-y-xs">
                  <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                    Expiry Date
                  </label>
                  <input
                    className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all outline-none"
                    placeholder="MM/YY"
                    type="text"
                  />
                </div>
                <div className="space-y-xs">
                  <label className="font-label-sm text-label-sm text-on-surface-variant ml-2">
                    CVC
                  </label>
                  <input
                    className="w-full px-md py-sm rounded-full border border-[#EAE7DF] bg-background focus:ring-0 transition-all outline-none"
                    placeholder="•••"
                    type="text"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-32">
          <div className="bg-primary text-on-primary rounded-lg p-lg shadow-xl overflow-hidden relative">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />
            </div>
            <h3 className="font-headline-lg text-headline-lg mb-lg relative z-10">
              Order Summary
            </h3>
            <div className="space-y-md mb-lg relative z-10">
              {CHECKOUT_ITEMS.map((item) => (
                <div key={item.name} className="flex gap-md">
                  <div className="w-16 h-16 rounded-lg bg-white/10 overflow-hidden flex-shrink-0 relative">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-body-md">{item.name}</p>
                    <p className="text-xs text-on-primary-container">
                      {item.variant}
                    </p>
                  </div>
                  <p className="font-bold">£{item.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/20 pt-md space-y-sm relative z-10">
              <div className="flex justify-between text-on-primary-container">
                <span>Subtotal</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-on-primary-container">
                <span>Shipping</span>
                <span className="text-secondary-container">Free</span>
              </div>
              <div className="flex justify-between text-headline-lg font-bold pt-sm border-t border-white/10">
                <span>Total</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="button"
              className="w-full mt-lg py-md px-lg bg-secondary-container text-on-secondary-fixed font-bold rounded-full hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-sm relative z-10"
            >
              Complete Purchase
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <p className="text-center text-[10px] uppercase tracking-widest mt-md opacity-60 relative z-10">
              Secure 256-bit SSL Encrypted Payment
            </p>
          </div>
          <div className="mt-md space-y-sm px-sm">
            {[
              { icon: "verified_user", text: "30-Day Heritage Guarantee" },
              { icon: "eco", text: "Sustainably Sourced Materials" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-sm text-on-surface-variant text-sm"
              >
                <span className="material-symbols-outlined text-lg">
                  {item.icon}
                </span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
