import UserCard from "./UserCard"
import "./index.css"
import foto from "./el-embajador-paquistan.jpg"

function App () {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginBottom: "40px", marginTop: "20px" }}>Tarjetas de Usuarios</h1>
      
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
        <UserCard 
          nombre="Victor Andres Bojorge" 
          descripcion="Desarrollador Frontend y backend."
          foto={foto}
        />
      </div>
    </div>
  )
}

export default App