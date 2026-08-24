import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/digital-products/download": ["./private/digital-products/**/*"],
  },
};

export default nextConfig;
