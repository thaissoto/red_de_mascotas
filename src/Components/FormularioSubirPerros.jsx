import { useEffect, useState } from "react";
import { postData } from "../services/fetch";
import "../styles/FormularioSubirPerro.css";
import { useNavigate } from "react-router-dom";
const FormularioSubirPerros = () => {
  const [nombrePerro, setNombrePerro] = useState("");
  const [edadPerro, setEdadPerro] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estadoPerro, setEstadoPerro] = useState("");
  const [imgReporte, setImgReporte] = useState("");
  const [previewImg, setPreviewImg] = useState(null);
  const [provincias, setProvincias] = useState([]);
  const [cantones, setCantones] = useState([]);
  const [distritos, setDistritos] = useState([]);
  const [provinciaSeleccionada, setProvinciaSeleccionada] = useState("");
  const [cantonSeleccionado, setCantonSeleccionado] = useState("");
  const [distritoSeleccionado, setDistritoSeleccionado] = useState("");
  const navigate = useNavigate()
  useEffect(() => {
    async function getProvincias() {
      try {
        const res = await fetch("https://ubicaciones.paginasweb.cr/provincias.json");
        const data = await res.json();
        const provincias = Object.entries(data).map(([id, provincia]) => ({
          id: Number(id),
          provincia,
        }));
        setProvincias(provincias);
      } catch (error) {
        console.error("Error al obtener provincias:", error);
      }
    }
    getProvincias();
  }, []);

  useEffect(() => {
    async function getCantones() {
      if (!provinciaSeleccionada) return;
      try {
        const res = await fetch(
          `https://ubicaciones.paginasweb.cr/provincia/${provinciaSeleccionada}/cantones.json`
        );
        const data = await res.json();
        const cantones = Object.entries(data).map(([id, canton]) => ({
          id: Number(id),
          canton,
        }));
        setCantones(cantones);
        setDistritos([]); 
        setCantonSeleccionado("");
        setDistritoSeleccionado("");
      } catch (error) {
        console.error("Error al obtener cantones:", error);
      }
    }
    getCantones();
  }, [provinciaSeleccionada]);

  useEffect(() => {
    async function getDistritos() {
      if (!provinciaSeleccionada || !cantonSeleccionado) return;
      try {
        const res = await fetch(
          `https://ubicaciones.paginasweb.cr/provincia/${provinciaSeleccionada}/canton/${cantonSeleccionado}/distritos.json`
        );
        const data = await res.json();
        const distritos = Object.entries(data).map(([id, distrito]) => ({
          id: Number(id),
          distrito,
        }));
        setDistritos(distritos);
        setDistritoSeleccionado("");
      } catch (error) {
        console.error("Error al obtener distritos:", error);
      }
    }
    getDistritos();
  }, [provinciaSeleccionada, cantonSeleccionado]);



  async function agregarPerro() {
    const objPerro = {
      nombreReporte: JSON.parse(localStorage.getItem("usuario")).nombreCompleto,
      idReporte: JSON.parse(localStorage.getItem("usuario")).id,
      nombrePerro,
      edadPerro,
      descripcion,
      estado: estadoPerro,
      provincia: provincias.find((p) => p.id == provinciaSeleccionada)?.provincia || "",
      canton: cantones.find((c) => c.id == cantonSeleccionado)?.canton || "",
      distrito: distritos.find((d) => d.id == distritoSeleccionado)?.distrito || "",
      imgReporte: imgReporte
    };

    try {
      await postData("mascotas", objPerro);
      alert("✅ La mascota se agregó correctamente.");
      navigate("/principal")

      setNombrePerro("");
      setEdadPerro("");
      setDescripcion("");
      setEstadoPerro("");
      setImgReporte("");
      setPreviewImg(null);
      setProvinciaSeleccionada("");
      setCantonSeleccionado("");
      setDistritoSeleccionado("");
    } catch (error) {
      console.error("Error al agregar mascota:", error);
      alert("❌ Ocurrió un error al agregar la mascota.");
    }
  }

  return (
    <div className="cont-subir">
      <input
        value={nombrePerro}
        placeholder="Nombre Mascota"
        onChange={(e) => setNombrePerro(e.target.value)}
      />
      <input
        value={edadPerro}
        placeholder="Edad Mascota"
        onChange={(e) => setEdadPerro(e.target.value)}
      />
      <input
        value={descripcion}
        placeholder="Descripción"
        onChange={(e) => setDescripcion(e.target.value)}
      />

      {/* Imagen */}
      <input type="text" placeholder="URL DE LA IMAGEN" onChange={(e)=>setImgReporte(e.target.value)}/>

      {/* Estado */}
      <select onChange={(e) => setEstadoPerro(e.target.value)} value={estadoPerro}>
        <option value="" disabled>
          Seleccione el estado
        </option>
        <option value="adopcion">Adopción</option>
        <option value="perdido">Perdido</option>
        <option value="encontrado">Encontrado</option>
      </select>

      {/* Provincia */}
      <select value={provinciaSeleccionada} onChange={(e) => setProvinciaSeleccionada(e.target.value)}>
        <option value="" disabled>
          Seleccione provincia
        </option>
        {provincias.map((p) => (
          <option key={p.id} value={p.id}>
            {p.provincia}
          </option>
        ))}
      </select>

      {/* Cantón */}
      <select value={cantonSeleccionado} onChange={(e) => setCantonSeleccionado(e.target.value)}>
        <option value="" disabled>
          Seleccione cantón
        </option>
        {cantones.map((c) => (
          <option key={c.id} value={c.id}>
            {c.canton}
          </option>
        ))}
      </select>

      {/* Distrito */}
      <select value={distritoSeleccionado} onChange={(e) => setDistritoSeleccionado(e.target.value)}>
        <option value="" disabled>
          Seleccione distrito
        </option>
        {distritos.map((d) => (
          <option key={d.id} value={d.id}>
            {d.distrito}
          </option>
        ))}
      </select>

      <button onClick={agregarPerro}>Agregar Mascota</button>
    </div>
  );
};

export default FormularioSubirPerros;

