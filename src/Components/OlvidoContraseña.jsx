import { useState } from "react";
import "../styles/OlvidoContraseña.css";
import { getData } from "../services/fetch.js"; 

const OlvidoContraseña = () => {
  const [identificador, setIdentificador] = useState(""); // email o teléfono
  const [nuevaContraseña, setNuevaContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const usuarios = await getData("usuarios");
      const usuarioEncontrado = usuarios.find(
        (u) => u.email === identificador || u.telefono === identificador
      );

      if (!usuarioEncontrado) {
        setMensaje("❌ No se encontró ningún usuario con ese correo o teléfono.");
        return;
      }

      if (!nuevaContraseña.trim()) {
        setMensaje("⚠️ Debes ingresar una nueva contraseña.");
        return;
      }

      await fetch(`http://localhost:3001/usuarios/${usuarioEncontrado.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ contraseña: nuevaContraseña }),
      });

      setMensaje("✅ Contraseña restablecida correctamente. Ya puedes iniciar sesión.");
      setIdentificador("");
      setNuevaContraseña("");
    } catch (error) {
      console.error(error);
      setMensaje("❌ Hubo un error al restablecer la contraseña.");
    }
  };

  return (
    <div className="reset-box">
      <h2>🔑 Restablecer contraseña</h2>
      <form onSubmit={handleSubmit}>
        <label>Correo o Teléfono</label>
        <input
          type="text"
          value={identificador}
          onChange={(e) => setIdentificador(e.target.value)}
          placeholder="Ingresa tu correo o número de teléfono"
          required
        />

        <label>Nueva contraseña</label>
        <input
          type="password"
          value={nuevaContraseña}
          onChange={(e) => setNuevaContraseña(e.target.value)}
          placeholder="Ingresa tu nueva contraseña"
          required
        />

        <button type="submit">Restablecer</button>
      </form>

      {mensaje && <p className="mensaje">{mensaje}</p>}
    </div>
  );
};

export default OlvidoContraseña;

