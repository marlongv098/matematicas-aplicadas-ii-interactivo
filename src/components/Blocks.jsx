import { useState } from 'react';
import { M, Prose, T } from './Tex.jsx';

const LABEL = { geo: 'Idea geométrica', key: 'Resultado', warn: 'Cuidado', ask: 'Pregunta guía', sum: 'Lo que te llevas', next: 'Hacia lo que sigue' };

export const Box = ({ kind = 'key', title, children }) => (
  <aside className={`box ${kind}`}><span className="kicker">{title ?? LABEL[kind]}</span><Prose>{children}</Prose></aside>
);

/** Deducción que se revela línea a línea: [fórmula, razón]. */
export function Derive({ title, steps }) {
  const [n, setN] = useState(1);
  return (
    <section className="derive">
      <header><span className="kicker">Deducción paso a paso</span> <b><T>{title}</T></b></header>
      <ol>{steps.slice(0, n).map(([m, why]) => <li key={m}><M>{m}</M><p><T>{why}</T></p></li>)}</ol>
      <div className="step-nav">
        {n < steps.length ? (<>
          <button className="primary" onClick={() => setN(n + 1)}>Siguiente línea ({n}/{steps.length})</button>
          <button onClick={() => setN(steps.length)}>Ver todo</button>
        </>) : <button onClick={() => setN(1)}>Volver a empezar</button>}
      </div>
    </section>
  );
}

export const Example = ({ area, title, ask, children }) => (
  <article className="example">
    <span className="kicker">Ejemplo · {area}</span>
    <h4><T>{title}</T></h4>
    <Prose>{ask}</Prose>
    <details><summary>Ver solución razonada</summary><Prose>{children}</Prose></details>
  </article>
);

/** Pregunta rápida. options: [texto, esCorrecta, comentario] */
export function Check({ q, options }) {
  const [pick, setPick] = useState(null);
  return (
    <section className="check">
      <span className="kicker">Antes de seguir</span>
      <p><T>{q}</T></p>
      <div className="options">
        {options.map(([t, ok], i) => (
          <button key={t} aria-pressed={pick === i} className={pick === i ? (ok ? 'good' : 'bad') : ''} onClick={() => setPick(i)}><T>{t}</T></button>
        ))}
      </div>
      {pick !== null && <p className={`verdict-text ${options[pick][1] ? 'good' : 'bad'}`} aria-live="polite">{options[pick][1] ? '✓ ' : '✗ '}<T>{options[pick][2]}</T></p>}
    </section>
  );
}

export const Table = ({ head, rows }) => (
  <div className="table-wrap"><table><thead><tr>{head.map((h) => <th key={h}><T>{h}</T></th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><T>{c}</T></td>)}</tr>)}</tbody></table></div>
);
