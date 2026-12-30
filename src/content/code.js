import { cells1b } from './code1b.js';
import { cells3, challenges3 } from './code3.js';
import { cells2, challenges2 } from './code2.js';
// Celdas de Python ejecutables y retos de programación por sección.
export const cells = {
  '1.1': `import numpy as np
import matplotlib.pyplot as plt

f = lambda t: 5*np.sin(np.pi*t/12)        # potencia de un panel (kW)
t = np.linspace(0, 12, 400)
dt = t[1] - t[0]
E = np.concatenate([[0], np.cumsum((f(t[1:]) + f(t[:-1]))/2)*dt])   # F(x)
dE = np.gradient(E, t)                     # F'(x)

fig, ax = plt.subplots(1, 2, figsize=(9, 3.2))
ax[0].plot(t, E); ax[0].set_title("Energía acumulada F(t)")
ax[1].plot(t, f(t), label="f"); ax[1].plot(t, dE, "--", label="F'")
ax[1].legend(); plt.tight_layout(); plt.show()
print(f"Energía del día: {E[-1]:.4f} kWh   exacta: {120/np.pi:.4f}")`,

  '1.2': `import numpy as np

f = np.exp
a, b, exacta = 0, 1, np.e - 1

def reglas(n):
    h = (b - a)/n
    x = np.linspace(a, b, n + 1)
    M = h*np.sum(f(x[:-1] + h/2))
    T = h*(np.sum(f(x)) - (f(a) + f(b))/2)
    S = h/3*(f(a) + f(b) + 4*np.sum(f(x[1:-1:2])) + 2*np.sum(f(x[2:-1:2])))
    return M, T, S

print(" n     error M     error T     error S")
for n in [2, 4, 8, 16, 32]:
    print(f"{n:3d}", *(f"{abs(v - exacta):11.2e}" for v in reglas(n)))`,

  '1.2.1': `import numpy as np
import matplotlib.pyplot as plt

def punto_medio(f, a, b, n):
    h = (b - a)/n
    m = a + h*(np.arange(n) + 0.5)
    return h*np.sum(f(m)), m, h

f = lambda x: x**2
I, m, h = punto_medio(f, 0, 1, 10)
x = np.linspace(0, 1, 200)
plt.figure(figsize=(7, 3.2))
plt.bar(m, f(m), width=h, alpha=0.4, edgecolor="k")
plt.plot(x, f(x)); plt.plot(m, f(m), "o"); plt.show()
print(f"M_10 = {I:.6f}   error = {abs(I - 1/3):.2e}")`,

  '1.2.2': `import numpy as np
import matplotlib.pyplot as plt

def trapecio(f, a, b, n):
    x = np.linspace(a, b, n + 1)
    y = f(x)
    return (b - a)/n*(y.sum() - (y[0] + y[-1])/2), x, y

f = lambda x: x**2
I, xn, yn = trapecio(f, 0, 1, 4)
x = np.linspace(0, 1, 200)
plt.figure(figsize=(7, 3.2))
plt.fill_between(xn, yn, alpha=0.4); plt.plot(x, f(x)); plt.plot(xn, yn, "o-"); plt.show()
print(f"T_4 = {I:.6f}   error = {abs(I - 1/3):.2e}")`,

  '1.2.3': `import numpy as np

def simpson(f, a, b, n):
    if n % 2:
        raise ValueError("n debe ser par")
    y = f(np.linspace(a, b, n + 1))
    return (b - a)/(3*n)*(y[0] + y[-1] + 4*y[1:-1:2].sum() + 2*y[2:-1:2].sum())

g = lambda x: np.exp(-x**2/2)/np.sqrt(2*np.pi)   # normal estándar
for n in [2, 4, 8, 16]:
    print(f"n={n:2d}  P(-1<Z<1) ≈ {simpson(g, -1, 1, n):.8f}")`,

  '1.3.1': `import numpy as np
import matplotlib.pyplot as plt

oferta  = lambda q: 10 + 0.5*q
demanda = lambda q: 40 - q
q_eq = 30/1.5
q = np.linspace(0, q_eq, 200)
plt.figure(figsize=(7, 3.2))
plt.plot(q, demanda(q), label="demanda"); plt.plot(q, oferta(q), label="oferta")
plt.fill_between(q, demanda(q), oferta(q), alpha=0.3); plt.legend(); plt.show()

h = q[1] - q[0]
d = demanda(q) - oferta(q)
print("Área entre curvas:", round(h*(d.sum() - (d[0] + d[-1])/2), 4))`,

  '1.4': `import numpy as np
import matplotlib.pyplot as plt

f = lambda t, y: y*(1 - y/10)              # cambia esta ecuación
T, Y = np.meshgrid(np.linspace(0, 8, 20), np.linspace(0, 14, 18))
M = f(T, Y)
N = np.hypot(1, M)
plt.figure(figsize=(7, 3.6))
plt.quiver(T, Y, 1/N, M/N, angles="xy")
plt.xlabel("t"); plt.ylabel("y"); plt.show()`,

  '1.6.1': `import numpy as np
import matplotlib.pyplot as plt

k, Ta = 0.3, 22
t = np.linspace(0, 20, 200)
for T0 in [90, 60, 10]:
    plt.plot(t, Ta + (T0 - Ta)*np.exp(-k*t), label=f"T0 = {T0}")
plt.axhline(Ta, ls="--", c="gray"); plt.legend(); plt.xlabel("min"); plt.ylabel("°C"); plt.show()`,

  '1.6.2': `import numpy as np
import matplotlib.pyplot as plt

V, q = 100, 5                                  # litros, L/min
c_in = lambda t: 2 + np.sin(t/5)               # entrada variable (g/L)
t = np.linspace(0, 120, 2400)
h = t[1] - t[0]
x = np.zeros_like(t)
for i in range(len(t) - 1):
    x[i+1] = x[i] + h*(q*c_in(t[i]) - q/V*x[i])
plt.figure(figsize=(7, 3.2))
plt.plot(t, x/V, label="salida"); plt.plot(t, c_in(t), "--", label="entrada")
plt.legend(); plt.xlabel("min"); plt.ylabel("g/L"); plt.show()`,

  '1.5': `import numpy as np

def resolver(paso, f, y0, tf, n):
    t, y, h = 0.0, y0, tf/n
    for _ in range(n):
        y = paso(f, t, y, h); t += h
    return y

def euler(f, t, y, h):
    return y + h*f(t, y)

def rk4(f, t, y, h):
    k1 = f(t, y);             k2 = f(t + h/2, y + h/2*k1)
    k3 = f(t + h/2, y + h/2*k2); k4 = f(t + h, y + h*k3)
    return y + h/6*(k1 + 2*k2 + 2*k3 + k4)

f, exacta = lambda t, y: y, np.e
for n in [5, 10, 20, 40]:
    print(f"n={n:3d}  Euler {abs(resolver(euler, f, 1, 1, n)-exacta):.2e}   RK4 {abs(resolver(rk4, f, 1, 1, n)-exacta):.2e}")`,

  '1.5.1': `import numpy as np
import matplotlib.pyplot as plt

def euler(f, x0, t0, tmax, n):
    t = np.linspace(t0, tmax, n + 1)
    x = np.zeros(n + 1); x[0] = x0
    h = (tmax - t0)/n
    for i in range(n):
        x[i+1] = x[i] + h*f(t[i], x[i])
    return t, x

f = lambda t, x: -0.71*(x - 70)          # enfriamiento (°F)
t, x = euler(f, 98.6, 0, 5, 10)
s = np.linspace(0, 5, 200)
plt.figure(figsize=(7, 3.2))
plt.plot(s, 28.6*np.exp(-0.71*s) + 70, label="exacta"); plt.plot(t, x, "o-", label="Euler")
plt.legend(); plt.show()
print(f"Error en t=5: {abs(x[-1] - (28.6*np.exp(-0.71*5) + 70)):.4f}")`,

  '1.5.2': `import numpy as np
import matplotlib.pyplot as plt

def rk4(f, y0, t):
    y = np.zeros((len(t), len(y0))); y[0] = y0
    for i in range(len(t) - 1):
        h = t[i+1] - t[i]
        k1 = f(t[i], y[i]);             k2 = f(t[i] + h/2, y[i] + h/2*k1)
        k3 = f(t[i] + h/2, y[i] + h/2*k2); k4 = f(t[i] + h, y[i] + h*k3)
        y[i+1] = y[i] + h/6*(k1 + 2*k2 + 2*k3 + k4)
    return y

def sir(t, u, beta=0.5, gamma=0.2):
    S, I, R = u
    return np.array([-beta*S*I, beta*S*I - gamma*I, gamma*I])

t = np.linspace(0, 60, 601)
u = rk4(sir, [0.99, 0.01, 0.0], t)
plt.figure(figsize=(7, 3.2))
plt.plot(t, u); plt.legend(["S", "I", "R"]); plt.xlabel("días"); plt.show()
print(f"Pico de infectados: {u[:,1].max():.3f}")`,

  '1.6.4': `import numpy as np
import matplotlib.pyplot as plt

r, K, P0 = 0.4, 500, 20
t = np.linspace(0, 25, 300)
plt.figure(figsize=(7, 3.2))
for E in [0, 0.1, 0.2, 0.3]:             # cosecha proporcional: se extrae E*P
    re = r - E; Ke = K*re/r
    plt.plot(t, Ke/(1 + (Ke/P0 - 1)*np.exp(-re*t)), label=f"E={E}")
plt.legend(); plt.xlabel("t"); plt.ylabel("población"); plt.show()`,
  ...cells1b,
  ...cells2,
  ...cells3,
};

