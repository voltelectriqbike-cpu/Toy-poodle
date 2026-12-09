import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    allowedDevOrigins: [
      'ais-dev-b7v7uqae3lhyrcxdzof72x-11240813828.europe-west2.run.app',
      'ais-pre-b7v7uqae3lhyrcxdzof72x-11240813828.europe-west2.run.app',
      '*.europe-west2.run.app',
      '*.run.app',
    ],
    trailingSlash: false,
    images: {
      formats: ['image/avif', 'image/webp'],
    },
    async redirects() {
      return [
        {
          source: '/:path*',
          has: [
            {
              type: 'host',
              value: 'miniaturetoypoodle.com',
            },
          ],
          destination: 'https://www.miniaturetoypoodle.com/:path*',
          permanent: true,
        },
      ];
    },
  };
}
