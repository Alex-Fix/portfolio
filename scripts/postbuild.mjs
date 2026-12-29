// Ships the third-party licence notices with the static site.
import { copyFileSync, rmSync } from 'node:fs';

copyFileSync('dist/3rdpartylicenses.txt', 'dist/site/3rdpartylicenses.txt');

// The client-only fallback page is not used by a prerendered one-page site.
rmSync('dist/site/index.csr.html', { force: true });
