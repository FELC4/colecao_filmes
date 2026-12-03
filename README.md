# colecao_filmes
---------------------------------------------------------------------------------------
# Coleção de Filmes

## 1. Tema e autores

O nosso tema é filmes. Cada filme tem um nome, um género, e uma duração em minutos.

| Aluno | Feature |
|-------|---------|
| Rodrigo Castanheira | Feature A: acrescentar filmes (rota POST e Formulario.jsx)    |
| Gian Andrade        | Feature B: explorar e apagar (rota DELETE, filtro e pesquisa) |

## 2. Como pôr a app a correr

Precisas de ter o Node.js e o Git instalados. Depois:

```
git clone https://github.com/NOME/colecao_filmes.git
cd colecao_filmes
```

Num primeiro terminal, arranca o server:

```
cd server
npm install
npm start
```

Num segundo terminal, arranca o client:

```
cd client
npm install
npm run dev
```

Abre http://localhost:5173 no browser. O server fica em http://localhost:3000.

## 3. API

Um filme tem este aspeto:

```json
{ "id": 1, "name": "Interstellar", "genre": "Ficção científica", "minutes": 169 }
```

| Rota | O que recebe | O que responde |
|------|--------------|----------------|
| GET /api/filmes | nada | 200 + lista de filmes |
| POST /api/filmes | `{ name, genre, minutes }` | 201 + o filme novo (com `id`); 400 + `{ error }` se faltar algo |
| DELETE /api/filmes/:id | o id no endereço | 204 sem corpo; 404 + `{ error }` se não existir |

## 4. Revisão do colega

**Rodrigo Castanheira sobre a Feature B:**
Cada filme tem um botão Apagar. Ao carregar, o client pede ao server para o remover.
Gostei da intuitividade/facilidade de dar "upload" a novos filmes sem muitos processos extra.
Poderia haver uma confirmação antes de avançar com a exclusão de algum titulo.

**Gian Andrade sobre a Feature A:**
É uma folha de pedidos, o cliente escreve um filme novo, entrega ao "empregado", e a "cozinha" guarda-o (exemplo).
Os filmes ficam bem organizados e nada desformatados independentemente do tamanho da janela.
Poderia ter opção de colar uma imagem na frente dos filmes para identificar melhor.

## 5. Registo da semana

| Dia | Quem fez o quê | O que nos bloqueou | Como resolvemos |
|-----|----------------|--------------------|-----------------|
| Dia 1 | **Rodrigo Castanheira:** funções iniciais (colocar filmes e interface inicial), desenvolvimento da API e da Feature A.<br>**Gian Andrade:** testes iniciais e correção de erros. | Não conseguimos fazer bem os commits através dos computadores da escola. | Enviámos os ficheiros alterados para as nossas máquinas pessoais e fizemos as alterações lá. |
| Dia 2 | **Rodrigo Castanheira:** testes finais e correção de erros.<br>**Gian Andrade:** desenvolvimento da Feature B, otimização e melhoria da interface, e escreveu o README. | Os commits dos computadores da escola continuaram a falhar e, a certa altura, o server não conseguia ligar-se. | Voltámos a trabalhar nas máquinas pessoais e, em último recurso, usámos inteligência artificial para perceber onde estaria o problema. |
