// Celdas de Python y retos del capítulo 3.
export const cells3 = {
  '3.1': `import numpy as np
import matplotlib.pyplot as plt

k = 1                                     # prueba 1, 0 y -1
g = np.linspace(-3, 3, 400)
fig, ax = plt.subplots(1, 2, figsize=(9, 4))

X, Y = np.meshgrid(g, g)                  # cortes horizontales
for z in [0, 0.5, 1, 1.5]:
    F = X**2 + Y**2 - 2*z**2 - k
    if F.min() < 0:
        ax[0].contour(X, Y, F, [0])
ax[0].set_title("trazas z = c"); ax[0].set_aspect("equal")

for y in [0, 0.5, 1, 1.5]:                # cortes verticales (Y hace de z)
    ax[1].contour(X, Y, X**2 + y**2 - 2*Y**2 - k, [0])
ax[1].set_title("trazas y = c"); ax[1].set_aspect("equal")
plt.show()`,

  '3.2.1': `import numpy as np
import matplotlib.pyplot as plt

R, d = 1.5, 0.45                          # radio y profundidad (m)
p = R**2/(4*d)
print(f"foco a {p:.3f} m del fondo")

plt.figure(figsize=(6, 5))
x = np.linspace(-R, R, 200); plt.plot(x, x**2/(4*p), "k", lw=2)
for x0 in np.linspace(-1.4, 1.4, 9):
    z0 = x0**2/(4*p)
    n = np.array([-x0/(2*p), 1]); n /= np.linalg.norm(n)     # normal
    v = np.array([0, -1.0])                                  # rayo que baja
    s = v - 2*(v @ n)*n                                      # reflexión
    t = 1.8
    plt.plot([x0, x0, x0 + t*s[0]], [2, z0, z0 + t*s[1]], "C1", lw=0.8)
    if abs(x0) > 1e-9:
        print(f"x0={x0:5.2f}  cruza el eje en z = {z0 - x0*s[1]/s[0]:.6f}")
plt.plot(0, p, "o"); plt.axis("equal"); plt.show()`,

  '3.2.2': `import numpy as np
import matplotlib.pyplot as plt

R, H, giro = 1.5, 1.7, 100                # cambia el giro (grados)
ax = plt.figure(figsize=(5, 5)).add_subplot(projection="3d")
for a in np.linspace(0, 2*np.pi, 40, endpoint=False):
    b = a + np.radians(giro)
    ax.plot([R*np.cos(a), R*np.cos(b)], [R*np.sin(a), R*np.sin(b)], [-H, H], "C0", lw=0.9)
plt.show()

cintura = R*np.cos(np.radians(giro/2))
c = H/np.tan(np.radians(giro/2))
s = np.linspace(-1, 1, 5)                 # puntos de un hilo
x = (1 - s)/2*R + (1 + s)/2*R*np.cos(np.radians(giro))
y = (1 + s)/2*R*np.sin(np.radians(giro))
print("¿cumple la ecuación?", np.allclose((x**2 + y**2)/cintura**2 - (s*H)**2/c**2, 1))`,

  '3.2.3': `import numpy as np

a, b, c = 5, 3, 3                         # semiejes (µm)
rng = np.random.default_rng(0)
N = 1_000_000                             # lanzar puntos en la caja 2a x 2b x 2c
P = rng.uniform(-1, 1, (N, 3))*[a, b, c]
dentro = np.sum((P/[a, b, c])**2, axis=1) <= 1

print(f"volumen estimado: {dentro.mean()*8*a*b*c:.2f} µm³")
print(f"fórmula 4/3 π abc: {4/3*np.pi*a*b*c:.2f} µm³")
print(f"radio equivalente: {(a*b*c)**(1/3):.3f} µm")`,

  '3.2.4': `import numpy as np
import matplotlib.pyplot as plt

z = lambda x, y: 5 + 0.08*x*y             # techo de 10 m x 10 m
g = np.linspace(-5, 5, 40)
X, Y = np.meshgrid(g, g)
ax = plt.figure(figsize=(6, 4)).add_subplot(projection="3d")
ax.plot_wireframe(X, Y, z(X, Y), rstride=3, cstride=3); ax.set_zlim(0, 8); plt.show()

n = 1000; h = 10/n
m = -5 + h*(np.arange(n) + 0.5)
MX, MY = np.meshgrid(m, m)
print(f"volumen: {z(MX, MY).sum()*h*h:.3f} m³")
print(f"área del techo: {np.sqrt(1 + (0.08*MY)**2 + (0.08*MX)**2).sum()*h*h:.2f} m²  (planta: 100 m²)")`,

  '3.2.5': `import numpy as np

est = np.array([[-30, 0], [30, 0], [0, 40.0]])      # estaciones (km)
real = np.array([12.0, 25.0])
v = 0.3                                             # km por microsegundo
rng = np.random.default_rng(3)
t = np.linalg.norm(est - real, axis=1)/v + rng.normal(0, 0.05, 3)
dif = v*(t[1:] - t[0])                              # solo diferencias medidas

def residuo(p):
    d = np.linalg.norm(est - p, axis=1)
    return d[1:] - d[0] - dif

p = np.array([1.0, 10.0])
for k in range(8):                                  # método de Newton
    u = (p - est)/np.linalg.norm(p - est, axis=1)[:, None]
    J = u[1:] - u[0]                                # gradientes de cada diferencia
    p = p - np.linalg.solve(J, residuo(p))
print("posición estimada:", p.round(3), "  real:", real)
print(f"error: {1000*np.linalg.norm(p - real):.0f} m")`,

  '3.3': `import numpy as np
import matplotlib.pyplot as plt

f = lambda x, y: 3 - x**2/2 - y**2/4      # cambia la función

def gradiente(f, x, y, h=1e-5):
    return np.array([(f(x + h, y) - f(x - h, y))/(2*h), (f(x, y + h) - f(x, y - h))/(2*h)])

print("∇f(1, 1) =", gradiente(f, 1, 1).round(6))

g = np.linspace(-2, 2, 200); X, Y = np.meshgrid(g, g)
q = np.linspace(-1.8, 1.8, 10); QX, QY = np.meshgrid(q, q)
plt.figure(figsize=(5, 5))
plt.contour(X, Y, f(X, Y), 12)
plt.quiver(QX, QY, *gradiente(f, QX, QY)); plt.axis("equal"); plt.show()`,

  '3.4.1': `import numpy as np

# Periodo de un péndulo: g = 4π²L/T²
L, dL, T, dT = 1.000, 0.002, 2.01, 0.01
g = 4*np.pi**2*L/T**2
maximo = g*(dL/L + 2*dT/T)
tipico = g*np.hypot(dL/L, 2*dT/T)
print(f"g = {g:.3f}   error máximo ±{maximo:.3f}   error típico ±{tipico:.3f}")

rng = np.random.default_rng(1)            # simular 100 000 mediciones
s = 4*np.pi**2*rng.normal(L, dL, 100_000)/rng.normal(T, dT, 100_000)**2
print(f"simulación: media {s.mean():.3f}, desviación {s.std():.3f}")`,

  '3.4.2': `import numpy as np
import matplotlib.pyplot as plt

T = lambda x, y: 20 + 60*np.exp(-x**2/4 - y**2/1.8)
Tx = lambda x, y: -x/2*(T(x, y) - 20)
Ty = lambda x, y: -y/0.9*(T(x, y) - 20)

t = np.linspace(0, 2*np.pi, 2001)
x, y = 2.2*np.cos(t) + 0.3, 1.3*np.sin(t) + 0.35
vx, vy = -2.2*np.sin(t), 1.3*np.cos(t)

cadena = Tx(x, y)*vx + Ty(x, y)*vy        # regla de la cadena
directa = np.gradient(T(x, y), t)         # derivar lo que registró el sensor
print("diferencia máxima:", np.abs(cadena - directa)[1:-1].max().round(4))
plt.figure(figsize=(7, 3))
plt.plot(t, directa, lw=4, alpha=0.4, label="sensor"); plt.plot(t, cadena, "--", label="∇T · v")
plt.legend(); plt.xlabel("t"); plt.show()`,

  '3.4.3': `import numpy as np
import matplotlib.pyplot as plt

n = 41                                    # placa con un borde caliente
T = np.zeros((n, n)); T[-1, :] = 100
for _ in range(4000):                     # cada punto toma el promedio de sus vecinos
    T[1:-1, 1:-1] = (T[2:, 1:-1] + T[:-2, 1:-1] + T[1:-1, 2:] + T[1:-1, :-2])/4

gy, gx = np.gradient(T)
plt.figure(figsize=(5, 5))
plt.contour(T, 12)
s = slice(3, -3, 4); i = np.arange(n)[s]
plt.quiver(i, i, -gx[s, s], -gy[s, s]); plt.axis("equal"); plt.show()
print("temperatura en el centro:", T[n//2, n//2].round(2))`,

  '3.4.4': `import numpy as np

def clasificar(H):
    # H: matriz de segundas derivadas
    D = np.linalg.det(H)
    if abs(D) < 1e-9: return "el criterio no decide"
    if D < 0: return "silla"
    return "mínimo" if H[0, 0] > 0 else "máximo"

# G = 50x + 60y - x² - xy - 2y²
H = np.array([[-2, -1], [-1, -4]])
p = np.linalg.solve(H, [-50, -60])        # gradiente = 0
G = lambda x, y: 50*x + 60*y - x**2 - x*y - 2*y**2
print("punto crítico:", p, "->", clasificar(H), " G =", G(*p))
print("curvaturas principales:", np.linalg.eigvalsh(H).round(3))

print("x² + 4xy + y²:", clasificar(np.array([[2, 4], [4, 2]])))`,

  '3.4.5': `import numpy as np
import matplotlib.pyplot as plt

# Máximo de f = xy con x + 2y = B
for B in [8, 9]:
    x = np.linspace(0, B, 100001); y = (B - x)/2
    i = np.argmax(x*y)
    print(f"B={B}: x={x[i]:.3f}  y={y[i]:.3f}  f={x[i]*y[i]:.4f}   λ = y = {y[i]:.3f}")

g = np.linspace(0, 9, 200); X, Y = np.meshgrid(g, g/2)
plt.figure(figsize=(6, 3.6))
plt.contour(X, Y, X*Y, [2, 4, 6, 8, 10, 12]); plt.plot([0, 8], [4, 0], "C1")
plt.plot(4, 2, "o"); plt.xlabel("x"); plt.ylabel("y"); plt.show()`,

  '3.4.6': `import numpy as np
import matplotlib.pyplot as plt

# Entrenar una recta y = b + m x por descenso de gradiente
x = np.array([1, 2, 3, 4.0]); y = np.array([2, 5, 4, 7.0])
A = np.column_stack([np.ones_like(x), x])
w, eta, E = np.zeros(2), 0.02, []         # prueba eta = 0.04
for _ in range(600):
    e = y - A @ w
    E.append(e @ e)
    w = w + eta*2*A.T @ e                 # w - eta * gradiente
print("descenso:", w.round(4), "   exacta: [1, 1.4]")
m = 2*np.linalg.eigvalsh(A.T @ A).max()
print(f"límite de estabilidad: eta < {2/m:.4f}")
plt.figure(figsize=(7, 3)); plt.semilogy(E); plt.xlabel("paso"); plt.ylabel("error"); plt.show()`,
};

