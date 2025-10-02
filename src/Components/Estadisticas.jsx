import { useState, useEffect } from "react";
import { getData, patchData } from "../services/fetch.js";
import '../styles/Estadisticas.css'

const Estadisticas = () => {
  const [cantidadUsuarios, setCantidadUsuarios] = useState([])
  const [cantidadMascotas, setCantidadMascotas] = useState([])

  const [infoMascotas, setInfoMascotas] = useState([])
  const [infoUsuarios, setInfoUsuarios] = useState([])

  const [editandoUsuario, setEditandoUsuario] = useState(null)
  const [editandoMascota, setEditandoMascota] = useState(null)

  const [nuevoNombreUsuario, setNuevoNombreUsuario] = useState("")
  const [nuevoEmailUsuario, setNuevoEmailUsuario] = useState("")

  const [nuevoNombreMascota, setNuevoNombreMascota] = useState("")
  const [nuevaDescripcionMascota, setNuevaDescripcionMascota] = useState("")

  useEffect(() => {
    async function traerInfo() {
      const dataMascotas = await getData('mascotas')
      setCantidadMascotas(dataMascotas.length)
      const dataUsuarios = await getData('usuarios')
      setCantidadUsuarios(dataUsuarios.length)

      setInfoMascotas(dataMascotas)
      setInfoUsuarios(dataUsuarios)
    }
    traerInfo()
  }, [infoUsuarios, infoMascotas])

  const handleGuardarUsuario = async (id) => {
    if (nuevoNombreUsuario.trim() === "" || nuevoEmailUsuario.trim() === "") {
      alert("El nombre y el email no pueden estar vacíos.");
      return;
    }

    const objActualizado = {
      nombreCompleto: nuevoNombreUsuario,
      email: nuevoEmailUsuario
    }

    const peticion = await patchData("usuarios", id, objActualizado)
    console.log("Usuario actualizado:", peticion);

    setInfoUsuarios(infoUsuarios.map(u => 
      u.id === id ? { ...u, ...objActualizado } : u
    ))
    setEditandoUsuario(null)
  }

  const handleGuardarMascota = async (id) => {
    if (nuevoNombreMascota.trim() === "" || nuevaDescripcionMascota.trim() === "") {
      alert("El nombre y la descripción no pueden estar vacíos.");
      return;
    }

    const objActualizado = {
      nombrePerro: nuevoNombreMascota,
      descripcion: nuevaDescripcionMascota
    }

    const peticion = await patchData("mascotas", id, objActualizado)
    console.log("Mascota actualizada:", peticion);

    setInfoMascotas(infoMascotas.map(m => 
      m.id === id ? { ...m, ...objActualizado } : m
    ))
    setEditandoMascota(null)
  }

  return (
    <>
      <div className="estadisticas">
        <div className="estadistica">
          <h3>Cantidad de Mascotas Registradas: {cantidadMascotas}</h3>
          <h3>Cantidad de Usuarios Registrados: {cantidadUsuarios}</h3>
        </div>

        <h2>Usuarios</h2>
        <div className="infoUsuarios">
          {infoUsuarios.map((usuario) => (
            <div key={usuario.id} className="usuario">
              {editandoUsuario === usuario.id ? (
                <>
                  <input
                    type="text"
                    value={nuevoNombreUsuario}
                    onChange={(e) => setNuevoNombreUsuario(e.target.value)}
                  />
                  <input
                    type="email"
                    value={nuevoEmailUsuario}
                    onChange={(e) => setNuevoEmailUsuario(e.target.value)}
                  />
                  <button onClick={() => handleGuardarUsuario(usuario.id)}>Guardar</button>
                  <button onClick={() => setEditandoUsuario(null)}>Cancelar</button>
                </>
              ) : (
                <>
                  <p>Nombre: {usuario.nombreCompleto}</p>
                  <p>Email: {usuario.email}</p>
                  <p>Teléfono: {usuario.usuario}</p>
                  <button
                    onClick={() => {
                      setEditandoUsuario(usuario.id)
                      setNuevoNombreUsuario(usuario.nombreCompleto)
                      setNuevoEmailUsuario(usuario.email)
                    }}
                  >
                    Editar
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        <h2>Mascotas</h2>
        <div className="infoMascotas">
          {infoMascotas.map((mascota) => (
            <div key={mascota.id} className="mascota">
              {editandoMascota === mascota.id ? (
                <>
                  <input
                    type="text"
                    value={nuevoNombreMascota}
                    onChange={(e) => setNuevoNombreMascota(e.target.value)}
                  />
                  <textarea
                    value={nuevaDescripcionMascota}
                    onChange={(e) => setNuevaDescripcionMascota(e.target.value)}
                  />
                  <button onClick={() => handleGuardarMascota(mascota.id)}>Guardar</button>
                  <button onClick={() => setEditandoMascota(null)}>Cancelar</button>
                </>
              ) : (
                <>
                  <p>Nombre: {mascota.nombrePerro}</p>
                  <p>Estado: {mascota.estado}</p>
                  <p>Edad: {mascota.edadPerro}</p>
                  <p>Descripción: {mascota.descripcion}</p>
                  <p>Reporte: {mascota.nombreReporte}</p>
                  <button
                    onClick={() => {
                      setEditandoMascota(mascota.id)
                      setNuevoNombreMascota(mascota.nombrePerro)
                      setNuevaDescripcionMascota(mascota.descripcion)
                    }}
                  >
                    Editar
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Estadisticas;
