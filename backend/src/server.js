import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { getStorageModeLabel } from './db/repository.js';
import apiRouter from './routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const app = express();

app.use(
  cors({
    origin: [env.frontendUrl, 'http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Static folder untuk gambar yang diunggah dalam mode lokal
app.use('/uploads', express.static(uploadsDir));

// REST API Routes
app.use('/api', apiRouter);

// Root info
app.get('/', (_req, res) => {
  res.json({
    name: 'Jelajah Tritis API',
    version: '1.0.0',
    storage_mode: getStorageModeLabel(),
    health: '/api/health',
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: `Endpoint tidak ditemukan: ${req.method} ${req.originalUrl}` });
});

// Global Error Handler
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'Ukuran gambar maksimal 5 MB.' });
  }
  return res.status(err.status || 500).json({
    message: err.message || 'Terjadi kesalahan internal pada server.',
  });
});

app.listen(env.port, () => {
  console.log(`Server Jelajah Tritis berjalan di http://localhost:${env.port}`);
  console.log(`Mode penyimpanan: ${getStorageModeLabel()}`);
});
