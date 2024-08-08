import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["referrals-api.zonvoirdemo.in"],
  },
};

export default nextConfig;
