import { useState } from 'react'
import '../styles/Contact.css'

const initialState = {
  nombre: '',
  email: '',
  telefono: '',
  categoria: '',
  origen: '',
  terminos: false,
}

/**
 * Contact: formulario de registro controlado con useState.
 * Maneja el submit (previene el comportamiento por defecto y muestra
 * los datos por consola) y permite resetear el formulario.
 */
function Contact() {
  const [formData, setFormData] = useState(initialState)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    console.log(`Campo modificado -> ${name}:`, type === 'checkbox' ? checked : value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Formulario enviado:', formData)
  }

  const handleReset = () => {
    setFormData(initialState)
    console.log('Formulario reseteado')
  }

  return (
    <form className="registro-form" onSubmit={handleSubmit}>
      <div className="campo">
        <label htmlFor="nombre">Nombre completo</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          placeholder="Ej: Lautaro Varela"
          value={formData.nombre}
          onChange={handleChange}
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="email">Correo electrónico</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Ej: lautaro16@email.com"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="campo">
        <label htmlFor="telefono">Teléfono</label>
        <input
          type="tel"
          id="telefono"
          name="telefono"
          placeholder="Ej: +54 11 xxxx-xxxx"
          value={formData.telefono}
          onChange={handleChange}
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="categoria">Categoría de interés</label>
        <select
          id="categoria"
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
        >
          <option value="" disabled>
            Seleccioná una opción
          </option>
          <option value="programacion">Programación e Inteligencia Artificial</option>
          <option value="negocios">Negocios y Marketing</option>
          <option value="idiomas">Idiomas e Inglés</option>
        </select>
      </div>

      <div className="campo">
        <p className="opciones-label">¿Cómo nos conociste?</p>
        <div className="opciones-grupo">
          <label className="opcion">
            <input
              type="radio"
              name="origen"
              value="redes"
              checked={formData.origen === 'redes'}
              onChange={handleChange}
            />
            Redes sociales
          </label>
          <label className="opcion">
            <input
              type="radio"
              name="origen"
              value="amigo"
              checked={formData.origen === 'amigo'}
              onChange={handleChange}
            />
            Un amigo/familiar/conocido me recomendó
          </label>
          <label className="opcion">
            <input
              type="radio"
              name="origen"
              value="buscador"
              checked={formData.origen === 'buscador'}
              onChange={handleChange}
            />
            Buscador (Google, firefox, etc)
          </label>
        </div>
      </div>

      <div className="campo">
        <label className="opcion">
          <input
            type="checkbox"
            name="terminos"
            checked={formData.terminos}
            onChange={handleChange}
            required
          />
          Acepto los términos y condiciones
        </label>
      </div>

      <div className="botones">
        <button type="submit" className="btn-enviar">
          Registrarme
        </button>
        <button type="button" className="btn-reset" onClick={handleReset}>
          Resetear
        </button>
      </div>
    </form>
  )
}

export default Contact
