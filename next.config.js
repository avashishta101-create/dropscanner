/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'ae01.alicdn.com', 'img.alicdn.com'],
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig
