import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  allowedDevOrigins: (process.env.PORTALS_ALLOWED_DEV_ORIGINS ?? '')
    .split(',')
    .map((host) => host.trim())
    .filter(Boolean),
  output: 'standalone',
  outputFileTracingIncludes: {
    '/*': ['./node_modules/better-sqlite3/prebuilds/*.node'],
  },
  experimental: {
    agentFeedback: false,
    agentUpgrade: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        condition: { not: { path: '*.module.css' } },
        loaders: [require.resolve('@tailwindcss/turbopack')],
        as: '*.css',
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
