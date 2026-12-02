function Item({ filme }) {
  return (
    <li>
      <b>{filme.name}</b> — {filme.genre}, {filme.minutes} min
      {filme.minutes >= 150 && <span className="strong">longo</span>}
    </li>
  );
}

export default Item;