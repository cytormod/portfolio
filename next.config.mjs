import { createHash } from 'node:crypto';

// A fixed key keeps an open admin page working after each publish. Made from the token, as it is too random to guess.
if (process.env.GITHUB_TOKEN) process.env.NEXT_SERVER_ACTIONS_ENCRYPTION_KEY ||= createHash('sha256').update(`actions:${process.env.GITHUB_TOKEN}`).digest('base64');

/** @type {import('next').NextConfig} */
export default {
  images: { formats: ['image/avif', 'image/webp'], qualities: [75, 85] },
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: '4.2mb' } }, // CV uploads; Vercel itself stops at 4.5 MB
};
