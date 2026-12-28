"""Ejecuta todas las celdas y retos: la solución debe pasar y la plantilla debe fallar."""
import contextlib, io, json, sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

data = json.load(open(".python-dump/code.json", encoding="utf-8"))
fails = []

def run(src):
    with contextlib.redirect_stdout(io.StringIO()):
        exec(src, {"__name__": "__main__"})
    plt.close("all")

for key, src in data["cells"].items():
    try:
        run(src)
    except Exception as e:
        fails.append(f"celda {key}: {e!r}")

for key, c in data["challenges"].items():
    try:
        run(c["solution"] + "\n" + c["test"])
    except Exception as e:
        fails.append(f"solución {key}: {e!r}")
    try:
        run(c["starter"] + "\n" + c["test"])
        fails.append(f"plantilla {key} pasa la prueba sin resolver")
    except Exception:
        pass

print("\n".join(fails) or f"OK: {len(data['cells'])} celdas, {len(data['challenges'])} retos")
sys.exit(1 if fails else 0)
