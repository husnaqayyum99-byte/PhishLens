import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  AiServiceError,
  MessageValidationError,
  analyzeMessageContent,
} from './server/messageAnalyzer.ts';
import { UrlValidationError, analyzeUrlStructure } from './server/urlAnalyzer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'phishlens-pk' });
  });

  app.post('/api/analyze-message', async (req, res) => {
    try {
      const { message, channel } = (req.body ?? {}) as {
        message?: unknown;
        channel?: unknown;
      };
      const result = await analyzeMessageContent(message, channel);
      res.json(result);
    } catch (error) {
      if (error instanceof MessageValidationError) {
        res.status(400).json({ error: error.message });
        return;
      }
      if (error instanceof AiServiceError) {
        res.status(error.statusCode).json({ error: error.message });
        return;
      }
      console.error('Unexpected message analysis error:', error);
      res.status(500).json({
        error: 'Something went wrong while inspecting the message. Please try again.',
      });
    }
  });

  app.post('/api/analyze-url', (req, res) => {
    try {
      const { url } = (req.body ?? {}) as { url?: unknown };
      const result = analyzeUrlStructure(typeof url === 'string' ? url : '');
      res.json(result);
    } catch (error) {
      if (error instanceof UrlValidationError) {
        res.status(400).json({ error: error.message });
        return;
      }
      console.error('Unexpected URL analysis error:', error);
      res.status(500).json({
        error: 'Something went wrong while inspecting the URL. Please try again.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`PhishLens PK server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
