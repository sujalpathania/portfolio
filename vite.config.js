import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // plugins: [
  //   tailwindcss(),
  // ],
  plugins :[tailwindcss()],
  base:"/portfolio"
})