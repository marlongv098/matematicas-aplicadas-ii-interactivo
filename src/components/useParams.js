import { useCallback, useEffect, useRef, useState } from 'react';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Parámetros de una figura. `go` los lleva a otro estado, animando las claves de `tween`. */
export function useParams(initial, tween = []) {
  const [params, setParams] = useState(initial);
  const now = useRef(initial);
  const raf = useRef(0);
  const put = useCallback((p) => { now.current = p; setParams(p); }, []);
  const set = useCallback((k, v) => { cancelAnimationFrame(raf.current); put({ ...now.current, [k]: v }); }, [put]);
  const go = useCallback((target) => {
    cancelAnimationFrame(raf.current);
    const from = now.current;
    const keys = tween.filter((k) => k in target && target[k] !== from[k]);
    if (!keys.length || still()) { put({ ...from, ...target }); return; }
    const t0 = performance.now();
    const tick = (t) => {
      const u = Math.min(1, Math.max(0, (t - t0) / 800));
      const e = u * u * (3 - 2 * u);
      const p = { ...from, ...target };
      if (u < 1) keys.forEach((k) => { p[k] = from[k] + (target[k] - from[k]) * e; });
      put(p);
      if (u < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [put]); // eslint-disable-line
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return [params, set, go];
}
