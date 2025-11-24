import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['axios', 'react-bootstrap', 'react-dom', 'react']
  },
  server: {
    hmr: {
      overlay: false
    }
  },
  css: {
    postcss: {
      plugins: [
        {
          postcssPlugin: 'strip-charset',
          AtRule: {
            charset: (atRule) => {
              if (atRule.name === 'charset') {
                atRule.remove();
              }
            },
          },
        },
      ],
    },
  },
});
