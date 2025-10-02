import { useState } from "react"
import PaginaPrincipal from "../Components/PaginaPrincipal"
import { useEffect } from "react"
import { getData } from "../services/fetch"
import CardPerro from "../Components/CardPerro"
import PerroFoto from "../Components/PerroFoto"
import "../styles/Principal.css"
import { useNavigate } from "react-router-dom"
const Principal = () => {
  const [mascotas, setMascotas] = useState([])
  const [perdidas, setPerdidas] = useState([])
  const [usuario,setUsuario] = useState(JSON.parse(localStorage.getItem("usuario")) || null)
  const navigate = useNavigate()
  useEffect(() => { 
    async function traerMascotas() {
      const peticion = await getData("mascotas")
      const noPerdidas = peticion.filter(p => p.estado !== "perdido")
      const perdidas = peticion.filter(p => p.estado === "perdido")
      setPerdidas(perdidas)
      setMascotas(noPerdidas.slice(0, 5))
    }
    traerMascotas()
  }, [mascotas, perdidas])

  return (
    <div className="cont-principal">
      <div className="colIzq">
        <div className="noticias">
          <h2>Publicaciones recientes</h2>
          {mascotas.length > 0 ? (
            <div className="cards-container">
              {mascotas.map((p) => (
                <CardPerro
                  id={p.id}
                  key={p.id}
                  idReporte={p.idReporte}
                  nombre={p.nombrePerro}
                  tipo={p.estado}
                  descripcion={p.descripcion}
                  imagen={p.imgReporte}
                  zona={`Provincia: ${p.provincia}, Cantón: ${p.canton}, Distrito: ${p.distrito}`}
                />
              ))}
            </div>
          ) : (
            <p>No hay publicaciones para esta zona.</p>
          )}
        </div>
      </div>
      <div className="centro">
        <PaginaPrincipal />
        <div className="reportes">
          <h2>Reportes</h2>
          <div className="botones-reportes">
            <button
              onClick={()=>{
                navigate("/encontradas")
              }}
            >Mascotas encontradas</button>
            {usuario && usuario.tipoUsuario === 'admin' && (
              <>
              <button onClick={()=>navigate('/admin')}>Estadísticas</button>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="colDer">
        <div className="noticiasPublicaciones">
          <h2>Publicaciones - Mascotas no encontradas</h2>
          <div className="noticiasIndividual">
            {perdidas.length > 0 ? (
              perdidas.map((mascota) => (
                <PerroFoto
                  key={mascota.id}
                  id={mascota.id}
                  img={mascota.imgReporte}
                  nombre={mascota.nombrePerro}
                  estado={mascota.estado}
                />
              ))
            ) : (
              <p>No hay mascotas perdidas reportadas.</p>
            )}
          </div>

        </div>
      </div>
      {/* 
          Mostrar las mascotas agregadas 

          Crear un componente llamado cardperro que tenga la información del perro 

          Darle estilos a esta página y agregar los botones que faltan
        
        */}



    </div>
  )
}
export default Principal