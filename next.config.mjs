/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["motion"],
  env: {
    MAPBOX_TOKEN: process.env.MAPBOX_TOKEN,
    MAPBOX_STYLE: process.env.MAPBOX_STYLE,
    WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER,
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [
      // Mapbox custom map tiles (Static Images API)
      { protocol: "https", hostname: "api.mapbox.com" },
    ],
  },
};

export default nextConfig;
