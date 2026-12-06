import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '09b4c4d6e3f81f6201099891f5060717',
  worker: {
    name: 'rent-finder',
    compatibilityDate: '2026-12-06',
    entrypoint: './worker/index.js',
    domains: ['rent.cassandra.fyi'],
    env: {
      ASSETS: bindings.assets()
    },
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: 'single-page-application',
      runWorkerFirst: true
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true
      }
    }
  }
});
