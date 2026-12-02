import { net, protocol } from 'electron';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { APP_HOST, APP_SCHEME } from './security.ts';

/**
 * Stands in for the page's nonce in index.html (`<meta name="csp-nonce">`); each load of the
 * page gets a fresh one in its place and in its Content Security Policy.
 */
export const CSP_NONCE_PLACEHOLDER = '__CSP_NONCE__';

/**
 * Serves the bundled renderer from app://hasbihal/ instead of file://, so the UI
 * gets a real origin, a Content Security Policy header, and no file-system reach.
 * Must run before the app is ready.
 */
export function registerAppSchemePrivileges(): void {
  protocol.registerSchemesAsPrivileged([
    {
      scheme: APP_SCHEME,
      privileges: { standard: true, secure: true, supportFetchAPI: true, codeCache: true },
    },
  ]);
}

/**
 * `csp` gives the policy for a response; the page itself (index.html) gets a new style nonce
 * each time it loads, which goes into the page (for renderer/src/csp-nonce.ts) and its policy.
 */
export function serveRendererFromAppScheme(
  rendererDir: string,
  csp: (styleNonce?: string) => string,
): void {
  const root = path.resolve(rendererDir);
  const indexHtml = path.join(root, 'index.html');

  protocol.handle(APP_SCHEME, async (request) => {
    const url = new URL(request.url);
    if (url.host !== APP_HOST) return new Response('Not found', { status: 404 });

    const relative = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const filePath = path.resolve(root, `.${relative}`);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      return new Response('Forbidden', { status: 403 });
    }

    const response = await net.fetch(pathToFileURL(filePath).toString());
    if (!response.ok) return new Response('Not found', { status: 404 });

    const headers = new Headers(response.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    if (filePath !== indexHtml) {
      headers.set('Content-Security-Policy', csp());
      return new Response(response.body, { status: response.status, headers });
    }

    // 128 random bits, as the CSP spec asks of a nonce.
    const nonce = randomBytes(16).toString('base64');
    const page = (await response.text()).replaceAll(CSP_NONCE_PLACEHOLDER, nonce);
    headers.set('Content-Security-Policy', csp(nonce));
    headers.delete('Content-Length');
    return new Response(page, { status: response.status, headers });
  });
}
