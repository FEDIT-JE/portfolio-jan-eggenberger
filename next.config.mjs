import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  turbopack: {},
  images: {
    qualities: [75, 90, 95],
    formats: ["image/avif", "image/webp"],
  },
};

export default withMDX(nextConfig);
