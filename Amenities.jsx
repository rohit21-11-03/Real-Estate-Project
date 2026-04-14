function Amenities({ text }) {
  return (
    <section className="mb-5">
      <h2 className="text-center mb-4">Amenities</h2>

      <div className="row">
        {text?.split(",").map((item, i) => (
          <div key={i} className="col-md-3 col-sm-6 mb-3">
            <div className="card text-center p-3 shadow-sm">
              <h5>{item.trim()}</h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Amenities;