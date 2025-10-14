import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Conectando con el backend...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000")
      .then((res) => res.json())
      .then((data) => setMessage(data.message || "Backend conectado ✅"))
      .catch(() => setMessage("Error al conectar con el backend ❌"));
  }, []);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "3rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>🐾 Plataforma de Servicios para Mascotas 🐾</h1>
      <p>{message}</p>
      <hr />
      <p>Próximamente: Login, Registro, Servicios y más...</p>
    </div>
  );
}

export default App;
