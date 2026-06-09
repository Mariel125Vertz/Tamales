import { useState } from "react";
import { useNavigate } from "react-router-dom";
import portada from "../assets/portada.jpg";

function Login() {

  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = async (e) => {

    e.preventDefault();

    try {

      const respuesta = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nombre,
            password
          })
        }
      );

      const data = await respuesta.json();

      if (!respuesta.ok) {
        alert(data.mensaje);
        return;
      }

      // Guardar usuario en localStorage
      localStorage.setItem(
        "usuario",
        JSON.stringify(data.usuario)
      );

      if (data.usuario.rol === "admin") {
        navigate("/admin");
      }

      if (data.usuario.rol === "dueno") {
        navigate("/dueno");
      }

    } catch (error) {
      console.log(error);
    }

  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${portada})`
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <form
        onSubmit={iniciarSesion}
        className="relative z-10 w-[380px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl"
      >
        <h1 className="text-3xl font-bold text-amber-200 text-center mb-2">
          Bienvenido
        </h1>

        <p className="text-center text-amber-100/80 mb-6">
          Inicia sesión para continuar
        </p>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-amber-400"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-amber-400"
        />

        <button
          type="submit"
          className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-xl transition"
        >
          Entrar
        </button>

        <p className="text-xs text-center text-amber-100/60 mt-6">
          Sistema de pedidos • Tamales El Canalejo
        </p>
      </form>
    </div>
  );
}

export default Login;