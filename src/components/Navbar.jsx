import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <header className="header">
      <nav className="navbar">
        <NavLink to="/">
          <img src={logo} alt="Matea Logo" className="logo" />
        </NavLink>

        {/* Nav */}
        <ul className="nav-links">
          <li>
            <NavLink to="/">Inicio</NavLink>
          </li>
          <li>
            <NavLink to="/cursos">Cursos</NavLink>
          </li>
          <li>
            <NavLink to="/categorias">Categorias</NavLink>
          </li>
        </ul>

        <div>
          <NavLink to="/ingresar" className="button-login">
            Ingresar
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
