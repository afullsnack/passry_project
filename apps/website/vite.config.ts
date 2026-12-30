import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import {nitro} from "nitro/vite";
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel'
import viteReact, {reactCompilerPreset} from '@vitejs/plugin-react'

const config = defineConfig({
	resolve: {
    tsconfigPaths: true,
    alias: {
      tslib: 'tslib/tslib.es6.mjs',
    },
  },
  ssr: {
    noExternal: [/@better-auth\/passkey/],
    external: ['cloudflare:workers'],
  },
	plugins: [
		nitro({
			hooks: {
				compiled() { console.log(`[website]: Compiled! 🚀`)}
			}
		}),
    tailwindcss(),
    tanstackStart(),
		viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
})

export default config
