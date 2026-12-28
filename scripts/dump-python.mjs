import { writeFileSync, mkdirSync } from 'node:fs';
import { cells, challenges } from '../src/content/code.js';
mkdirSync('.python-dump', { recursive: true });
writeFileSync('.python-dump/code.json', JSON.stringify({ cells, challenges }));
