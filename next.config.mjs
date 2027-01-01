/** @type {import('next').NextConfig} */
export default {
  images: { formats: ['image/avif', 'image/webp'], qualities: [75, 85] },
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: '4.2mb' } }, // CV uploads; Vercel itself stops at 4.5 MB
};
