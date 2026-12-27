// One-time login that saves SPOTIFY_CLIENT_REFRESH_TOKEN to .env.local.
// Usage: node scripts/spotify-login.mjs
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';

import dotenv from 'dotenv';

const ENV_FILE = new URL('../.env.local', import.meta.url);
const TOKEN_KEY = 'SPOTIFY_CLIENT_REFRESH_TOKEN';
const REDIRECT_URI = 'http://127.0.0.1:8888/callback';
const SCOPES = 'user-read-currently-playing user-read-recently-played';

// .env is committed to git, so secrets only ever go in .env.local.
const env = existsSync(ENV_FILE) ? dotenv.parse(readFileSync(ENV_FILE)) : {};
const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = env;
if (!id || !secret) {
  console.error(
    'Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local',
  );
  process.exit(1);
}

const state = randomBytes(16).toString('hex');

const saveToken = (token) => {
  const lines = readFileSync(ENV_FILE, 'utf8')
    .trimEnd()
    .split('\n')
    .filter((line) => !line.startsWith(`${TOKEN_KEY}=`));
  writeFileSync(
    ENV_FILE,
    `${[...lines, `${TOKEN_KEY}=${token}`].join('\n')}\n`,
  );
};

const requestToken = async (code) => {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const json = await response.json();
  if (!json.refresh_token) {
    throw new Error(
      json.error_description || json.error || 'No token received',
    );
  }
  return json.refresh_token;
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== '/callback') return res.writeHead(404).end();
  if (url.searchParams.get('state') !== state) {
    return res.writeHead(400).end('Invalid state');
  }
  let message = 'Spotify connected. You can close this tab.';
  try {
    const code = url.searchParams.get('code');
    if (!code) throw new Error(url.searchParams.get('error') || 'No code');
    saveToken(await requestToken(code));
    console.log(`Saved ${TOKEN_KEY} to .env.local. Restart the dev server.`);
  } catch (e) {
    message = 'Spotify login failed. See the terminal for details.';
    console.error(`Login failed: ${e.message}`);
    process.exitCode = 1;
  }
  res.writeHead(200, { 'content-type': 'text/plain', connection: 'close' });
  res.end(message);
  server.close();
});

server.listen(8888, '127.0.0.1', () => {
  const query = new URLSearchParams({
    client_id: id,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    state,
  });
  console.log('Open this link and approve access:\n');
  console.log(`https://accounts.spotify.com/authorize?${query}`);
});
