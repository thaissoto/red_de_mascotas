import { useState, useEffect } from "react";
import "../styles/PaginaPrincipal.css";
import { Link } from "react-router-dom";
import { getData } from "../services/fetch.js";

const PaginaPrincipal = () => {
  const [zona, setZona] = useState("");
  const [mascotas, setMascotas] = useState([]);
  const [publicaciones, setPublicaciones] = useState([]);

  useEffect(() => {
    fetchPublicaciones();
  }, []);

  const fetchPublicaciones = async () => {
    const data = await getData("mascotas");
    setPublicaciones(data || []);
    setMascotas(data || []);
  };

  const handleBuscar = (e) => {
    e.preventDefault();
    if (zona.trim() === "") {
      setMascotas(publicaciones);
      return;
    }
    const resultados = publicaciones.filter((m) =>
      m.zona.toLowerCase().includes(zona.toLowerCase())
    );
    setMascotas(resultados);
  };

<div className="publicaciones">
  {mascotas.map((m) => (
    <div key={m.id} className="card">
      <h3>{m.nombrePerro}</h3>
      <p><strong>Estado:</strong> {m.estado}</p>
      <p><strong>Zona:</strong> {m.zona}</p>
      {m.imgReporte && (
        <img src={m.imgReporte} alt={m.nombrePerro} width="200" style={{ borderRadius: "10px" }} />
      )}
    </div>
  ))}
  
</div>
  return (
    <div className="inicio-container">
      <h1>🐾 Red de Apoyo para Mascotas Perdidas</h1>

      {/* 🔹 Botones de navegación */}
      <div className="nav-buttons">
        <Link to="/reportes">
          <button>👤 Perfil</button>
        </Link>
        <Link to="/mascotas">
          <button>📢 Publicar</button>
        </Link>
      </div>

      {/* 🔎 Buscador */}
      <form className="buscador" onSubmit={handleBuscar}>
        <input
          type="text"
          value={zona}
          onChange={(e) => setZona(e.target.value)}
          placeholder="Buscar por zona"
        />
        <button type="submit">Buscar</button>
      </form>
    </div>
  );
};



export default PaginaPrincipal;
