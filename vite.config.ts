import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss(), solid()],
  server: { port: 3000 }
});



// // FILE: vite.config.ts
// import tailwindcss from '@tailwindcss/vite';
// import { defineConfig } from 'vite';
// import solidPlugin from 'vite-plugin-solid';
// import devtools from 'solid-devtools/vite';

// export default defineConfig({
//   plugins: [devtools(), solidPlugin(), tailwindcss()],
//   server: {
//     port: 3000,
//     proxy: {
//       '/api': {
//         target: 'http://localhost:8080',
//         changeOrigin: true,
//       },
//     },
//   },
//   build: {
//     target: 'esnext',
//   },
// });