import style from './userCard.module.css'

function UserCard ({ nombre, descripcion, foto }) {
  return (
    <div className={style.tarjeta}>
      <div className={style.fondo}>
        <img src={foto} alt={nombre} className={style.foto} />
        <h1 className={style.titulo}>{nombre}</h1>
        <p className={style.descripcion}>{descripcion}</p>
      </div>
  
    </div>
  )
}

export default UserCard