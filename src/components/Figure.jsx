import { useEffect, useState } from 'react';
import { T } from './Tex.jsx';
import Controls from './Controls.jsx';
import { useParams } from './useParams.js';

/**
 * Figura guiada: cada paso fija unos parámetros; el lector puede moverlos
 * después con los controles.
 */
export default function Figure({ title, steps, controls = [], tween, children }) {
  const [step, setStep] = useState(0);
  const [params, set, animate] = useParams(steps[0].state, tween);
  const [playing, setPlaying] = useState(false);
  const go = (i) => { setStep(i); animate(steps[i].state); };

  useEffect(() => {
    if (!playing) return undefined;
    if (step >= steps.length - 1) { setPlaying(false); return undefined; }
    const id = setTimeout(() => go(step + 1), 2200);
    return () => clearTimeout(id);
  }, [playing, step]); // eslint-disable-line

  const s = steps[step];
  return (
    <figure className="figure">
      <figcaption><span className="kicker">Figura interactiva</span> {title}</figcaption>
      <div className="figure-body">
        <div className="stage">
          {children(params, set)}
          <Controls controls={controls} params={params} set={set} />
        </div>
        <aside className="step-card" aria-live="polite">
          <span className="kicker">Paso {step + 1} / {steps.length}</span>
          <h4><T>{s.title}</T></h4>
          <p><T>{s.text}</T></p>
          <div className="step-nav">
            <button onClick={() => go(step - 1)} disabled={step === 0}>Atrás</button>
            <button className="primary" onClick={() => go((step + 1) % steps.length)}>{step === steps.length - 1 ? 'Reiniciar' : 'Siguiente'}</button>
            <button onClick={() => { if (step === steps.length - 1) go(0); setPlaying(!playing); }} aria-pressed={playing}>{playing ? 'Pausa' : 'Animar'}</button>
          </div>
        </aside>
      </div>
      <ol className="rail">
        {steps.map((st, i) => (
          <li key={st.title} className={i === step ? 'on' : i < step ? 'done' : ''}>
            <button onClick={() => go(i)}><span>{i + 1}</span><em><T>{st.title}</T></em></button>
          </li>
        ))}
      </ol>
    </figure>
  );
}
