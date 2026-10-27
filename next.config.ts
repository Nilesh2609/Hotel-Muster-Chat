import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The chat route reads content/*.md at runtime; make sure Vercel ships those files with it.
  outputFileTracingIncludes: {
    "/api/chat": ["./content/**/*.md"],
  },
};

export default nextConfig;
