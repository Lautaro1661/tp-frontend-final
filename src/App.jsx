import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Cursos from './pages/Cursos.jsx'
import Categorias from './pages/Categorias.jsx'
import Ingresar from './pages/Ingresar.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cursos" element={<Cursos />} />
        <Route path="categorias" element={<Categorias />} />
        <Route path="ingresar" element={<Ingresar />} />
      </Route>
    </Routes>
  )
}

export default App
