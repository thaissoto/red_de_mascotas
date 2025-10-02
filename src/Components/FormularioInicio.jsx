import { useState } from "react";
import "../styles/FormularioInicio.css"
import { Link, useNavigate } from "react-router-dom";
import { getData, postData } from "../services/fetch.js";

const FormularioInicio = () => {
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [listaUsuarios,setListaUsuarios] = useState([])
  const navigate = useNavigate()
  const handleSubmit = async () => {
    const registados = await getData("usuarios")
    console.log(registados);
    
    setListaUsuarios(registados)
    const usuarioValido = registados.find((usuarioIniciado)=>usuarioIniciado.usuario == usuario && usuarioIniciado.contraseña == contraseña)
     
    if (usuarioValido) {
      alert("usuario valido")
      localStorage.setItem("usuario",JSON.stringify(usuarioValido))
      navigate("/principal")
      return
    }
  };

  return (
    <div className="login-box">
      <div className="cont-logo-inicio">
        <img src="../src/imgs/logoInicio.png"/>
      </div>
      <form>
        <label>Usuario</label>
        <input
          type="text"
          value={usuario}
          className="input-nombre"
          onChange={(e) => setUsuario(e.target.value)}
          placeholder="Ingresa tu usuario"
        />
        <label>Contraseña</label>
        <input
          type="password"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          placeholder="Ingresa tu contraseña"
          className="input-nombre"
        />
        <button type="button" onClick={handleSubmit}>Iniciar Sesión</button>
       <Link className="enlace-olvido" to={"/olvido"}>
          ¿Olvidaste tu contraseña?
        </Link>
        <div className="paw-container">
          <span>🐾</span>
          <span>🐾</span>
          <span>🐾</span>
          <span>🐾</span>
          <span>🐾</span>
          <span>🐾</span>
          <span>🐾</span>
        </div>

      </form>
      <button className="crear-cuenta">
        <Link className="enlace-registro" to={"/registro"}>
          Crear cuenta nueva
        </Link>
      </button>
    </div>

  );
};

export default FormularioInicio