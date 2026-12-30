import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { readdirSync, readFileSync } from 'node:fs';
import katex from 'katex';
import { pages } from '../src/content/pages.jsx';
import { toc } from '../src/content/toc.js';

describe('páginas', () => {
  for (const { id } of toc) {
    it(`${id} se dibuja, sin fórmulas rotas ni marcas sueltas`, () => {
      const Page = pages[id];
      const html = renderToString(<Page />);
      expect(html).not.toContain('katex-error');
      const visible = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<code>.*?<\/code>/g, '').replace(/<[^>]+>/g, ' ');
      expect(visible).not.toMatch(/\$|\*|NaN|undefined/);
      expect(html).not.toMatch(/d="[^"]*(NaN|Infinity)/);
    });
  }
  it('todas las fórmulas escritas son válidas, también las ocultas', () => {
    const dir = 'src/content/chapters/';
    for (const f of readdirSync(dir)) {
      const src = readFileSync(dir + f, 'utf8');
      const all = [...src.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map((m) => m[1] ?? m[2]);
      const lines = [...src.matchAll(/^\s*\[r`((?:\\|[^`$])+)`, r`/gm)].map((m) => m[1]);
      for (const m of [...all, ...lines]) expect(() => katex.renderToString(m, { throwOnError: true }), `${f}: ${m}`).not.toThrow();
    }
  });
});
