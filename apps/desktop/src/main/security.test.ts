import { describe, expect, it, vi } from 'vitest';

vi.mock('electron', () => ({}));
const { contentSecurityPolicy, isTrustedOrigin } = await import('./security.ts');

describe('isTrustedOrigin', () => {
  it('trusts the app\'s own pages, whose URL.origin is "null"', () => {
    expect(isTrustedOrigin('app://hasbihal/index.html', undefined)).toBe(true);
    expect(isTrustedOrigin('app://hasbihal', undefined)).toBe(true);
  });

  it('trusts the dev server only in development', () => {
    expect(isTrustedOrigin('http://localhost:5173/', 'http://localhost:5173')).toBe(true);
    expect(isTrustedOrigin('http://localhost:5173/', undefined)).toBe(false);
  });

  it('trusts nothing else', () => {
    expect(isTrustedOrigin('app://other/index.html', undefined)).toBe(false);
    expect(isTrustedOrigin('https://hasbihal.example/', undefined)).toBe(false);
    expect(isTrustedOrigin('not a url', undefined)).toBe(false);
  });
});

describe('contentSecurityPolicy', () => {
  const styleSrc = (policy: string) =>
    policy.split('; ').find((directive) => directive.startsWith('style-src '));
  const base = { serverUrl: 'https://hasbihal.example' };

  it("allows the page's own styles, and inline ones only with its nonce", () => {
    expect(styleSrc(contentSecurityPolicy({ ...base, dev: false }))).toBe("style-src 'self'");
    expect(styleSrc(contentSecurityPolicy({ ...base, dev: false, styleNonce: 'abc' }))).toBe(
      "style-src 'self' 'nonce-abc'",
    );
  });

  it("keeps 'unsafe-inline' in development, without a nonce that would switch it off", () => {
    expect(styleSrc(contentSecurityPolicy({ ...base, dev: true, styleNonce: 'abc' }))).toBe(
      "style-src 'self' 'unsafe-inline'",
    );
  });
});