export const challenges = {
  '1.1': {
    title: 'Función acumulada',
    prompt: 'Completa `acumulada(y, h)`: dado un arreglo de tasas `y` medidas cada `h`, devuelve el total acumulado en cada instante (inicia en 0, usando trapecios).',
    starter: `import numpy as np

def acumulada(y, h):
    # TODO
    pass`,
    test: `r = acumulada(np.array([0.0, 2.0, 4.0]), 1.0)
assert r is not None, "La función no devuelve nada"
assert np.allclose(r, [0, 1, 4]), f"Esperado [0, 1, 4], obtenido {r}"`,
    solution: `import numpy as np

def acumulada(y, h):
    areas = (y[1:] + y[:-1])/2*h
    return np.concatenate([[0], np.cumsum(areas)])`,
  },
  '1.2.1': {
    title: 'Punto medio sin ciclos',
    prompt: 'Implementa `punto_medio(f, a, b, n)` con operaciones vectorizadas.',
    starter: `import numpy as np

def punto_medio(f, a, b, n):
    # TODO
    pass`,
    test: `v = punto_medio(lambda x: 3*x + 1, 0, 2, 4)
assert v is not None, "La función no devuelve nada"
assert np.isclose(v, 8), f"Para una recta debe ser exacto (8); obtenido {v}"
assert np.isclose(punto_medio(lambda x: x**2, 0, 1, 2), 0.3125), "Revisa los puntos medios"`,
    solution: `import numpy as np

def punto_medio(f, a, b, n):
    h = (b - a)/n
    m = a + h*(np.arange(n) + 0.5)
    return h*np.sum(f(m))`,
  },
  '1.2.2': {
    title: 'Trapecio con datos irregulares',
    prompt: 'Los sensores no siempre miden a intervalos iguales. Implementa `trapecio_datos(t, y)`.',
    starter: `import numpy as np

def trapecio_datos(t, y):
    # TODO
    pass`,
    test: `v = trapecio_datos(np.array([0., 1., 3.]), np.array([0., 2., 6.]))
assert v is not None, "La función no devuelve nada"
assert np.isclose(v, 9), f"Esperado 9, obtenido {v}"`,
    solution: `import numpy as np

def trapecio_datos(t, y):
    return np.sum(np.diff(t)*(y[1:] + y[:-1])/2)`,
  },
  '1.2.3': {
    title: 'Simpson adaptado a tolerancia',
    prompt: 'Implementa `hasta_tolerancia(f, a, b, tol)`: duplica `n` (desde 2) hasta que dos aproximaciones consecutivas difieran menos que `tol`.',
    starter: `import numpy as np

def simpson(f, a, b, n):
    y = f(np.linspace(a, b, n + 1))
    return (b - a)/(3*n)*(y[0] + y[-1] + 4*y[1:-1:2].sum() + 2*y[2:-1:2].sum())

def hasta_tolerancia(f, a, b, tol):
    # TODO
    pass`,
    test: `v = hasta_tolerancia(np.sin, 0, np.pi, 1e-8)
assert v is not None, "La función no devuelve nada"
assert abs(v - 2) < 1e-7, f"Error demasiado grande: {abs(v - 2)}"`,
    solution: `import numpy as np

def simpson(f, a, b, n):
    y = f(np.linspace(a, b, n + 1))
    return (b - a)/(3*n)*(y[0] + y[-1] + 4*y[1:-1:2].sum() + 2*y[2:-1:2].sum())

def hasta_tolerancia(f, a, b, tol):
    n, anterior = 2, simpson(f, a, b, 2)
    while True:
        n *= 2
        actual = simpson(f, a, b, n)
        if abs(actual - anterior) < tol:
            return actual
        anterior = actual`,
  },
  '1.3.2': {
    title: 'Valor promedio',
    prompt: 'Implementa `promedio(f, a, b)` usando una regla numérica con muchos subintervalos.',
    starter: `import numpy as np

def promedio(f, a, b):
    # TODO
    pass`,
    test: `v = promedio(lambda x: x**2, 0, 3)
assert v is not None, "La función no devuelve nada"
assert abs(v - 3) < 1e-4, f"Esperado 3, obtenido {v}"`,
    solution: `import numpy as np

def promedio(f, a, b, n=10_000):
    h = (b - a)/n
    m = a + h*(np.arange(n) + 0.5)
    return np.mean(f(m))`,
  },
  '1.5.1': {
    title: 'Euler desde cero',
    prompt: 'Implementa `euler(f, y0, t0, tf, n)` que devuelva el valor aproximado en `tf`.',
    starter: `def euler(f, y0, t0, tf, n):
    # TODO
    pass`,
    test: `v = euler(lambda t, y: y, 1.0, 0, 1, 4)
assert v is not None, "La función no devuelve nada"
assert abs(v - 2.44140625) < 1e-9, f"Esperado 2.44140625, obtenido {v}"
assert abs(euler(lambda t, y: 2*t, 0.0, 1, 2, 2) - 2.5) < 1e-9, "Actualiza también t en cada paso"`,
    solution: `def euler(f, y0, t0, tf, n):
    h = (tf - t0)/n
    t, y = t0, y0
    for _ in range(n):
        y += h*f(t, y)
        t += h
    return y`,
  },
  '1.5.2': {
    title: 'Un paso de RK4',
    prompt: 'Implementa `rk4_paso(f, t, y, h)`.',
    starter: `def rk4_paso(f, t, y, h):
    # TODO
    pass`,
    test: `v = rk4_paso(lambda t, y: y, 0, 1.0, 1.0)
assert v is not None, "La función no devuelve nada"
assert abs(v - 65/24) < 1e-12, f"Esperado {65/24}, obtenido {v}"
assert abs(rk4_paso(lambda t, y: t**3, 0, 0.0, 2.0) - 4) < 1e-12, "Revisa los tiempos de k2, k3 y k4"`,
    solution: `def rk4_paso(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h/2, y + h/2*k1)
    k3 = f(t + h/2, y + h/2*k2)
    k4 = f(t + h, y + h*k3)
    return y + h/6*(k1 + 2*k2 + 2*k3 + k4)`,
  },
  ...challenges2,
  ...challenges3,
};
