import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { headerCsp, metaCsp, referrerPolicy } from './securityPolicy.mjs';

const pagesBase = '/portfolio/';

// Dev stays at `/` so `npm run dev` is unchanged. The production build and
// `npm run preview` use the GitHub Pages project subpath.
function usePagesBase(command) {
  if (command === 'build') return true;
  if (process.env.npm_lifecycle_event === 'preview') return true;
  return process.argv.includes('preview');
}

function injectContentSecurityPolicy(html) {
  const meta = `<meta http-equiv="Content-Security-Policy" content="${metaCsp}">`;
  const stripped = html.replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/gi, '');
  return stripped.replace(/<head([^>]*)>/i, `<head$1>\n    ${meta}`);
}

function assertHostHeaderConfigs() {
  const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
  const cspHeader = (vercel.headers ?? [])
    .flatMap((entry) => entry.headers ?? [])
    .find((header) => header.key === 'Content-Security-Policy');
  if (cspHeader?.value !== headerCsp) {
    throw new Error('vercel.json Content-Security-Policy does not match securityPolicy.mjs');
  }

  const netlify = fs.readFileSync(path.resolve('netlify.toml'), 'utf8');
  if (!netlify.includes(headerCsp)) {
    throw new Error('netlify.toml Content-Security-Policy does not match securityPolicy.mjs');
  }

  const indexHtml = fs.readFileSync(path.resolve('index.html'), 'utf8');
  if (!indexHtml.includes(`name="referrer" content="${referrerPolicy}"`)) {
    throw new Error('index.html referrer policy does not match securityPolicy.mjs');
  }
}

export default defineConfig(({ command }) => ({
  base: usePagesBase(command) ? pagesBase : '/',
  plugins: [
    react(),
    {
      name: 'github-pages-spa-fallback',
      apply: 'build',
      buildStart() {
        assertHostHeaderConfigs();
      },
      closeBundle() {
        const distDir = path.resolve('dist');
        const indexPath = path.join(distDir, 'index.html');
        if (!fs.existsSync(indexPath)) return;
        // GitHub Pages ignores response-header files, so the policy ships in the HTML.
        const html = injectContentSecurityPolicy(fs.readFileSync(indexPath, 'utf8'));
        fs.writeFileSync(indexPath, html);
        fs.copyFileSync(indexPath, path.join(distDir, '404.html'));
      },
    },
  ],
}));
