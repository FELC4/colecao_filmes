function Item({ filme, onDelete }) {
  return (
    <li data-genero={filme.genre}>
      <div className="info">
        <b className="titulo">{filme.name}</b>
        <span className="genero">{filme.genre}</span>
        <span className="duracao">{filme.minutes} min</span>
        {filme.minutes >= 150 && <span className="strong">longo</span>}
      </div>
      <button className="apagar" onClick={() => onDelete(filme.id)}>
        Apagar
      </button>
    </li>
  );
}

export default Item;
