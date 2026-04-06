/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Use in-memory cache in dev to avoid intermittent ENOENT on
      // `.next/cache/webpack/**.pack.gz` when packs are evicted mid-compile.
      config.cache = { type: "memory" };
    }
    return config;
  },
};

export default nextConfig;
