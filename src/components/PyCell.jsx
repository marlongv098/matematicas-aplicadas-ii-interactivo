import { useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { runPython, stopPython } from '../python/runner.js';
import { T } from './Tex.jsx';

export default function PyCell({ code, test, solution, title = 'Python', prompt, theme }) {
  const [src, setSrc] = useState(code);
  const [status, setStatus] = useState('');
  const [res, setRes] = useState(null);
  const run = async (check) => {
    setRes(null);
    const r = await runPython(check ? `${src}\n\n${test}` : src, setStatus);
    setStatus('');
    setRes({ ...r, passed: check && !r.error });
  };
  return (
    <section className={`cell${test ? ' challenge' : ''}`}>
      <header><span className="kicker">{test ? 'Reto de código' : 'Laboratorio'}</span> {title}</header>
      {prompt && <p className="cell-prompt"><T>{prompt}</T></p>}
      <CodeMirror value={src} onChange={setSrc} extensions={[python()]} theme={theme} basicSetup={{ foldGutter: false }} />
      <div className="cell-bar">
        <button className="primary" onClick={() => run(false)} disabled={!!status}>▶ Ejecutar</button>
        {test && <button onClick={() => run(true)} disabled={!!status}>✓ Verificar</button>}
        {status && <button onClick={() => stopPython()}>■ Detener</button>}
        <button onClick={() => { setSrc(code); setRes(null); }}>Restablecer</button>
        <span className="status">{status}</span>
      </div>
      {res && (
        <div className="output" aria-live="polite">
          {res.out && <pre>{res.out}</pre>}
          {res.images.map((b, i) => <img key={i} src={`data:image/png;base64,${b}`} alt={`Gráfica ${i + 1} generada por el código`} />)}
          {res.error && <pre className="err">{res.error}</pre>}
          {res.passed && <p className="ok">¡Prueba superada!</p>}
        </div>
      )}
      {solution && <details><summary>Ver solución</summary><pre className="solution">{solution}</pre></details>}
    </section>
  );
}
