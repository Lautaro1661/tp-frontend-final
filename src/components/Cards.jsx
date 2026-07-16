import '../styles/Cards.css'

/**
 * Cards: componente reutilizable para mostrar información
 * (imagen opcional, título y texto). Se usa tanto en la grilla
 * de "Cursos más vendidos" como en la sección "Razones para elegirnos".
 */
function Cards({ image, title, text, variant = 'curso' }) {
  const cardClass = variant === 'razon' ? 'razon-card' : 'curso-card'
  const bodyClass = variant === 'razon' ? null : 'curso-card-body'

  return (
    <div className={cardClass}>
      {image && <img src={image} alt={title} />}
      {bodyClass ? (
        <div className={bodyClass}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ) : (
        <>
          <h3>{title}</h3>
          <p>{text}</p>
        </>
      )}
    </div>
  )
}

export default Cards
