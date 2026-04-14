function Hero({ text }) {
  return (
    <div
      className="text-white d-flex align-items-center justify-content-center"
      style={{
        height: "80vh",
        background:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="text-center">
        <h1 className="display-4">{text}</h1>
        <p className="lead">Luxury Living Redefined</p>
      </div>
    </div>
  );
}

export default Hero;