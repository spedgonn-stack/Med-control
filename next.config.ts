import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ⚠️ APENAS PARA DESENVOLVIMENTO - libera todos os IPs
  allowedDevOrigins: ['*'],
  
  reactStrictMode: true,
  
  // Se precisar de configurações de imagem
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '192.168.*.*',
      },
    ],
  },
};

export default nextConfig;