import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Local dev stays at "/", production build (GitHub Pages) uses the repo subpath
  base: command === 'build' ? '/react-practice/' : '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        counter: resolve(__dirname, '02-counter/index.html'),
        props: resolve(__dirname, '03-props/index.html'),
        bgchanger: resolve(__dirname, '04-bgchanger/index.html'),
        passwordgenerator: resolve(__dirname, '05-passwordgenerator/index.html'),
        currencyconverter: resolve(__dirname, '06-currency-converter/index.html'),
        reactrouter: resolve(__dirname, '07-react-router/index.html'),
        context: resolve(__dirname, '08-context/index.html'),
        themechanger: resolve(__dirname, '09-theme-changer/index.html'),
        todocontext: resolve(__dirname, '10-todo-context/index.html'),
        crudpractice: resolve(__dirname, 'crud-practice/index.html'),
        revisionpractice: resolve(__dirname, 'revision-practice/index.html'),
      },
    },
  },
}))
