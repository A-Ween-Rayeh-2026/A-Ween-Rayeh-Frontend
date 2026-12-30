import type { NextConfig } from "next";
import { API_PREFIX, getBackendApiUrl } from "./src/utils/apiBaseUrl";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: `${API_PREFIX}/:path*`,
        destination: `${getBackendApiUrl()}/:path*`,
      },
    ];
  },
};

export default nextConfig;
