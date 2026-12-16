/**
 * Host half of `dsh-aurora-frost-theme`.
 *
 * - Serves `/dsh-aurora-frost-theme/claude-lineart.png` cleanly over DSH's local webServer.
 * - Injects early-paint Aurora Frost (light) & Aurora Night (dark) `<style>` into `<head>`
 *   via `webserver/index-inject` so the desktop shell never flashes raw white/gray before
 *   client plugins boot.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const name = 'aurora-frost-theme';
export const inject = ['webServer'];

const ASSET_ROUTE = '/dsh-aurora-frost-theme/claude-lineart.png';
const assetPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'claude-lineart.png');

const EARLY_STYLE = `
/* dsh-aurora-frost-theme:early-style */
:root {
  --dsh-boot-bg: #d9e5f8;
}
html, body {
  background-color: #d9e5f8 !important;
  background-image:
    radial-gradient(960px 640px at 84% 12%, oklch(0.80 0.115 256 / 0.56), transparent 62%),
    radial-gradient(900px 600px at 12% 86%, oklch(0.84 0.105 196 / 0.52), transparent 62%),
    radial-gradient(720px 520px at 14% 18%, oklch(0.83 0.095 240 / 0.42), transparent 60%),
    radial-gradient(700px 480px at 52% 48%, oklch(0.85 0.085 292 / 0.34), transparent 64%),
    linear-gradient(155deg, #d7e4f8 0%, #e4eaf9 48%, #d8e7f6 100%) !important;
  background-attachment: fixed !important;
}
html:has(body[data-ds-dark-theme]),
body[data-ds-dark-theme] {
  --dsh-boot-bg: #0c1324;
  background-color: #0c1324 !important;
  background-image:
    radial-gradient(960px 640px at 82% 14%, oklch(0.44 0.16 260 / 0.34), transparent 60%),
    radial-gradient(880px 600px at 14% 86%, oklch(0.46 0.13 192 / 0.28), transparent 62%),
    radial-gradient(720px 500px at 16% 18%, oklch(0.40 0.13 242 / 0.24), transparent 60%),
    radial-gradient(660px 460px at 52% 48%, oklch(0.45 0.14 296 / 0.22), transparent 64%),
    linear-gradient(155deg, #0b1120 0%, #10192e 50%, #0c1629 100%) !important;
  background-attachment: fixed !important;
}
/* Early-paint Windows TitleBarOverlay probe: opaque aurora top-right color + crisp symbol ink */
body > span[style*="sidebar-fill"] {
  background-color: rgb(203, 219, 249) !important;
  color: rgb(26, 38, 66) !important;
}
body[data-ds-dark-theme] > span[style*="sidebar-fill"] {
  background-color: rgb(22, 34, 66) !important;
  color: rgb(236, 243, 255) !important;
}
`.trim();

export function apply(ctx) {
  let pngBuffer = null;
  try {
    pngBuffer = readFileSync(assetPath);
  } catch (error) {
    ctx.logger?.warn?.(`aurora-frost-theme: failed to read claude-lineart.png (${error.message})`);
  }

  ctx.on('webserver/index-inject', (table) => {
    table.push({
      kind: 'style',
      text: EARLY_STYLE,
    });
  });

  if (pngBuffer !== null) {
    ctx.inject(['webServer'], (host) => {
      host.effect(
        () =>
          host.webServer.register({
            kind: 'exact',
            path: ASSET_ROUTE,
            handler: (request, response) => {
              if (!['GET', 'HEAD'].includes(request.method ?? 'GET')) {
                response.writeHead(405, { allow: 'GET, HEAD' });
                response.end();
                return;
              }
              response.writeHead(200, {
                'content-type': 'image/png',
                'cache-control': 'public, max-age=86400',
                'content-length': pngBuffer.byteLength,
              });
              if (request.method === 'HEAD') {
                response.end();
                return;
              }
              response.end(pngBuffer);
            },
          }),
        'aurora-frost-theme: claude-lineart asset route',
      );
    });
  }
}
