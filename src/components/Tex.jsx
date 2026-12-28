import { useLayoutEffect, useRef } from 'react';
import katex from 'katex';

const html = (src, display) => ({ __html: katex.renderToString(src, { displayMode: display, throwOnError: false }) });

/** Fórmula destacada que reduce su tamaño si no cabe (celulares). */
export function M({ children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const fit = () => {
      el.style.fontSize = '';
      const ratio = el.clientWidth / el.scrollWidth;
      if (ratio > 0 && ratio < 1) el.style.fontSize = `${Math.max(0.62, ratio * 0.97)}em`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [children]);
  return <div ref={ref} className="math-block" dangerouslySetInnerHTML={html(children, true)} />;
}

/** Texto en línea: $matemáticas$, `código`, **negrita** y *cursiva*. */
export function T({ children }) {
  return String(children).split(/(\$[^$]+\$|`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/).map((p, i) => {
    if (p.startsWith('$')) return <span key={i} dangerouslySetInnerHTML={html(p.slice(1, -1), false)} />;
    if (p.startsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
    if (p.startsWith('**') && p.length > 4) return <strong key={i}><T>{p.slice(2, -2)}</T></strong>;
    if (p.startsWith('*') && p.length > 2) return <em key={i}><T>{p.slice(1, -1)}</T></em>;
    return p;
  });
}

/**
 * Texto corrido. Bloques separados por una línea en blanco:
 * "## título", "$$ fórmula $$", "- lista", "1. lista" o párrafo.
 */
export function Prose({ children }) {
  return String(children).trim().split(/\n\s*\n/).map((raw, i) => {
    const b = raw.trim();
    if (b.startsWith('### ')) return <h3 key={i}><T>{b.slice(4)}</T></h3>;
    if (b.startsWith('## ')) return <h2 key={i}><T>{b.slice(3)}</T></h2>;
    if (b.startsWith('$$')) return <M key={i}>{b.replace(/^\$\$|\$\$$/g, '')}</M>;
    const items = (re) => b.split(re).filter((x) => x.trim()).map((x) => <li key={x}><T>{x.replace(/\s+/g, ' ').trim()}</T></li>);
    if (b.startsWith('- ')) return <ul key={i}>{items(/^\s*- /m)}</ul>;
    if (/^1\. /.test(b)) return <ol key={i}>{items(/^\s*\d+\. /m)}</ol>;
    return <p key={i}><T>{b.replace(/\s*\n\s*/g, ' ')}</T></p>;
  });
}
