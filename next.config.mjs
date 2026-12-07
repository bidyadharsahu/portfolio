/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/projects', destination: '/work', permanent: true },
      { source: '/portfolio', destination: '/work', permanent: true },
      { source: '/portfolio/:slug', destination: '/work/:slug', permanent: true },
      { source: '/calendar', destination: '/book', permanent: true },
      { source: '/blog', destination: '/about#certifications', permanent: true },
    ];
  },
};

export default nextConfig;
