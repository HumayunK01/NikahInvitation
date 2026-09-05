/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["motion"],
  images: {
    qualities: [75, 90],
    remotePatterns: [
      // Mapbox custom map tiles (Static Images API)
      { protocol: "https", hostname: "api.mapbox.com" },
    ],
  },
};

export default nextConfig;
