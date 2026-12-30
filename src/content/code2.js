// Celdas de Python y retos del capítulo 2.
export const cells2 = {
  '2.1': `import numpy as np

u = np.array([3, 1, 2])
v = np.array([1, -2, 4])

print("u + v   =", u + v)
print("2u - v  =", 2*u - v)
print("u · v   =", u @ v)                 # u * v multiplica componente a componente
print("||u||   =", round(np.linalg.norm(u), 4))
print("dist    =", round(np.linalg.norm(u - v), 4))

cos = (u @ v)/(np.linalg.norm(u)*np.linalg.norm(v))
print("ángulo  =", round(np.degrees(np.arccos(cos)), 2), "grados")
print("|u·v| <= ||u|| ||v|| :", abs(u @ v) <= np.linalg.norm(u)*np.linalg.norm(v))`,

  '2.2.1': `import numpy as np
import matplotlib.pyplot as plt

W = 100                                   # peso (N)
ang = np.radians(np.arange(3, 86))        # mismo ángulo en ambos cables
T = W/(2*np.sin(ang))

plt.figure(figsize=(7, 3.2))
plt.plot(np.degrees(ang), T); plt.axhline(W, ls="--", c="gray")
plt.xlabel("ángulo con la horizontal (°)"); plt.ylabel("tensión (N)"); plt.show()

# Ángulos distintos: sistema de dos ecuaciones
a, b = np.radians([30, 45])
M = np.array([[-np.cos(a), np.cos(b)], [np.sin(a), np.sin(b)]])
print("Tensiones:", np.linalg.solve(M, [0, W]).round(2))`,

  '2.2.2': `import numpy as np
import matplotlib.pyplot as plt

def proyectar(F, d):
    return (F @ d)/(d @ d)*d

F, d = np.array([3.0, 4.0]), np.array([4.0, 1.0])
p = proyectar(F, d)
print("paralela      =", p.round(3))
print("perpendicular =", (F - p).round(3), "  producto con d:", round((F - p) @ d, 10))

t = np.linspace(-0.5, 2, 200)             # distancia de F a cada punto t*d
dist = [np.linalg.norm(F - s*d) for s in t]
plt.figure(figsize=(7, 3))
plt.plot(t, dist); plt.axvline((F @ d)/(d @ d), ls="--", c="gray")
plt.xlabel("t"); plt.ylabel("distancia"); plt.show()`,

  '2.2.3': `import numpy as np

nombres = ["Ana", "Bruno", "Carla", "Diego"]
#             acción drama comedia ciencia
X = np.array([[5, 1, 2, 4],
              [4, 1, 1, 5],
              [1, 5, 4, 1],
              [2, 4, 5, 0]], dtype=float)

U = X/np.linalg.norm(X, axis=1, keepdims=True)   # todos a longitud 1
S = U @ U.T                                      # todas las parejas a la vez
print("Similitud del coseno:"); print(S.round(3))

np.fill_diagonal(S, -1)
for i, n in enumerate(nombres):
    print(f"{n:6s} se parece más a {nombres[S[i].argmax()]}")`,

  '2.2.4': `import numpy as np
import matplotlib.pyplot as plt

coral, azul = np.array([235, 94, 85]), np.array([40, 90, 200])
t = np.linspace(0, 1, 256)[:, None]
fila = (1 - t)*coral + t*azul                     # 256 mezclas
gris = fila @ np.array([0.299, 0.587, 0.114])     # un producto punto por color

img = np.zeros((60, 256, 3))
img[:30] = fila/255
img[30:] = gris[:, None]/255
plt.figure(figsize=(7, 2)); plt.imshow(img, aspect="auto"); plt.axis("off"); plt.show()
print("Punto medio:", fila[128].round(0))`,

  '2.3': `import numpy as np

R = np.array([[0, -1], [1, 0]])        # girar 90°
S = np.array([[1, 1], [0, 1]])         # inclinar
print("S R ="); print(S @ R)
print("R S ="); print(R @ S)
print("¿Conmutan?", np.array_equal(S @ R, R @ S))

A = np.array([[2, -1], [0.5, 1.5]])
print("\\ndet A =", round(np.linalg.det(A), 4))
print("A · A^-1 ="); print((A @ np.linalg.inv(A)).round(10))

P = np.array([[2, -3, -5], [-1, 4, 5], [1, -3, -4]])
print("\\n¿P es idempotente?", np.array_equal(P @ P, P))`,

  '2.4.1': `import numpy as np

A = np.array([[10, 12, 15], [6, 8, 12], [12, 12, 18]], dtype=float)
b = np.array([960, 660, 1080], dtype=float)

print("det A =", round(np.linalg.det(A), 6), "  rango =", np.linalg.matrix_rank(A))
x = np.linalg.solve(A, b)
print("x =", x.round(6)); print("A x =", (A @ x).round(6))

# Con un cuarto producto quedan infinitas soluciones
B = np.column_stack([A, [20, 14, 24]])
print("\\nVariables libres:", B.shape[1] - np.linalg.matrix_rank(B))
for t in [0, 3, 15, 30]:
    y = np.array([30 - t, 30, 20 - 2*t/3, t])
    print(f"t={t:2d}  x={y.round(2)}  cumple: {np.allclose(B @ y, b)}")`,

  '2.4.2': `import numpy as np

A = np.array([[0, 1, 1, 1, 0],
              [1, 0, 1, 0, 0],
              [1, 1, 0, 0, 1],
              [0, 1, 0, 0, 1],
              [0, 0, 1, 1, 0]])
print("salen :", A.sum(axis=1)); print("llegan:", A.sum(axis=0))
print("\\nA² ="); print(A @ A)

n = len(A)
E = sum(np.linalg.matrix_power(A, k) for k in range(1, n))
print("\\n¿Fuertemente conexa?", bool((E > 0).all()))

S = A*A.T                                        # solo relaciones mutuas
clan = np.diag(np.linalg.matrix_power(S, 3)) > 0
print("Personas en algún clan:", np.flatnonzero(clan) + 1)`,

  '2.4.3': `import numpy as np
import matplotlib.pyplot as plt

T = np.array([[0.7, 0.4, 0.2], [0.2, 0.4, 0.3], [0.1, 0.2, 0.5]])
print("Las columnas suman:", T.sum(axis=0))

x = np.array([0.0, 0.0, 1.0])
H = [x]
for _ in range(10):
    x = T @ x; H.append(x)
plt.figure(figsize=(7, 3.2))
plt.plot(H, "o-"); plt.legend(["A", "B", "C"]); plt.xlabel("mes"); plt.show()

# Estado estacionario: (T - I)u = 0 cambiando la última ecuación por suma = 1
M = T - np.eye(3); M[-1] = 1
u = np.linalg.solve(M, [0, 0, 1])
print("u =", u.round(4), "  47u =", (47*u).round(6))`,

  '2.4.4': `import numpy as np
import matplotlib.pyplot as plt

def trasladar(tx, ty): return np.array([[1, 0, tx], [0, 1, ty], [0, 0, 1.0]])
def girar(g):
    c, s = np.cos(np.radians(g)), np.sin(np.radians(g))
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])

casa = np.array([[0, 2, 2, 1, 0, 0], [0, 0, 1.5, 2.5, 1.5, 0], [1]*6], dtype=float)
centro = (1, 1)
plt.figure(figsize=(5, 5))
for g in range(0, 360, 45):
    M = trasladar(4, 0) @ trasladar(*centro) @ girar(g) @ trasladar(-1, -1)
    Q = girar(g) @ M @ casa            # cambia el orden y mira qué ocurre
    plt.plot(Q[0], Q[1])
plt.axis("equal"); plt.show()`,

  '2.4.5': `import numpy as np
import matplotlib.pyplot as plt

L = np.array([[0.5, 2.5, 3], [0.5, 0, 0], [0, 0.25, 0]])
x = np.array([100.0, 0, 0])
H = [x]
for _ in range(10):
    x = L @ x; H.append(x)
H = np.array(H)
plt.figure(figsize=(7, 3.2))
plt.plot(H/H.sum(axis=1, keepdims=True), "o-")
plt.legend(["edad 0", "edad 1", "edad 2"]); plt.xlabel("año"); plt.ylabel("proporción"); plt.show()

val, vec = np.linalg.eig(L)
i = np.argmax(np.abs(val))
v = vec[:, i].real
print("λ dominante =", round(val[i].real, 6)); print("composición =", (v/v.sum()).round(4))`,

  '2.4.6': `import numpy as np
import matplotlib.pyplot as plt

x = np.array([1, 2, 3, 4.0]); y = np.array([2, 5, 4, 7.0])

def ajustar(A, y):
    return np.linalg.solve(A.T @ A, A.T @ y)

recta = np.column_stack([np.ones_like(x), x])
w = ajustar(recta, y)
e = y - recta @ w
print("b, m =", w.round(4)); print("errores:", e.round(3), "  Aᵀe =", (recta.T @ e).round(10))

t = np.linspace(0.5, 4.5, 100)
plt.figure(figsize=(7, 3.4))
plt.plot(x, y, "o"); plt.plot(t, w[0] + w[1]*t)
plt.vlines(x, y, recta @ w, color="C1"); plt.show()`,
};

