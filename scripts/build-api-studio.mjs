import { injectApiStudioSeo } from './api-studio-seo.mjs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const productRoot = resolve(repoRoot, 'product-api-studio');
const outputName = process.env.API_STUDIO_PRODUCT_OUTPUT || 'dist-api-studio';

if (!['dist', 'dist-api-studio'].includes(outputName)) {
  throw new Error('API_STUDIO_PRODUCT_OUTPUT must be dist or dist-api-studio.');
}

process.env.API_STUDIO_PRODUCT_BUILD = '1';

const { build } = await import('vite');

await build({
  configFile: resolve(repoRoot, 'vite.config.ts'),
  root: productRoot,
  base: '/',
  publicDir: resolve(productRoot, 'public'),
  build: {
    outDir: resolve(repoRoot, outputName),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(productRoot, 'index.html'),
        app: resolve(productRoot, 'app/index.html'),
        docs: resolve(productRoot, 'docs/index.html'),
        firstRequest: resolve(productRoot, 'docs/first-request/index.html'),
        collections: resolve(productRoot, 'docs/collections/index.html'),
        scriptsAndAssertions: resolve(productRoot, 'docs/scripts-and-assertions/index.html'),
        privacy: resolve(productRoot, 'docs/privacy/index.html'),
        authorization: resolve(productRoot, 'docs/authorization/index.html'),
      },
    },
  },
});

await injectApiStudioSeo();

console.log('API Studio product site built to ' + outputName + '/.');
