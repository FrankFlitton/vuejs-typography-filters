import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

const name = pkg.name
const banner = `/*!
 * ${name} v${pkg.version}
 * (c) ${new Date().getFullYear()} Frank Flitton
 * Released under the MIT License.
 */`

const output = (format, suffix, minify = false) => ({
  format,
  entryFileNames: `${name}${suffix}.js`,
  name: 'VuejsTypographyFilters',
  exports: 'named',
  banner,
  minify
})

// Keeps the same dist file names as earlier releases.
export default defineConfig({
  define: { __VERSION__: JSON.stringify(pkg.version) },
  build: {
    target: 'es2015',
    minify: false,
    lib: { entry: 'src/index.js' },
    rollupOptions: {
      output: [
        output('umd', ''),
        output('umd', '.min', true),
        output('cjs', '.common'),
        output('es', '.esm')
      ]
    }
  }
})
