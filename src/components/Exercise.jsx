import { useMemo, useState } from 'react';
import { rng } from '../lib/random.js';
import { T } from './Tex.jsx';

export default function Exercise({ ex, n }) {
  const [seed, setSeed] = useState(1);
  const [value, setValue] = useState('');
  const [verdict, setVerdict] = useState(null);
  const v = useMemo(() => ex.make(rng(seed)), [ex, seed]);
  const check = (e) => {
    e.preventDefault();
    const x = Number(value.trim().replace(',', '.'));
    if (!value.trim() || Number.isNaN(x)) return setVerdict('nan');
    const tol = Math.max(0.01, Math.abs(v.answer) * (v.tol ?? 0.005));
    return setVerdict(Math.abs(x - v.answer) <= tol ? 'ok' : 'no');
  };
  const renew = () => { setSeed(seed + 1); setValue(''); setVerdict(null); };
  return (
    <article className="exercise">
      <header>
        <span className="kicker">Ejercicio {n} · {ex.area}</span>
        <h4>{ex.title}</h4>
        <button onClick={renew}>↻ Nuevos datos</button>
      </header>
      <p><T>{v.q}</T></p>
      <form onSubmit={check}>
        <input inputMode="decimal" value={value} onChange={(e) => { setValue(e.target.value); setVerdict(null); }} aria-label={`Tu respuesta en ${v.unit}`} placeholder="Tu respuesta" />
        <span>{v.unit}</span>
        <button className="primary">Comprobar</button>
        <span className={`verdict ${verdict ?? ''}`} aria-live="polite">
          {verdict === 'ok' && '✓ Correcto'}{verdict === 'no' && '✗ Revisa tu cálculo'}{verdict === 'nan' && 'Escribe un número'}
        </span>
      </form>
      <details key={`h${seed}`}><summary>Pista</summary><p><T>{v.hint}</T></p></details>
      <details key={`s${seed}`}><summary>Solución</summary><ol>{v.steps.map((s) => <li key={s}><T>{s}</T></li>)}</ol></details>
    </article>
  );
}
