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

app.listen(PORT, () => {
  console.log(`Server a correr em http://localhost:${PORT}`);
});