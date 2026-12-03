import { useState } from "react";

const API = "http://localhost:3000/api/filmes";
const GENEROS = ["Ação", "Animação", "Comédia", "Drama", "Ficção científica", "Terror"];

function Formulario({ onAdd }) {
  const [name, setName] = useState("");
  const [genre, setGenre] = useState("");
  const [minutes, setMinutes] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSending(true);

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, genre, minutes }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
      } else {
        onAdd(data);
        setName("");
        setGenre("");
        setMinutes("");
      }
    } catch {
      setError("Não consegui falar com o server.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />{" "}
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">Escolhe o género</option>
        {GENEROS.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>{" "}
      <input
        type="number"
        placeholder="Minutos"
        value={minutes}
        onChange={(e) => setMinutes(e.target.value)}
      />{" "}
      <button type="submit" disabled={sending}>
        {sending ? "A enviar..." : "Adicionar"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default Formulario;