import { useState } from "react";
import "../styles/CardPerro.css";
import { patchData } from "../services/fetch.js";
import { deleteData } from "../services/fetch.js";
const CardPerro = ({ nombre, tipo, zona, descripcion, imagen, idReporte,id }) => {
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const [editando, setEditando] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState(nombre);
  const [nuevaDescripcion, setNuevaDescripcion] = useState(descripcion);

   async function marcarEncontrado(id) {
        const peticion = await patchData("mascotas",id,{estado:"perdido"})
        console.log(peticion);
    }

  const handleGuardar = async () => {
    if (nuevoNombre.trim() === "" || nuevaDescripcion.trim() === "") {
      alert("El nombre y la descripción no pueden estar vacíos.");
      return;
    }
    const objActualizado = {
      nombrePerro: nuevoNombre,
      descripcion: nuevaDescripcion
    }
   const peticion = await patchData("mascotas",id,objActualizado)

   console.log(peticion);
    setEditando(false);
  };
  const handleEliminar = async () =>{
    await deleteData('mascotas',id)
  }

  return (
    <div className="card-perro">
      <img src={imagen || "/imgs/default-dog.png"} alt={nombre} />
      <div className="info">
        {editando ? (
          <>
            <input
              type="text"
              value={nuevoNombre}
              onChange={(e) => setNuevoNombre(e.target.value)}
            />
            <p><strong>Tipo:</strong> {tipo}</p>
            <p><strong>Zona:</strong> {zona}</p>
            <textarea
              value={nuevaDescripcion}
              onChange={(e) => setNuevaDescripcion(e.target.value)}
            />
          </>
        ) : (
          <>
            <h3>{nuevoNombre}</h3>
            <p><strong>Tipo:</strong> {tipo}</p>
            <p><strong>Zona:</strong> {zona}</p>
            <p>{nuevaDescripcion}</p>
          </>
        )}
      </div>
        <button
          onClick={()=>{
            marcarEncontrado(id)
          }}
          >
            Marcar como perdida
        </button>
      {idReporte === usuario.id && (
        <div className="acciones">
          {editando ? (
            <>
              <button onClick={handleGuardar}>Guardar</button>
              <button onClick={() => setEditando(false)}>Cancelar</button>
            </>
          ) : (
            <>
              <button onClick={() => setEditando(true)}>Editar</button>
              <button onClick={()=>{
                if(window.confirm("¿Estás seguro de que deseas eliminar este reporte?")){
                  handleEliminar()
                  alert("Reporte eliminado")
                }

              }}>Eliminar</button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CardPerro;
