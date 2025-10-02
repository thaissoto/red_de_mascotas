import { useState } from "react";
import "../styles/FormularioRegistro.css"
import { Link } from "react-router-dom";
import { postData } from "../services/fetch.js";
import { useNavigate } from "react-router-dom";
const FormularioRegistro = () => {
const [usuario, setUsuario] = useState("");
const [contraseña, setContraseña] = useState("");
const [email, setEmail] = useState("");
const [nombreCompleto, setNombreCompleto] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();

     const nuevoUsuario = {
      nombreCompleto:nombreCompleto,
      email:email,
      usuario:usuario,
      contraseña:contraseña,
      tipoUsuario: "usuario"
    };
    
    postData("usuarios",nuevoUsuario)
    alert("Usuario registrado con exito")
    navigate("/")
  };

  return (
    <div className="login-box">
        <div className="cont-logo-inicio">
          <img src="../src/imgs/logoInicio.png" />
        </div>

      <form>
        <label>Nombre completo</label>
        <input
          type="text"
          value={nombreCompleto}
          className="input-nombre"
          onChange={(e) => setNombreCompleto(e.target.value)}
          placeholder="Ingresa tu nombre"
          required
        />

        <label>Correo o celular</label>
        <input
          type="text"
          value={email}
          className="input-nombre"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Ingresa tu correo o celular"
          required
        />

       <label>Nombre de Usuario</label>
        <input
          type="text"
          value={usuario}
          className="input-nombre"
          onChange={(e) => setUsuario(e.target.value)}
          placeholder="Ingresa tu usuario"
          required
        />

        <label>Contraseña</label>
        <input
          type="password"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          placeholder="Ingresa tu contraseña"
          className="input-nombre"
          required
        />

    <button type="button" onClick={handleSubmit}>Registrarte</button>
    </form>
    
      <button className="Ya tienes cuenta">
        <Link className="enlace-registro" to={"/"}>
        Ya tienes cuenta?
        </Link>
        </button>
    </div>

  );
}
export default FormularioRegistro