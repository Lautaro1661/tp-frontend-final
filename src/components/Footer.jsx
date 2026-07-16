import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer>
      <div className="footer-contenido">
        <div className="footer-marca">
          <img src={logo} alt="MateA Logo" className="footer-logo" />
          <p>Cursos en línea para construir habilidades reales.</p>
        </div>

        <div className="footer-nav">
          <h4>Páginas</h4>
          <ul>
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/cursos">Cursos</Link>
            </li>
            <li>
              <Link to="/categorias">Categorías</Link>
            </li>
            <li>
              <Link to="/ingresar">Ingresar</Link>
            </li>
          </ul>
        </div>

        <div className="footer-redes">
          <h4>Seguinos</h4>
          <div className="redes-links">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <img
                src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/instagram.svg"
                alt="Instagram"
              />
              Instagram
            </a>
            <a href="https://www.facebook.com/?locale=es_LA" target="_blank" rel="noreferrer">
              <img
                src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/facebook.svg"
                alt="Facebook"
              />
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="footer-copy">
        <p>&copy; 2026 MateA. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
