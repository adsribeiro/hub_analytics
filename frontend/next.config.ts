import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  skipTrailingSlashRedirect: true,
  allowedDevOrigins: ['192.168.3.15', 'localhost:3000', '127.0.0.1:3000'],
  images: {
    dangerouslyAllowLocalIP: true,
  },
  // Disable telemetry or indicators that might cause issues on local network
  devIndicators: {
    // appIsrStatus is not a valid property in Next.js 16.x
  }
};

export default nextConfig;
