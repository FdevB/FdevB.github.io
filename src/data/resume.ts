import { existsSync } from 'node:fs';
import { site } from './content';

// The résumé button only exists when public/<site.resume> actually exists at build time.
// No file → no button, and the URL simply 404s.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const resumeHref: string | null =
  site.resume && existsSync(`public/${site.resume}`) ? `${base}/${site.resume}` : null;
