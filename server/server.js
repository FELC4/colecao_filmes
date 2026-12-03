const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const FICHEIRO = path.join(__dirname, "filmes.json");

let filmes = JSON.parse(fs.readFileSync(FICHEIRO, "utf-8"));

function save() {
  fs.writeFileSync(FICHEIRO, JSON.stringify(filmes, null, 2));
}

app.get("/api/filmes", (req, res) => {
  res.json(filmes);
});

app.post("/api/filmes", (req, res) => {
  const { name, genre, minutes } = req.body;

  const semNome = typeof name !== "string" || name.trim() === "";
  const semGenero = typeof genre !== "string" || genre.trim() === "";
  const duracao = Number(minutes);
  const duracaoInvalida =
    minutes === undefined ||
    minutes === null ||
    minutes === "" ||
    Number.isNaN(duracao) ||
    duracao < 0;

  if (semNome || semGenero || duracaoInvalida) {
    return res.status(400).json({
      error: "Preenche o nome, o género e a duração (número maior ou igual a 0).",
    });
  }

  const novoId = filmes.length > 0 ? Math.max(...filmes.map((f) => f.id)) + 1 : 1;
  const novo = {
    id: novoId,
    name: name.trim(),
    genre: genre.trim(),
    minutes: duracao,
  };

  filmes.push(novo);
  save(); 
  res.status(201).json(novo);
});

app.delete("/api/filmes/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = filmes.findIndex((f) => f.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: "Filme não encontrado." });
  }

  filmes.splice(indice, 1);
  save();
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server a correr em http://localhost:${PORT}`);
});