import 'dotenv/config';
import { createRequire } from 'module';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

var require = createRequire(import.meta.url);
var module = { exports: {} };

/**
 * @vuenice/admin
 *
 * Framework-agnostic Vue 3 admin SPA scaffold + Vite plugin.
 *
 * Typical wiring (host vite.config.ts):
 *
 *   import { defineConfig } from 'vite';
 *   import vue from '@vitejs/plugin-vue';
 *   import vuenice from '@vuenice/admin/plugin';
 *
 *   export default defineConfig({
 *     plugins: [
 *       vue(),
 *       vuenice({
 *         // path inside the host where the SPA lives; default below.
 *         root: 'resources/js/admin',
 *         // dev proxy target for /api/admin/* — your Laravel/Adonis app.
 *         apiProxy: 'http://localhost:8000',
 *       }),
 *     ],
 *   });
 */

export { vueniceAdmin as default, vueniceAdmin } from './plugin';
export type { VueniceAdminOptions } from './plugin';
