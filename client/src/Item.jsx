function Item({ filme, onDelete }) {
  return (
    <li>
      <b>{filme.name}</b> — {filme.genre}, {filme.minutes} min
      {filme.minutes >= 150 && <span className="strong">longo</span>}{" "}
      <button onClick={() => onDelete(filme.id)}>Apagar</button>
    </li>
  );
}

export default Item;