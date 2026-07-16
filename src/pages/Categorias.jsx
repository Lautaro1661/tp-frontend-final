import Gallery from '../components/Gallery.jsx'
import '../styles/Categorias.css'

import categoriaProgramacion from '../assets/categorias-programacion.png'
import categoriaAdministracion from '../assets/categorias-administracion.png'
import categoriaIdioma from '../assets/categorias-idioma.png'

const categorias = [
  {
    image: categoriaProgramacion,
    tag: 'Tecnología',
    title: 'Programación e Inteligencia Artificial',
    text: 'Desde los fundamentos de la programación hasta los modelos de IA más avanzados. Aprendé las habilidades del futuro, hoy.',
  },
  {
    image: categoriaAdministracion,
    tag: 'Negocios',
    title: 'Negocios y Marketing',
    text: 'Estrategias de marketing digital, gestión empresarial y liderazgo para llevar tu carrera o emprendimiento al siguiente nivel.',
  },
  {
    image: categoriaIdioma,
    tag: 'Idiomas',
    title: 'Idiomas e Inglés',
    text: 'Aprendé inglés con una metodología práctica y conversacional. Abrí puertas en el mundo laboral y académico internacional.',
  },
]

function Categorias() {
  return (
    <main className="galeria-section">
      <h1>Explorá nuestras categorías</h1>
      <p className="subtitulo">Encontrá el área que más te interesa y comenzá hoy.</p>

      <div className="galeria-grid">
        {categorias.map((categoria) => (
          <Gallery
            key={categoria.title}
            image={categoria.image}
            tag={categoria.tag}
            title={categoria.title}
            text={categoria.text}
            linkTo="/cursos"
          />
        ))}
      </div>
    </main>
  )
}

export default Categorias
