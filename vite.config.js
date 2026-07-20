import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,        // bind to 0.0.0.0 so Codespaces can forward the port
    port: 3000,
    open: false,        // no local browser inside the container to "open"
    allowedHosts: ['.app.github.dev'] // Codespaces' forwarding domain, not .csb.app
  }
});