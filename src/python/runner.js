import { workerSource } from './worker-source.js';

let worker = null;
let seq = 0;
const pending = new Map();

function get() {
  if (!worker) {
    const src = workerSource(__PYODIDE_VERSION__);
    // Abierto como archivo local (file://) los navegadores rechazan los workers blob:
    const url = window.location.protocol === 'file:'
      ? `data:text/javascript;charset=utf-8,${encodeURIComponent(src)}`
      : URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    worker = new Worker(url, { type: 'module' });
    worker.onmessage = ({ data }) => {
      const job = pending.get(data.id);
      if (!job) return;
      if (data.status === 'running') job.onStatus('Ejecutando…');
      else { pending.delete(data.id); job.resolve(data); }
    };
    worker.onerror = () => stopPython('No se pudo iniciar Python en este navegador.');
  }
  return worker;
}

export function runPython(code, onStatus) {
  const id = ++seq;
  onStatus('Cargando Python (la primera vez tarda)…');
  return new Promise((resolve) => {
    pending.set(id, { resolve, onStatus });
    get().postMessage({ id, code });
  });
}

/** Detiene ciclos infinitos: mata el worker y libera las ejecuciones pendientes. */
export function stopPython(reason) {
  worker?.terminate();
  worker = null;
  pending.forEach((job) => job.resolve({ out: '', images: [], error: typeof reason === 'string' ? reason : 'Ejecución detenida.' }));
  pending.clear();
}
