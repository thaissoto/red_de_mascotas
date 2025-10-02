import { getData } from "../services/fetch"
import { useState, useEffect } from "react"
import CardPerro from "./CardPerro"
import "../styles/Encontradas.css"
const Encontradas = () => {
    const [mascotas, setMascotas] = useState([])

    useEffect(() => {
        async function traerMascotas() {
            const peticion = await getData("mascotas")
            const mascotasEncontradas = peticion.filter(mascota => mascota.estado == "encontrado");
            setMascotas(mascotasEncontradas)
        }
        traerMascotas()
    }, [])


    return (
        <>
            <h1 className="tituloEncontradas">Estas Mascotas ya Fueron Encontradas</h1>

            {mascotas.length === 0 ? (
                <p>No hay mascotas encontradas en este momento.</p>
            ) : (
                <>
                    <div className="contenedor-cards">
                        {mascotas.map((mascota) => {
                            return (
                                <>
                                    <CardPerro
                                        id={mascota.id}
                                        key={mascota.id}
                                        idReporte={mascota.idReporte}
                                        nombre={mascota.nombrePerro}
                                        tipo={mascota.estado}
                                        descripcion={mascota.descripcion}
                                        imagen={mascota.imgReporte}
                                        zona={`Provincia: ${mascota.provincia}, Cantón: ${mascota.canton}, Distrito: ${mascota.distrito}`}
                                    />
                                </>
                            )
                        })}
                    </div>
                </>
            )}
        </>
    )
}
export default Encontradas