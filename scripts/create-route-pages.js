import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outputDirectory = join(process.cwd(), 'dist');
const indexFile = join(outputDirectory, 'index.html');
const routes = [
  'about',
  'services',
  'services/flex-printing',
  'services/digital-printing',
  'services/advertising-solutions',
  'services/sign-boards',
  'services/wedding-printing',
  'services/other-printing',
  'portfolio',
  'experience',
  'contact',
  'order-online',
];

for (const route of routes) {
  const routeDirectory = join(outputDirectory, route);
  mkdirSync(routeDirectory, { recursive: true });
  copyFileSync(indexFile, join(routeDirectory, 'index.html'));
}
