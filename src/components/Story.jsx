import { useEffect, useRef, useState } from 'react';
import { Prose, T } from './Tex.jsx';
import Controls from './Controls.jsx';
import { useParams } from './useParams.js';

const upTo = (steps, i) => Object.assign({}, ...steps.slice(0, i + 1).map((s) => s.state));

/** Lectura guiada: la figura queda fija y cambia según el párrafo que se está leyendo.
 *  `controls` puede ser una lista o una función de los parámetros, para mostrar solo los que actúan en cada paso. */
export default function Story({ title, steps, controls, tween, children }) {
  const [params, set, go] = useParams(steps[0].state, tween);
  const [on, setOn] = useState(0);
  const root = useRef(null);
  useEffect(() => {
    const els = [...root.current.querySelectorAll('.story-step')];
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = els.indexOf(e.target);
      setOn(i);
      go(upTo(steps, i));
    }), { rootMargin: window.innerWidth <= 860 ? '-66% 0px -33% 0px' : '-45% 0px -54% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []); // eslint-disable-line
  return (
    <figure className="story" ref={root}>
      <figcaption><span className="kicker">Sigue la figura mientras lees</span> {title}</figcaption>
      <div className="story-body">
        <div className="story-text">
          {steps.map((s, i) => (
            <section key={s.title} className={`story-step${i === on ? ' on' : ''}`}>
              <h4><span>{i + 1}</span><div><T>{s.title}</T></div></h4>
              <Prose>{s.body}</Prose>
            </section>
          ))}
        </div>
        <div className="story-stage">
          {children(params, set)}
          <Controls controls={typeof controls === 'function' ? controls(params) : controls} params={params} set={set} />
        </div>
      </div>
    </figure>
  );
}

/** Figura libre: solo controles. */
export function Lab({ title, init, controls, hint, children }) {
  const [params, set] = useParams(init);
  return (
    <figure className="figure lab">
      <figcaption><span className="kicker">Explora</span> {title}</figcaption>
      {children(params, set)}
      <Controls controls={controls} params={params} set={set} />
      {hint && <p className="hint"><T>{hint}</T></p>}
    </figure>
  );
}
