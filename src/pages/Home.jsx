import Cards from '../components/Cards.jsx'
import '../styles/Home.css'

import cursoIA from '../assets/Gemini_Generated_Image_ya83dya83dya83dy.png'
import marketing from '../assets/marketing.png'
import language from '../assets/language.png'
import mit from '../assets/MIT.png'
import harvard from '../assets/harvard.png'
import berkeley from '../assets/berkeley.png'
import google from '../assets/google.png'
import cambridge from '../assets/cambridge.png'
import columbia from '../assets/columbia.png'

const razones = [
  {
    title: 'Aprendizaje con proyectos reales',
    text: 'Nuestros cursos están diseñados con casos prácticos del mundo real. No solo teoría: cada lección te prepara para aplicar lo aprendido desde el primer día.',
  },
  {
    title: 'Instructores expertos',
    text: 'Aprendés de profesionales activos en la industria. Cada instructor combina experiencia práctica con una metodología clara y accesible para todos los niveles.',
  },
  {
    title: 'Aprendé a tu ritmo',
    text: 'Accedé a los cursos cuando quieras y desde cualquier dispositivo. El contenido queda disponible para que avances según tu tiempo y necesidades.',
  },
]

function Home() {
  return (
    <>
      <div className="contenedor-titulo">
        <h1 className="titulo-principal">
          <span className="highlight">MateA</span> | Cursos en linea para habilidades
        </h1>
        <p className="subtitulo">Domina tus habilidades con proyectos reales</p>
      </div>

      <div id="carouselExampleCaptions" className="carousel slide">
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={cursoIA} className="d-block w-100" alt="curso1" />
            <div className="carousel-caption d-none d-md-block">
              <h5>Programación e Inteligencia Artificial</h5>
              <p>Pasá de cero a desarrollador y construí proyectos con IA.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src={marketing} className="d-block w-100" alt="curso2" />
            <div className="carousel-caption d-none d-md-block">
              <h5>Negocios y Marketing</h5>
              <p>Aprendé a hacer crecer un negocio y vender en el mundo digital.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src={language} className="d-block w-100" alt="curso3" />
            <div className="carousel-caption d-none d-md-block">
              <h5>Idiomas e Inglés</h5>
              <p>Hablá inglés con confianza para viajar, trabajar y crecer.</p>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <section className="marcas">
        <h2 className="marcas-titulo">Marcas que confían en nosotros</h2>
        <div className="contenedor-marcas">
          <img src={mit} alt="MIT" />
          <img src={harvard} alt="Harvard" />
          <img src={berkeley} alt="Berkeley" />
          <img src={google} alt="Google Cloud" />
          <img src={cambridge} alt="Cambridge" />
          <img src={columbia} alt="Columbia" />
        </div>
      </section>

      <section className="razones-para-elegir">
        <h2>Miles de estudiantes ya empezaron con MateA</h2>
        <div className="razones-grid">
          {razones.map((razon) => (
            <Cards key={razon.title} variant="razon" title={razon.title} text={razon.text} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