export const challenges2 = {
  '2.1': {
    title: 'Ángulo entre vectores',
    prompt: 'Implementa `angulo(u, v)`, que devuelve el ángulo en grados. Debe funcionar en cualquier dimensión.',
    starter: `import numpy as np

def angulo(u, v):
    # TODO
    pass`,
    test: `r = angulo(np.array([1, 0]), np.array([1, 1]))
assert r is not None, "La función no devuelve nada"
assert np.isclose(r, 45), f"Esperado 45, obtenido {r}"
assert np.isclose(angulo(np.array([1, 2, 3]), np.array([-1, -2, -3])), 180), "Falla con vectores opuestos (revisa los redondeos con np.clip)"
assert np.isclose(angulo(np.array([1, 0, 0, 0]), np.array([0, 0, 5, 0])), 90), "Perpendiculares: 90"`,
    solution: `import numpy as np

def angulo(u, v):
    c = (u @ v)/(np.linalg.norm(u)*np.linalg.norm(v))
    return np.degrees(np.arccos(np.clip(c, -1, 1)))`,
  },
  '2.2.3': {
    title: 'Un recomendador mínimo',
    prompt: 'Implementa `mas_parecido(X, i)`: dada la matriz `X` (una fila por usuario), devuelve el índice del usuario más parecido al `i` según el coseno, sin contarlo a él mismo.',
    starter: `import numpy as np

def mas_parecido(X, i):
    # TODO
    pass`,
    test: `X = np.array([[4, 1], [3.5, 3], [2, 0.5], [0, 5]])
r = mas_parecido(X, 0)
assert r is not None, "La función no devuelve nada"
assert r == 2, f"El usuario 0 se parece más al 2; obtenido {r}"
assert mas_parecido(X, 3) == 1, "El usuario 3 se parece más al 1"`,
    solution: `import numpy as np

def mas_parecido(X, i):
    U = X/np.linalg.norm(X, axis=1, keepdims=True)
    s = U @ U[i]
    s[i] = -np.inf
    return int(np.argmax(s))`,
  },
  '2.3': {
    title: 'El producto, desde cero',
    prompt: 'Implementa `producto(A, B)` con listas y ciclos, sin NumPy. Si los tamaños no encajan, lanza `ValueError`.',
    starter: `def producto(A, B):
    # TODO
    pass`,
    test: `r = producto([[4, 2, 1], [3, 0, 5]], [[2, 3], [1, 4], [6, 2]])
assert r is not None, "La función no devuelve nada"
assert r == [[16, 22], [36, 19]], f"Esperado [[16, 22], [36, 19]], obtenido {r}"
try:
    producto([[1, 2]], [[1, 2]])
    raise AssertionError("Debe lanzar ValueError si los tamaños no encajan")
except ValueError:
    pass`,
    solution: `def producto(A, B):
    if len(A[0]) != len(B):
        raise ValueError("tamaños incompatibles")
    return [[sum(A[i][k]*B[k][j] for k in range(len(B)))
             for j in range(len(B[0]))] for i in range(len(A))]`,
  },
  '2.4.1': {
    title: 'Clasificar un sistema',
    prompt: 'Implementa `clasificar(A, b)`, que devuelve `"unica"`, `"ninguna"` o `"infinitas"` comparando rangos.',
    starter: `import numpy as np

def clasificar(A, b):
    # TODO
    pass`,
    test: `r = clasificar(np.array([[1, 2], [3, 1]]), np.array([8, 9]))
assert r is not None, "La función no devuelve nada"
assert r == "unica", f"Esperado 'unica', obtenido {r!r}"
M = np.array([[1, 1], [2, 2]])
assert clasificar(M, np.array([4, 9])) == "ninguna", "Rectas paralelas: ninguna"
assert clasificar(M, np.array([4, 8])) == "infinitas", "La misma recta: infinitas"`,
    solution: `import numpy as np

def clasificar(A, b):
    r = np.linalg.matrix_rank(A)
    ra = np.linalg.matrix_rank(np.column_stack([A, b]))
    if ra > r:
        return "ninguna"
    return "unica" if r == A.shape[1] else "infinitas"`,
  },
  '2.4.2': {
    title: '¿En cuántos pasos se llega?',
    prompt: 'Implementa `distancia(A, i, j)`: el menor número de pasos para ir de `i` a `j` (índices desde 0), o `None` si es imposible. Usa potencias de `A`.',
    starter: `import numpy as np

def distancia(A, i, j):
    # TODO
    return -1`,
    test: `A = np.array([[0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1], [0, 0, 0, 0]])
assert distancia(A, 0, 3) == 3, f"De 0 a 3 hay 3 pasos; obtenido {distancia(A, 0, 3)}"
assert distancia(A, 0, 1) == 1, "De 0 a 1 hay un paso"
assert distancia(A, 3, 0) is None, "De 3 a 0 no se puede llegar"`,
    solution: `import numpy as np

def distancia(A, i, j):
    P = np.eye(len(A), dtype=int)
    for k in range(1, len(A) + 1):
        P = P @ A
        if P[i, j] > 0:
            return k
    return None`,
  },
  '2.4.3': {
    title: 'Estado estacionario',
    prompt: 'Implementa `estacionario(T)` para una matriz regular cuyas columnas suman 1.',
    starter: `import numpy as np

def estacionario(T):
    # TODO
    pass`,
    test: `T = np.array([[0.9, 0.6], [0.1, 0.4]])
u = estacionario(T)
assert u is not None, "La función no devuelve nada"
assert np.isclose(np.sum(u), 1), "Las probabilidades deben sumar 1"
assert np.allclose(u, [6/7, 1/7], atol=1e-6), f"Esperado {[6/7, 1/7]}, obtenido {u}"`,
    solution: `import numpy as np

def estacionario(T):
    n = len(T)
    M = T - np.eye(n)
    M[-1] = 1
    b = np.zeros(n); b[-1] = 1
    return np.linalg.solve(M, b)`,
  },
  '2.4.6': {
    title: 'Ajustar un polinomio',
    prompt: 'Implementa `ajuste(x, y, g)`, que devuelve los coeficientes `[c0, c1, ..., cg]` del polinomio de grado `g` de mínimos cuadrados.',
    starter: `import numpy as np

def ajuste(x, y, g):
    # TODO: construye A con las columnas 1, x, x², ...
    pass`,
    test: `x = np.array([1, 2, 3, 4.0])
c = ajuste(x, np.array([2, 5, 4, 7.0]), 1)
assert c is not None, "La función no devuelve nada"
assert np.allclose(c, [1, 1.4]), f"Esperado [1, 1.4], obtenido {c}"
assert np.allclose(ajuste(x, 2 - x + 3*x**2, 2), [2, -1, 3], atol=1e-6), "Falla con una parábola exacta"`,
    solution: `import numpy as np

def ajuste(x, y, g):
    A = np.column_stack([x**k for k in range(g + 1)])
    return np.linalg.solve(A.T @ A, A.T @ y)`,
  },
};
