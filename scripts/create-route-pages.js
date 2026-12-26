import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { services } from '../src/data/services.js';

const outputDirectory = join(process.cwd(), 'dist');
const indexFile = join(outputDirectory, 'index.html');
const routes = [
  'services',
  ...services.map(({ slug }) => `services/${slug}`),
  'banners',
  'order-online',
  'quote',
  'about',
  'portfolio',
  'business-flow',
];

for (const route of routes) {
  const routeDirectory = join(outputDirectory, route);
  mkdirSync(routeDirectory, { recursive: true });
  copyFileSync(indexFile, join(routeDirectory, 'index.html'));
}
