import { setNonce } from 'get-nonce';

/**
 * Lets Radix's scroll lock through the Content Security Policy. While a menu or modal is open,
 * react-remove-scroll-bar adds a `<style>` element (via react-style-singleton), which the strict
 * `style-src` blocks unless it carries the page's nonce. The main process puts a fresh nonce in
 * index.html's `<meta name="csp-nonce">` and in the policy on each load (main/app-protocol.ts);
 * this hands it to get-nonce, where react-style-singleton reads it. Call it before anything
 * renders.
 *
 * Read through the `nonce` property: Chromium hides the attribute's value from scripts.
 */
export function adoptCspNonce(): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="csp-nonce"]');
  if (meta?.nonce) setNonce(meta.nonce);
}
