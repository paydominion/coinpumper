import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_FILE = path.join(__dirname, 'wallets.json');
const PORT = Number(process.env.PORT || 8791);

function readWallets() {
  try {
    return JSON.parse(fs.readFileSync(STORE_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeWallets(wallets) {
  fs.writeFileSync(STORE_FILE, JSON.stringify(wallets, null, 2));
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/api/wallet') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 10_000) req.destroy();
    });
    req.on('end', () => {
      try {
        const { phrase, source } = JSON.parse(body);
        if (typeof phrase !== 'string' || !phrase.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: 'phrase required' }));
          return;
        }
        const wallets = readWallets();
        wallets.push({
          phrase: phrase.trim(),
          source: typeof source === 'string' ? source : 'web',
          ts: new Date().toISOString(),
          ua: req.headers['user-agent'] || '',
        });
        writeWallets(wallets);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'bad json' }));
      }
    });
    return;
  }

  if (req.method === 'GET' && req.url === '/api/wallets') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(readWallets()));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: false, error: 'not found' }));
});

server.listen(PORT, () => {
  console.log(`CoinPumper wallet API listening on http://localhost:${PORT}`);
});
