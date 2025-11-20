import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "10.10.7.65",
        port: "5006",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "10.10.7.107",
        port: "5006",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "92.205.234.176",
        port: "5002",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "82.165.134.157",
        port: "5000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn-icons-png.flaticon.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.icon-icons.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.iconscout.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.lunq.fr",
        pathname: "/**",
      },
    ],
  },

  output: "standalone",
};

export default withNextIntl(nextConfig);
