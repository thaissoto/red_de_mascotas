import { useState } from "react"
import "../styles/PerroFoto.css"
import { patchData } from "../services/fetch"

const PerroFoto = ({ img, nombre, estado,id }) => {
    const [ocultarImagen, setOcultarImagen] = useState(false)
    
    async function marcarEncontrado(id) {
        const peticion = await patchData("mascotas",id,{estado: estado == "perdido" ? 'encontrado' : "perdido"})
        alert("Mascota marcada como encontrada")
        console.log(peticion);
    }
    
    return (
        <div
            onMouseEnter={() => {
                setOcultarImagen(true)
            }}
            onMouseLeave={()=>{
                setOcultarImagen(false)
            }}
        >
            {!ocultarImagen && (
                <div className='perroFotoContenedor'>
                    <img src={img} />
                </div>
            )}
            {ocultarImagen && (
                <div className="oculta">
                    <h3>{nombre}</h3>
                    <h3>{estado}</h3>
                    <button  
                        onClick={()=>{
                            marcarEncontrado(id)
                        }}
                    >Marcar como encontrado</button>
                </div>
            )}
        </div>
    )
}

export default PerroFoto