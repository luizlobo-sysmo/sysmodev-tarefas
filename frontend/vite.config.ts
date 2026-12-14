import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Comum dos fronts SysmoDev (submodule sysmodev-react-common em ./comum).
    alias: { '@comum': fileURLToPath(new URL('./comum/src', import.meta.url)) },
  },
  build: {
    // O site vai dentro do jar: o Quarkus serve o META-INF/resources na 5003, e o
    // Painel roda o jar - ver build.cmd. O server abaixo so vale no npm run dev. Fora do git.
    outDir: '../backend/src/main/resources/META-INF/resources',
    emptyOutDir: true,
  },
  server: {
    // 8003, na faixa 80xx dos projetos de Desenvolvimento: 8001 e dos Simuladores e
    // 8002 do Controle de Horas. Porta repetida deixaria o Painel sem saber qual
    // projeto esta no ar.
    port: 8003,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5003',
        changeOrigin: true,
      },
    },
  },
});
