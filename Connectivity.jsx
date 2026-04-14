function Connectivity({ text }) {
  return (
    <section className="mb-5">
      <h2 className="text-center mb-4">Connectivity</h2>

      <ul className="list-group">
        {text?.split(",").map((item, i) => (
          <li key={i} className="list-group-item">
            {item.trim()}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Connectivity;