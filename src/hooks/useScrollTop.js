import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Custom Hook: useScrollTop
 * Lleva el scroll al tope de la página cada vez que cambia la ruta.
 * En un sitio con varias páginas (Home, Cursos, Categorías, Ingresar)
 * esto evita que el usuario "herede" el scroll de la página anterior
 * al navegar con React Router.
 */
function useScrollTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
}

export default useScrollTop
