import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { readdirSync, readFileSync } from 'node:fs';
import katex from 'katex';
import { pages } from '../src/content/pages.jsx';
import { exercises } from '../src/content/exercises.js';
import { cells } from '../src/content/code.js';
import { toc } from '../src/content/toc.js';

describe('páginas', () => {
  it('toda sección del índice tiene página', () => expect(toc.filter((t) => !pages[t.id])).toEqual([]));
  it('cada aplicación tiene ejercicio y código', () => {
    const leaf = toc.filter((t) => /^(1\.1|1\.3|1\.6|2\.2|2\.4|3\.2|3\.4)\.\d/.test(t.id)).map((t) => t.id);
    expect(leaf.filter((id) => !exercises[id] || !cells[id])).toEqual([]);
  });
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
