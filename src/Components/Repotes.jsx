import { useEffect, useState } from "react"
import { getData } from "../services/fetch"
import FaceIcon from '@mui/icons-material/Face';
import '../styles/Reportes.css'
import VerifiedIcon from '@mui/icons-material/Verified';
const Reportes = () => {
  const [usuario, setUsuario] = useState(null)
  const [reportes, setReportes] = useState([])

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("usuario"))
    setUsuario(user)

    const fetchReportes = async () => {
      const data = await getData("mascotas")

      const filtrados = data.filter((r) => r.idReporte === user.id)
      setReportes(filtrados)
    }

    if (user) {
      fetchReportes()
    }
  }, [])

  if (!usuario) return <p>No hay usuario logueado.</p>

  return (
    <div className="perfil-container">
      <div className="perfil-header">
        <FaceIcon />
        <h2 className={reportes.length > 5 ? "dorado" : "blanco"}>{usuario.nombreCompleto}</h2>
        <p>Correo: {usuario.email}</p>
        <p className={reportes.length > 5 ? "dorado" : "blanco"}>Usuario: {usuario.usuario}</p>
        {reportes.length > 5 && <VerifiedIcon className="icono-verificado" />}
        <p>Cantidad de reportes: {reportes.length}</p>
      </div>
      <div className="reportes-section">
        <h3>Mis Reportes</h3>
        <div className="reportes-lista">
          {reportes.length === 0 ? (
            <p>No tienes reportes registrados.</p>
          ) : (
            reportes.map((rep) => (
              <div key={rep.id} className="reporte-card">
                <img src={rep.imgReporte} alt={rep.nombrePerro} />
                <h4>{rep.nombrePerro}</h4>
                <p>Edad: {rep.edadPerro}</p>
                <p>Estado: {rep.estado}</p>
                <p>{rep.descripcion}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Reportes