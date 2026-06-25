/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root so a stray parent lockfile can't misdirect tracing.
  turbopack: { root: import.meta.dirname },
  // Emit a fully static site to ./out (Constitution Principle I: static-first).
  output: 'export',
  // Clean directory-style URLs that work without a server.
  trailingSlash: true,
  images: {
    // Static export cannot use the runtime image optimizer; images are
    // pre-optimized at asset-prep time (modern formats) and served as-is.
    unoptimized: true,
    // Placeholder art ships as SVG; allow it to render through next/image.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'inline',
  },
  reactStrictMode: true,
};

export default nextConfig;
