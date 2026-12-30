import { toc, BOOK_URL } from './toc.js';
import { Apertura, Tfc } from './chapters/integral.jsx';
import { Cuadratura, PuntoMedio, Trapecio, Simpson } from './chapters/cuadratura.jsx';
import { Masa, Energia, Movimiento } from './chapters/aplicaciones11.jsx';
import { Aplicaciones, AreaCurvas, Promedio, Volumenes, TrabajoVar, Probabilidad } from './chapters/aplicaciones.jsx';
import { Modelos, Enfriamiento, Tanques, Datacion, Logistico, Epidemias } from './chapters/aplicaciones16.jsx';
import { Edo, Separables, Lineal } from './chapters/edo.jsx';
import { NumericoEdo, Euler, RungeKutta } from './chapters/modelos.jsx';
import { AperturaVec, Vectores, AplicacionesVec, Fuerzas, Trabajo, Similitud, Mezclas } from './chapters/vectores.jsx';
import { Matrices, AplicacionesMat, Sistemas, Grafos, Markov, Transformaciones, Poblaciones, Ajuste } from './chapters/matrices.jsx';
import { AperturaMulti, Cuadricas, AplicacionesCuad, Antenas, Torres, Elipsoides, Cubiertas, Localizacion } from './chapters/cuadricas.jsx';
import { Derivadas, AplicacionesDer, Errores, Cadena, Calor, Extremos, Restricciones, Descenso } from './chapters/multivariable.jsx';

const Index = ({ prefix }) => (
  <ul className="mini-index">{toc.filter((t) => t.id.startsWith(prefix) && t.id !== prefix.slice(0, -1)).map((t) => <li key={t.id} data-level={t.level}><a href={`#/${t.id}`}><b>{t.num}</b> {t.title}</a></li>)}</ul>
);

export const pages = {
  portada: () => (<>
    <div className="cover">
      <span className="kicker">Teoría visual · Práctica en Python</span>
      <h1>Notas Matemáticas Aplicadas II</h1>
      <p className="author">Marlon Gómez</p>
      <p>Aplicaciones de las matemáticas en ingeniería y ciencias</p>
      <p className="audience">Tercer semestre · Ingeniería de Sistemas, Industrial, en Energía, Química y Biología</p>
      <div className="cover-actions"><a className="button primary" href="#/1">Comenzar a leer</a><a className="button" href={BOOK_URL} target="_blank" rel="noreferrer">Libro base ↗</a></div>
    </div>
    <h2>Cómo usar este libro</h2>
    <ul>
      <li>Lee sin prisa: en las lecturas guiadas la figura cambia sola a medida que avanzas, y puedes mover sus controles en cualquier momento.</li>
      <li>Abre las deducciones línea a línea y responde las preguntas breves antes de seguir.</li>
      <li>Edita y ejecuta el código: Python corre en tu navegador (requiere internet).</li>
      <li>Resuelve cada ejercicio antes de abrir la solución; «Nuevos datos» crea otra variante.</li>
    </ul>
  </>),

  1: () => <Apertura index={<Index prefix="1." />} />,
  '1.1': () => <Tfc index={<Index prefix="1.1." />} />,
  '1.1.1': Masa,
  '1.1.2': Energia,
  '1.1.3': Movimiento,
  '1.2': Cuadratura,
  '1.2.1': PuntoMedio,
  '1.2.2': Trapecio,
  '1.2.3': Simpson,
  '1.3': () => <Aplicaciones index={<Index prefix="1.3." />} />,
  '1.3.1': AreaCurvas,
  '1.3.2': Promedio,
  '1.3.3': Volumenes,
  '1.3.4': TrabajoVar,
  '1.3.5': Probabilidad,
  '1.4': Edo,
  '1.4.1': Separables,
  '1.4.2': Lineal,
  '1.5': () => <NumericoEdo index={<Index prefix="1.5." />} />,
  '1.5.1': Euler,
  '1.5.2': RungeKutta,
  '1.6': () => <Modelos index={<Index prefix="1.6." />} />,
  '1.6.1': Enfriamiento,
  '1.6.2': Tanques,
  '1.6.3': Datacion,
  '1.6.4': Logistico,
  '1.6.5': Epidemias,

  2: () => <AperturaVec index={<Index prefix="2." />} />,
  '2.1': Vectores,
  '2.2': () => <AplicacionesVec index={<Index prefix="2.2." />} />,
  '2.2.1': Fuerzas,
  '2.2.2': Trabajo,
  '2.2.3': Similitud,
  '2.2.4': Mezclas,
  '2.3': Matrices,
  '2.4': () => <AplicacionesMat index={<Index prefix="2.4." />} />,
  '2.4.1': Sistemas,
  '2.4.2': Grafos,
  '2.4.3': Markov,
  '2.4.4': Transformaciones,
  '2.4.5': Poblaciones,
  '2.4.6': Ajuste,

  3: () => <AperturaMulti index={<Index prefix="3." />} />,
  '3.1': Cuadricas,
  '3.2': () => <AplicacionesCuad index={<Index prefix="3.2." />} />,
  '3.2.1': Antenas,
  '3.2.2': Torres,
  '3.2.3': Elipsoides,
  '3.2.4': Cubiertas,
  '3.2.5': Localizacion,
  '3.3': Derivadas,
  '3.4': () => <AplicacionesDer index={<Index prefix="3.4." />} />,
  '3.4.1': Errores,
  '3.4.2': Cadena,
  '3.4.3': Calor,
  '3.4.4': Extremos,
  '3.4.5': Restricciones,
  '3.4.6': Descenso,
};
