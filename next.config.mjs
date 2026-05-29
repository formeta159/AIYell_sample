/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // 데모용 외부 이미지(Unsplash 등) 허용
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn2.deevid.ai" },
    ],
  },
};

export default nextConfig;
