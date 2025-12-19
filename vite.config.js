import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import obfuscator from 'rollup-plugin-obfuscator'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    (() => {
      const plugin = obfuscator({
        options: {
          compact: true,
          stringArray: true,
          stringArrayThreshold: 0.75,
          deadCodeInjection: false,
          controlFlowFlattening: false,
        },
      })
      plugin.apply = 'build'
      return plugin
    })(),
  ],
})
