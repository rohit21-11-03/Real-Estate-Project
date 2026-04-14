function Construction({ text }) {
  return (
    <section className="mb-5 text-center">
      <h2>Construction Updates</h2>

      <div className="alert alert-warning mt-3">
        {text}
      </div>
    </section>
  );
}

export default Construction;