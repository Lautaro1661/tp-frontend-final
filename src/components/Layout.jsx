import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import useScrollTop from '../hooks/useScrollTop.js'

/**
 * Layout: contenedor principal que gestiona el contenido dinámico.
 * Renderiza el Navbar y el Footer una sola vez, y en el medio
 * muestra la página activa a través de <Outlet /> (React Router).
 */
function Layout() {
  useScrollTop()

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
