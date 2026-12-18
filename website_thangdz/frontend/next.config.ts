import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Website chỉ còn là trang thông tin cá nhân: các trang giải pháp / thanh toán cũ chuyển về Portfolio.
  async redirects() {
    return [
      { source: '/giai-phap', destination: '/portfolio', permanent: true },
      { source: '/giai-phap/:path*', destination: '/portfolio', permanent: true },
      { source: '/thanh-toan', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
