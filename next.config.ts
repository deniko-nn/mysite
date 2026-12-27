import type { NextConfig } from 'next';
import { basePath } from './src/site';

export default {
  output: 'export',
  trailingSlash: true,
  basePath
} satisfies NextConfig;
