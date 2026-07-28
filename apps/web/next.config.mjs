import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // apps/web is the Next.js project root, but content lives in ../../packages —
  // tell Turbopack the real monorepo root so it's allowed to resolve there.
  turbopack: {
    root: path.join(__dirname, "..", "..")
  },
  // Allows the reader to be embedded in an iframe on a client's own domain.
  // "ALLOWALL" is not a real X-Frame-Options value — omit the header and rely
  // on the CSP frame-ancestors directive instead. Before going live, replace
  // "*" with an allow-list of each client's actual embedding domain.
  async headers() {
    return [
      {
        source: "/:client*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors *;" }
        ]
      }
    ];
  }
};

export default nextConfig;
