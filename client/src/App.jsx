import { useState, useEffect } from "react";
import Item from "./Item.jsx";
import Formulario from "./Formulario.jsx";

const API = "http://localhost:3000/api/filmes";

function App() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [genero, setGenero] = useState("");
  const [pesquisa, setPesquisa] = useState("");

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

function adicionar(novo) {
  setFilmes((anteriores) => [...anteriores, novo]);
}

async function apagar(id) {
  setDeleteError("");
  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.status === 204) {
      setFilmes((anteriores) => anteriores.filter((f) => f.id !== id));
    } else {
      const data = await res.json();
      setDeleteError(data.error);
    }
  } catch {
    setDeleteError("Não consegui falar com o server.");
  }
}

  const generos = [...new Set(filmes.map((f) => f.genre))];
  const visiveis = filmes.filter(
    (f) =>
      (genero === "" || f.genre === genero) &&
      f.name.toLowerCase().includes(pesquisa.trim().toLowerCase())
  );

  if (loading) return <main><p className="contagem">A carregar...</p></main>;
  if (error) return <main><p className="erro">Erro: {error}</p></main>;

  return (
    <main>
      <h1>FILM - Filmes Ilegais sem Licença ou Manutenção</h1>
      <Formulario onAdd={adicionar} />
      <div className="filtros">
        <select value={genero} onChange={(e) => setGenero(e.target.value)}>
          <option value="">Todos os géneros</option>
          {generos.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>{" "}
        <input
          placeholder="Pesquisar por nome"
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />
      </div>
      <p className="contagem">
        A mostrar {visiveis.length} de {filmes.length}
      </p>
      {deleteError && <p className="erro">{deleteError}</p>}
      <ul>
        {visiveis.map((filme) => (
          <Item key={filme.id} filme={filme} onDelete={apagar} />
        ))}
      </ul>
    </main>
  );
}

export default App;