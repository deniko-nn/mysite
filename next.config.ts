import type { NextConfig } from 'next';
import { site } from './src/site';

export default {
  output: 'export',
  trailingSlash: true,
  basePath: new URL(site.url).pathname.replace(/\/$/, '')
} satisfies NextConfig;
