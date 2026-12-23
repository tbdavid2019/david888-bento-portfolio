import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processContactSubmission, processConciergeChat } from './api/contact';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const buildId = process.env.GITHUB_SHA?.slice(0, 8) || new Date().toISOString().slice(0, 10);
  return {
    define: {
      __BUILD_ID__: JSON.stringify(buildId),
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'contact-api-dev-middleware',
        configureServer(server) {
          server.middlewares.use('/api/contact', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Method Not Allowed' }));
              return;
            }

            const MAX_DEV_BODY_BYTES = 32_768;
            let bodyBytes = 0;
            let tooLarge = false;
            const chunks: Buffer[] = [];
            req.on('data', (chunk: Buffer) => {
              bodyBytes += chunk.length;
              if (bodyBytes > MAX_DEV_BODY_BYTES) {
                tooLarge = true;
                chunks.length = 0;
                return;
              }
              chunks.push(chunk);
            });
            req.on('end', async () => {
              if (tooLarge) {
                res.statusCode = 413;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Request body too large' }));
                return;
              }
              let payload: Record<string, any>;
              try {
                const bodyStr = Buffer.concat(chunks).toString('utf8');
                payload = JSON.parse(bodyStr || '{}');
              } catch {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Invalid JSON request body', fallback: true }));
                return;
              }
              try {
                const mergedEnv = { ...process.env, ...env };
                const result = payload?.action === 'chat'
                  ? await processConciergeChat(payload, mergedEnv)
                  : await processContactSubmission(payload, mergedEnv);
                res.statusCode = result.status;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(result.body));
              } catch (e: any) {
                console.error('[Vite API dev middleware] Error:', e);
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Internal Server Error', fallback: true }));
              }
            });
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
