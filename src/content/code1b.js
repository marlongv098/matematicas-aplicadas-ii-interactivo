// Celdas de Python de las aplicaciones del capítulo 1.
export const cells1b = {
  '1.1.1': `import numpy as np
import matplotlib.pyplot as plt

rho = lambda x: 2 + 0.6*x                 # densidad (kg/m): cámbiala
L = 4
x = np.linspace(0, L, 1001); dx = x[1] - x[0]
trozos = (rho(x[1:]) + rho(x[:-1]))/2*dx  # masa de cada trozo
m = np.concatenate([[0], np.cumsum(trozos)])

plt.figure(figsize=(7, 3))
plt.plot(x, rho(x), label="densidad"); plt.plot(x, m, label="masa acumulada")
plt.legend(); plt.xlabel("x (m)"); plt.show()

centro = np.sum((x[1:] + x[:-1])/2*trozos)/m[-1]
print(f"masa = {m[-1]:.4f} kg   centro de masa = {centro:.4f} m")
print(f"corte en dos masas iguales: x = {np.interp(m[-1]/2, m, x):.4f} m")`,

  '1.1.2': `import numpy as np

# Lecturas de un medidor cada 15 minutos (kW)
P = np.array([0.4, 0.4, 0.5, 1.8, 2.2, 2.1, 0.9, 0.6, 0.5, 0.5, 1.2, 1.5, 0.7])
h = 0.25                                  # horas

E = h*(P.sum() - (P[0] + P[-1])/2)        # trapecio
T = h*(len(P) - 1)
print(f"Energía en {T:.0f} h: {E:.4f} kWh")
print(f"Potencia media: {E/T:.4f} kW   máxima: {P.max()} kW")

precio = 0.18                             # por kWh
print(f"Costo: {E*precio:.3f}")`,

  '1.1.3': `import numpy as np
import matplotlib.pyplot as plt

v = lambda t: 3*t**2 - 12*t + 9
t = np.linspace(0, 4, 2001); h = t[1] - t[0]
acumular = lambda y: np.concatenate([[0], np.cumsum((y[1:] + y[:-1])/2)*h])

despl, dist = acumular(v(t)), acumular(np.abs(v(t)))
plt.figure(figsize=(7, 3.2))
plt.plot(t, despl, label="desplazamiento"); plt.plot(t, dist, label="distancia")
plt.legend(); plt.xlabel("t (min)"); plt.ylabel("m"); plt.show()
print(f"desplazamiento = {despl[-1]:.3f} m   distancia = {dist[-1]:.3f} m")`,

  '1.3.2': `import numpy as np

t = np.linspace(0, 12, 12001)
T = 15 + 10*np.sin(np.pi*t/12)
print(f"temperatura promedio: {T[:-1].mean():.4f}   exacta: {15 + 20/np.pi:.4f}")

s = np.linspace(0, 1, 100000, endpoint=False)     # un periodo de la red
V = 170*np.sin(2*np.pi*s)
print(f"promedio de V:  {abs(V.mean()):.6f}")
print(f"valor eficaz:   {np.sqrt((V**2).mean()):.4f}   170/√2 = {170/np.sqrt(2):.4f}")`,

  '1.3.3': `import numpy as np
import matplotlib.pyplot as plt

r = lambda x: 3 + np.sin(x)               # perfil de un jarrón (cm)
H = 10

def volumen(n):
    h = H/n
    x = h*(np.arange(n) + 0.5)
    return np.pi*np.sum(r(x)**2)*h

for n in [4, 10, 50, 1000]:
    print(f"{n:5d} discos: {volumen(n):.4f} cm³")

x = np.linspace(0, H, 60); a = np.linspace(0, 2*np.pi, 40)
X, A = np.meshgrid(x, a)
ax = plt.figure(figsize=(5, 4)).add_subplot(projection="3d")
ax.plot_surface(X, r(X)*np.cos(A), r(X)*np.sin(A), alpha=0.7); plt.show()`,

  '1.3.4': `import numpy as np

g = 9800                                  # peso específico del agua (N/m³)

def trabajo(area, H, salida, n=2000):     # area(y): área del corte a altura y
    h = H/n
    y = h*(np.arange(n) + 0.5)
    return np.sum(g*area(y)*h*(salida - y))

cilindro = lambda y: np.pi*np.ones_like(y)
cono = lambda y: np.pi*(y/3)**2           # vértice abajo, radio 1 arriba
print(f"cilindro: {trabajo(cilindro, 3, 3)/1000:.2f} kJ")
print(f"cono:     {trabajo(cono, 3, 3)/1000:.2f} kJ")
print(f"cilindro, salida 2 m más arriba: {trabajo(cilindro, 3, 5)/1000:.2f} kJ")`,

  '1.3.5': `import numpy as np
import matplotlib.pyplot as plt

mu = 5                                    # vida media (años)
f = lambda t: np.exp(-t/mu)/mu
t = np.linspace(0, 2, 2001); h = t[1] - t[0]
area = h*(f(t).sum() - (f(t[0]) + f(t[-1]))/2)

rng = np.random.default_rng(1)
vidas = rng.exponential(mu, 100_000)      # simular 100 000 discos
print(f"área bajo la densidad: {area:.4f}")
print(f"fracción simulada:     {(vidas <= 2).mean():.4f}")

s = np.linspace(0, 25, 300)
plt.figure(figsize=(7, 3))
plt.hist(vidas, bins=60, range=(0, 25), density=True, alpha=0.4); plt.plot(s, f(s))
plt.xlabel("años"); plt.show()`,

  '1.4.1': `import numpy as np
import matplotlib.pyplot as plt

# y' = t/y, y(0) = 2   ->   y = sqrt(t² + 4)
sol = lambda t: np.sqrt(t**2 + 4)
t = np.linspace(0, 5, 501)
dy = np.gradient(sol(t), t)
print("¿Cumple la ecuación?", np.allclose(dy[1:-1], (t/sol(t))[1:-1], atol=1e-3))

plt.figure(figsize=(7, 3.2))
for y0 in [0.5, 1, 2, 3]:
    plt.plot(t, np.sqrt(t**2 + y0**2), label=f"y(0) = {y0}")
plt.plot(t, t, "--", c="gray"); plt.legend(); plt.xlabel("t"); plt.show()`,

  '1.4.2': `import numpy as np
import matplotlib.pyplot as plt

# t y' + 2y = 4t²   ->   y = t² + C/t²
t = np.linspace(0.6, 2.5, 400)
plt.figure(figsize=(7, 3.4))
for C in [-1, 0, 0.5, 1, 2]:
    y = t**2 + C/t**2
    residuo = t*(2*t - 2*C/t**3) + 2*y - 4*t**2
    print(f"C = {C:4}   ¿cumple la ecuación? {np.allclose(residuo, 0)}")
    plt.plot(t, y, label=f"C = {C}")
plt.legend(); plt.xlabel("t"); plt.show()       # todas se acercan a t²`,

  '1.6.3': `import numpy as np
import matplotlib.pyplot as plt

k = np.log(2)/5730                        # carbono 14
edad = lambda p: -np.log(p)/k

for p in [0.9, 0.6, 0.25, 0.01]:
    margen = edad(p - 0.005) - edad(p)    # error si la medición falla en 0.5 %
    print(f"queda {100*p:5.1f} %   edad {edad(p):8.0f} años   margen +{margen:.0f}")

t = np.linspace(0, 40000, 300)
plt.figure(figsize=(7, 3))
plt.plot(t, 100*np.exp(-k*t)); plt.xlabel("años"); plt.ylabel("%"); plt.show()`,

  '1.6.5': `import numpy as np
import matplotlib.pyplot as plt

beta, gamma = 0.5, 0.2                    # contagio y recuperación por día

def sir(inmunes, dias=160, h=0.1):
    S, I, curva = 1 - inmunes - 0.001, 0.001, []
    for _ in range(int(dias/h)):
        nuevos, sanan = beta*S*I, gamma*I
        S, I = S - h*nuevos, I + h*(nuevos - sanan)
        curva.append(I)
    return np.array(curva)

plt.figure(figsize=(7, 3.2))
for v in [0, 0.3, 0.6]:
    c = sir(v)
    plt.plot(np.arange(len(c))*0.1, 100*c, label=f"inmunes {100*v:.0f} %")
    print(f"inmunes {100*v:.0f} %: máximo {100*c.max():.2f} % enfermos a la vez")
plt.legend(); plt.xlabel("días"); plt.ylabel("% enfermos"); plt.show()
print("umbral:", 1 - gamma/beta)`,
};
