const nextConfig = {
  images: {
    unoptimized: true,   // ← add this line
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  eslint: {
    ignoreDuringBuilds: true,
  },
};
export default nextConfig;