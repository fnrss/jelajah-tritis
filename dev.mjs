import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const nodeBin = process.execPath;

function start(name, folder, nodeArgs, colorCode) {
  const cwd = path.join(__dirname, folder);
  const child = spawn(nodeBin, nodeArgs, {
    cwd,
    stdio: 'pipe',
  });

  const prefix = `\x1b[${colorCode}m[${name}]\x1b[0m `;

  child.stdout.on('data', (chunk) => {
    for (const line of chunk.toString().split(/\r?\n/)) {
      if (line) process.stdout.write(`${prefix}${line}\n`);
    }
  });

  child.stderr.on('data', (chunk) => {
    for (const line of chunk.toString().split(/\r?\n/)) {
      if (line) process.stderr.write(`${prefix}${line}\n`);
    }
  });

  child.on('exit', (code) => {
    if (code !== null && code !== 0) {
      process.stderr.write(`${prefix}Berhenti dengan kode ${code}\n`);
    }
  });

  return child;
}

console.log('Menjalankan Jelajah Tritis (Backend + Frontend)...');
const backend = start('backend', 'backend', ['--watch', 'src/server.js'], '32');
const frontend = start('frontend', 'frontend', ['node_modules/vite/bin/vite.js'], '36');

function shutdown() {
  backend.kill('SIGTERM');
  frontend.kill('SIGTERM');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
