import { z } from 'zod';

/**
 * Zod would try `new Function` to speed up parsing; the Content Security Policy forbids eval, so
 * the attempt would only log a violation before Zod falls back. Skip it. Imported first by
 * main.tsx, as some modules parse while they load.
 */
z.config({ jitless: true });
