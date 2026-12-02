import { useState, useEffect } from "react";
import Item from "./Item.jsx";

const API = "http://localhost:3000/api/filmes";

function App() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Erro do server: " + res.status);
        return res.json();
      })
      .then((data) => setFilmes(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>A carregar...</p>;
  if (error) return <p style={{ color: "red" }}>Erro: {error}</p>;

  return (
    <main>
      <h1>FILM - Filmes Ilegais sem Licença ou Manutenção</h1>

      <ul>
        {filmes.map((filme) => (
          <Item key={filme.id} filme={filme} />
        ))}
      </ul>
    </main>
  );
}

export default App;