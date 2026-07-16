import Cards from '../components/Cards.jsx'
import '../styles/Cursos.css'

import programacionIA from '../assets/Programacion-IA.png'
import marketingDigital from '../assets/Marketing-Digital.png'
import administracion from '../assets/Administracion-de-empresas.png'
import ingles from '../assets/Ingles.png'
import ux from '../assets/UX.png'
import excel from '../assets/excel.png'

const cursos = [
  {
    image: programacionIA,
    title: 'Programación e Inteligencia Artificial',
    text: 'Aprendé Python, machine learning y los modelos de IA más usados en la industria. Un recorrido práctico desde los fundamentos hasta proyectos reales.',
  },
  {
    image: marketingDigital,
    title: 'Marketing Digital',
    text: 'Estrategias de contenido, publicidad en redes sociales, SEO y analítica web. Todo lo que necesitás para hacer crecer cualquier negocio en línea.',
  },
  {
    image: administracion,
    title: 'Administración de Empresas',
    text: 'Gestión de equipos, planificación estratégica y finanzas básicas para emprendedores y profesionales que quieren liderar con confianza.',
  },
  {
    image: ingles,
    title: 'Inglés: de Cero a Avanzado',
    text: 'Metodología conversacional con hablantes nativos. Avanzá a tu propio ritmo y alcanzá la fluidez que necesitás para el trabajo y la vida cotidiana.',
  },
  {
    image: ux,
    title: 'Diseño UX/UI',
    text: 'Aprendé a diseñar interfaces intuitivas y atractivas con Figma. Desde la investigación de usuarios hasta la entrega de prototipos listos para desarrollo.',
  },
  {
    image: excel,
    title: 'Excel y Análisis de Datos',
    text: 'Dominá fórmulas avanzadas, tablas dinámicas y visualizaciones. Transformá datos en decisiones con herramientas que usan millones de profesionales.',
  },
]

function Cursos() {
  return (
    <main className="cursos-section">
      <h1>Cursos más vendidos</h1>
      <p className="subtitulo">
        Aprendé las habilidades más demandadas del mercado con instructores expertos.
      </p>

      <div className="cursos-grid">
        {cursos.map((curso) => (
          <Cards key={curso.title} image={curso.image} title={curso.title} text={curso.text} />
        ))}
      </div>
    </main>
  )
}

export default Cursos
