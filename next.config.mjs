/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // The feed is a static file in /public, so Next serves it as
        // application/xml. Readers and validators expect application/rss+xml.
        source: '/rss.xml',
        headers: [
          { key: 'Content-Type', value: 'application/rss+xml; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // 2026-12-31: /book and /contact were two forms on one intake contract. Merged onto
        // /contact; every existing "Book 15 minutes" link, bookmark and inbound URL keeps working.
        source: '/book',
        destination: '/contact',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
