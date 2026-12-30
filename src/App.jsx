import { useEffect, useState } from 'react';
import { toc, sources, BOOK_URL } from './content/toc.js';
import { pages } from './content/pages.jsx';
import { exercises } from './content/exercises.js';
import { cells, challenges } from './content/code.js';
import Exercise from './components/Exercise.jsx';
import PyCell from './components/PyCell.jsx';

const route = () => {
  const id = window.location.hash.replace(/^#\/?/, '');
  return toc.some((t) => t.id === id) ? id : 'portada';
};
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
};

export default function App() {
  const [id, setId] = useState(route);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => store.get('theme') ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  useEffect(() => {
    const on = () => { setId(route()); setOpen(false); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; store.set('theme', theme); }, [theme]);

  const i = toc.findIndex((t) => t.id === id);
  const page = toc[i];
  const Body = pages[id];
  const group = id.split('.').slice(0, 2).join('.');
  const kids = (t) => t.level === 2 && toc.some((c) => c.level === 3 && c.id.startsWith(`${t.id}.`));
  useEffect(() => { document.title = page.num ? `${page.num} ${page.title} · Matemáticas Aplicadas II` : 'Notas Matemáticas Aplicadas II'; }, [page]);

  return (
    <>
      <header className="top">
        <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Índice">☰</button>
        <a className="brand" href="#/portada">Notas <b>Matemáticas Aplicadas II</b></a>
        <span className="progress" style={{ width: `${(i / (toc.length - 1)) * 100}%` }} />
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀ Claro' : '☾ Oscuro'}</button>
      </header>
      <div className="layout">
        <nav className={`toc${open ? ' open' : ''}`} aria-label="Índice del libro">
          {toc.filter((t) => t.level < 3 || t.id.startsWith(`${group}.`)).map((t) => (
            <a key={t.id} className={kids(t) ? `more${t.id === group ? ' shown' : ''}` : undefined} href={`#/${t.id}`} data-level={t.level} aria-current={t.id === id ? 'page' : undefined}><b>{t.num}</b><span>{t.title}</span></a>
          ))}
          <a className="ext" href={BOOK_URL} target="_blank" rel="noreferrer">Libro base ↗</a>
        </nav>
        <main>
          <article className="page" key={id}>
            {id !== 'portada' && (<header className="page-head"><span className="num">{page.num}</span><h1>{page.title}</h1></header>)}
            <Body />
            {cells[id] && <h2>Práctica en Python</h2>}
            {cells[id] && <PyCell code={cells[id]} theme={theme} title="Experimenta" />}
            {exercises[id] && <><h2>Ejercicios en contexto</h2>{exercises[id].map((ex, k) => <Exercise key={ex.id} ex={ex} n={`${id}.${k + 1}`} />)}</>}
            {challenges[id] && <PyCell code={challenges[id].starter} test={challenges[id].test} solution={challenges[id].solution} title={challenges[id].title} prompt={challenges[id].prompt} theme={theme} />}
            {sources[id] && <p className="source">Base teórica: <a href={sources[id]} target="_blank" rel="noreferrer">capítulo en el libro del autor ↗</a></p>}
            <nav className="pager">
              {i > 0 ? <a href={`#/${toc[i - 1].id}`}><small>Anterior</small>{toc[i - 1].num} {toc[i - 1].title}</a> : <span />}
              {i < toc.length - 1 ? <a className="next" href={`#/${toc[i + 1].id}`}><small>Siguiente</small>{toc[i + 1].num} {toc[i + 1].title}</a> : <span />}
            </nav>
          </article>
          <footer>© 2026 Marlon Gómez · Notas Matemáticas Aplicadas II</footer>
        </main>
      </div>
    </>
  );
}
