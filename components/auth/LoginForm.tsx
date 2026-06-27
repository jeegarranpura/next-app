"use client";

import { useState } from "react";
import Link from "next/link";
import { LOGIN_HERO_IMAGE } from "@/constants/mockData";
import { BRAND_NAME } from "@/constants/navigation";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="relative hidden md:flex md:w-1/2 h-screen overflow-hidden">
        <div
          className="absolute inset-0 z-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${LOGIN_HERO_IMAGE}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-primary/20 z-10" />
        <div className="absolute top-margin-desktop left-margin-desktop z-20">
          <h1 className="font-display-lg text-display-lg text-white font-extrabold tracking-tighter">
            {BRAND_NAME}
          </h1>
          <p className="font-label-sm text-label-sm text-white/80 uppercase mt-xs tracking-widest">
            Kindred Heritage Since 1924
          </p>
        </div>
        <div className="absolute bottom-margin-desktop left-margin-desktop z-20 max-w-md">
          <h2 className="font-headline-lg text-headline-lg text-white leading-tight">
            Crafting a Legacy for Every Companion.
          </h2>
          <div className="mt-md flex gap-sm">
            <span className="inline-block w-12 h-1 bg-secondary-container rounded-full" />
            <span className="inline-block w-4 h-1 bg-white/40 rounded-full" />
            <span className="inline-block w-4 h-1 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center px-margin-mobile md:px-xl py-xl bg-surface relative">
        <div className="md:hidden absolute top-margin-mobile left-margin-mobile">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-extrabold tracking-tight">
            P&C
          </h1>
        </div>
        <div className="w-full max-w-[440px] fade-in">
          <div className="mb-xl text-center md:text-left">
            <h2 className="font-display-lg text-[40px] text-primary leading-tight">
              Welcome Back
            </h2>
            <p className="font-body-md text-on-surface-variant mt-sm">
              Access your curated pet care collection.
            </p>
          </div>
          <form
            className="space-y-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-xs">
              <label
                className="font-label-sm text-label-sm text-on-surface-variant block ml-sm"
                htmlFor="email"
              >
                Email Address
              </label>
              <input
                className="w-full px-md py-sm rounded-full bg-white border border-outline-variant text-body-md pill-input transition-all duration-200"
                id="email"
                placeholder="alexander@heritage.com"
                type="email"
              />
            </div>
            <div className="space-y-xs">
              <div className="flex justify-between items-center px-sm">
                <label
                  className="font-label-sm text-label-sm text-on-surface-variant block"
                  htmlFor="password"
                >
                  Password
                </label>
                <Link
                  href="#"
                  className="font-label-sm text-label-sm text-primary hover:underline transition-all"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input
                  className="w-full px-md py-sm rounded-full bg-white border border-outline-variant text-body-md pill-input transition-all duration-200"
                  id="password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-md top-1/2 -translate-y-1/2 text-outline"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-on-primary py-sm rounded-full font-body-md font-bold hover:bg-primary-container transition-all duration-200 shadow-sm mt-md active:scale-95"
            >
              Sign In
            </button>
          </form>

          <div className="relative my-xl">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant/30" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-surface px-md font-label-sm text-label-sm text-on-surface-variant">
                OR CONTINUE WITH
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-md">
            <button
              type="button"
              className="flex items-center justify-center gap-sm py-sm border border-outline-variant rounded-full font-body-md text-on-surface hover:bg-surface-container-low transition-all duration-200 active:scale-95"
            >
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-sm py-sm border border-outline-variant rounded-full font-body-md text-on-surface hover:bg-surface-container-low transition-all duration-200 active:scale-95"
            >
              Apple
            </button>
          </div>

          <div className="mt-xl text-center">
            <p className="font-body-md text-on-surface-variant">
              New to the Heritage?
              <Link
                href="#"
                className="text-primary font-bold hover:text-secondary-fixed-dim ml-xs transition-colors"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
        <div className="absolute bottom-md text-center">
          <p className="font-label-sm text-label-sm text-outline-variant">
            © 2024 {BRAND_NAME}. Kindred Heritage.
          </p>
        </div>
      </div>
    </div>
  );
}
