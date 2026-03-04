import estilo from './tarjetaUsuario.module.css'

function TarjetaUsuario ({ nombre, descripcion }) {
  return (
    <div className={estilo.tarjeta}>
      <h1 className={estilo.titulo}>{nombre}</h1>
      <p className={estilo.descripcion}>{descripcion}</p>
    </div>
  )
}

export default TarjetaUsuario