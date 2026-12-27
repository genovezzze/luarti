import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      // Old service pages (before the Dec 2026 focus change)
      { source: "/:locale/services/docs", destination: "/:locale/services/automation", permanent: true },
      { source: "/:locale/services/crm", destination: "/:locale/services/platform", permanent: true },
      { source: "/:locale/services/telegram", destination: "/:locale/services/website", permanent: true },
    ];
  },
};

export default nextConfig;