export const challenges3 = {
  '3.1': {
    title: 'Reconocer una cuádrica',
    prompt: 'Implementa `tipo(a, b, c, k)` para $ax^2+by^2+cz^2=k$, con $a,b,c$ distintos de cero. Devuelve `"elipsoide"`, `"una hoja"`, `"dos hojas"`, `"cono"` o `"nada"` (si no hay superficie).',
    starter: `def tipo(a, b, c, k):
    # TODO
    pass`,
    test: `r = tipo(1, 1, 1, 4)
assert r is not None, "La función no devuelve nada"
assert r == "elipsoide", f"Esperado 'elipsoide', obtenido {r!r}"
assert tipo(1, 1, -2, 1) == "una hoja", "x² + y² - 2z² = 1 tiene una hoja"
assert tipo(1, 1, -2, -1) == "dos hojas", "x² + y² - 2z² = -1 tiene dos hojas"
assert tipo(-1, -1, 2, 1) == "dos hojas", "Es la misma superficie anterior, multiplicada por -1"
assert tipo(1, 1, -2, 0) == "cono" and tipo(-1, -2, -3, -6) == "elipsoide", "Revisa k = 0 y los signos invertidos"
assert tipo(1, 2, 3, -1) == "nada", "Una suma de cuadrados no puede ser negativa"`,
    solution: `def tipo(a, b, c, k):
    if k == 0:
        return "nada" if (a > 0) == (b > 0) == (c > 0) else "cono"
    positivos = sum(q/k > 0 for q in (a, b, c))
    return {3: "elipsoide", 2: "una hoja", 1: "dos hojas", 0: "nada"}[positivos]`,
  },
  '3.3': {
    title: 'Gradiente en cualquier dimensión',
    prompt: 'Implementa `gradiente(f, p, h=1e-5)` con diferencias centradas. `f` recibe un arreglo de cualquier tamaño.',
    starter: `import numpy as np

def gradiente(f, p, h=1e-5):
    # TODO
    pass`,
    test: `g = gradiente(lambda p: 4*p[0]**2 + p[1]**2, np.array([1.0, 2.0]))
assert g is not None, "La función no devuelve nada"
assert np.allclose(g, [8, 4], atol=1e-4), f"Esperado [8, 4], obtenido {g}"
q = np.array([1.0, 2.0, 3.0, 4.0])
assert np.allclose(gradiente(lambda p: np.sum(p**2), q), 2*q, atol=1e-4), "Debe servir con 4 variables"
assert np.array_equal(q, [1, 2, 3, 4]), "No modifiques el punto original: usa copias"`,
    solution: `import numpy as np

def gradiente(f, p, h=1e-5):
    g = np.zeros(len(p))
    for i in range(len(p)):
        e = np.zeros(len(p)); e[i] = h
        g[i] = (f(p + e) - f(p - e))/(2*h)
    return g`,
  },
  '3.4.1': {
    title: 'Propagar errores',
    prompt: 'Implementa `error_maximo(f, p, dp)`: el error máximo de `f` en el punto `p`, dados los errores `dp` de cada dato, usando diferenciales.',
    starter: `import numpy as np

def error_maximo(f, p, dp):
    # TODO
    pass`,
    test: `V = lambda q: np.pi*q[0]**2*q[1]
e = error_maximo(V, np.array([10.0, 20.0]), np.array([0.1, 0.2]))
assert e is not None, "La función no devuelve nada"
assert np.isclose(e, 60*np.pi, rtol=1e-3), f"Esperado {60*np.pi:.3f}, obtenido {e}"
assert np.isclose(error_maximo(lambda q: q[0] - q[1], np.array([5.0, 3.0]), np.array([0.1, 0.1])), 0.2, rtol=1e-3), "Usa valores absolutos: en una resta los errores también se suman"`,
    solution: `import numpy as np

def error_maximo(f, p, dp, h=1e-5):
    total = 0
    for i in range(len(p)):
        e = np.zeros(len(p)); e[i] = h
        total += abs((f(p + e) - f(p - e))/(2*h))*dp[i]
    return total`,
  },
  '3.4.6': {
    title: 'Descenso por gradiente',
    prompt: 'Implementa `descender(grad, x0, eta, tol=1e-8, max_pasos=10000)`. Se detiene cuando la norma del gradiente es menor que `tol` y devuelve el punto y la cantidad de pasos.',
    starter: `import numpy as np

def descender(grad, x0, eta, tol=1e-8, max_pasos=10000):
    # TODO
    pass`,
    test: `g = lambda p: np.array([8*p[0], 2*p[1]])
r = descender(g, np.array([1.0, 2.0]), 0.1)
assert r is not None, "La función no devuelve nada"
x, n = r
assert np.allclose(x, 0, atol=1e-6), f"Debe llegar a (0, 0); obtenido {x}"
assert 0 < n < 200, f"Con eta = 0.1 bastan unos 90 pasos; usaste {n}. ¿Te detienes al alcanzar la tolerancia?"
x, n = descender(g, np.array([0.0, 0.0]), 0.1)
assert n == 0, "Si ya está en el mínimo, no hacen falta pasos"`,
    solution: `import numpy as np

def descender(grad, x0, eta, tol=1e-8, max_pasos=10000):
    x = np.array(x0, dtype=float)
    for k in range(max_pasos):
        g = grad(x)
        if np.linalg.norm(g) < tol:
            return x, k
        x = x - eta*g
    return x, max_pasos`,
  },
};
