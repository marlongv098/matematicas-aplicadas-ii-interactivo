import { T } from './Tex.jsx';

export default function Controls({ controls = [], params, set }) {
  if (!controls.length) return null;
  return (
    <div className="controls">
      {controls.map((c) => (
        <label key={c.key}>
          <span><T>{c.label}</T> <b>{Number(params[c.key].toFixed(2))}</b></span>
          <input type="range" min={c.min} max={c.max} step={c.step ?? 1} value={params[c.key]} onChange={(e) => set(c.key, Number(e.target.value))} />
        </label>
      ))}
    </div>
  );
}
