// Código del Web Worker (texto) para que también funcione en la versión de un solo archivo.
export const workerSource = (version) => `
const BASE = "https://cdn.jsdelivr.net/pyodide/v${version}/full/";
let ready;
const SETUP = \`
import os
os.environ["MPLBACKEND"] = "AGG"
\`;
const COLLECT = \`
import sys, io, base64
_imgs = []
if "matplotlib.pyplot" in sys.modules:
    plt = sys.modules["matplotlib.pyplot"]
    for n in plt.get_fignums():
        b = io.BytesIO()
        plt.figure(n).savefig(b, format="png", dpi=110, bbox_inches="tight")
        _imgs.append(base64.b64encode(b.getvalue()).decode())
    plt.close("all")
_imgs
\`;
async function boot() {
  const { loadPyodide } = await import(/* @vite-ignore */ BASE + "pyodide.mjs");
  const py = await loadPyodide({ indexURL: BASE });
  py.runPython(SETUP);
  return py;
}
onmessage = async ({ data: { id, code } }) => {
  let out = "";
  const add = (s) => { if (out.length < 20000) out += s + "\\\\n"; };
  try {
    ready = ready || boot();
    const py = await ready;
    py.setStdout({ batched: add });
    py.setStderr({ batched: add });
    await py.loadPackagesFromImports(code, { messageCallback: () => {} });
    const globals = py.toPy({ __name__: "__main__" });
    postMessage({ id, status: "running" });
    let error = null;
    try { await py.runPythonAsync(code, { globals }); }
    catch (e) { error = String(e.message).split("\\\\n").slice(-6).join("\\\\n"); }
    const proxy = py.runPython(COLLECT);
    const images = proxy.toJs(); proxy.destroy(); globals.destroy();
    postMessage({ id, status: "done", out, images, error });
  } catch (e) {
    ready = undefined;
    postMessage({ id, status: "done", out, images: [], error: "No se pudo cargar Python. Revisa tu conexión a internet. " + e.message });
  }
};
`;
