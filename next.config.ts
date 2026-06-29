import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.dummyjson.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  env: {
    NEXT_PUBLIC_RAZORPAY_TEST_KEY: process.env.NEXT_PUBLIC_RAZORPAY_TEST_KEY,
    NEXT_PUBLIC_RAZORPAY_TEST_KEY_SECRET: process.env.NEXT_PUBLIC_RAZORPAY_TEST_KEY_SECRET,
  },
};

export default nextConfig;
