import {defineConfig} from 'tsup'

export default defineConfig({
  entry: ['src/next/index.ts', 'src/sanity/index.ts'],
  format: ['esm'],
  dts: true, // Generate declaration file (.d.ts)
  splitting: false,
  sourcemap: true,
  clean: true,
})
