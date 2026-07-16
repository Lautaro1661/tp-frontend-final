import { Link } from 'react-router-dom'
import '../styles/Gallery.css'

/**
 * Gallery: componente para mostrar imágenes en formato de galería,
 * usado en la página de Categorías. Cada item incluye una etiqueta,
 * un título, una descripción y un link para ver los cursos de esa categoría.
 */
function Gallery({ image, tag, title, text, linkTo = '/cursos' }) {
  return (
    <div className="galeria-card">
      <img src={image} alt={title} />
      <div className="galeria-card-body">
        <span className="galeria-card-tag">{tag}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <Link className="galeria-card-link" to={linkTo}>
          Ver cursos
        </Link>
      </div>
    </div>
  )
}

export default Gallery
