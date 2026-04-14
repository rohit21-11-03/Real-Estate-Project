const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "Client"
});

// LOGIN
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({ success: true });
  }
  res.status(401).json({ success: false });
});

// GET CONTENT
app.get("/api/content", (req, res) => {
  db.query("SELECT * FROM content", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// UPDATE CONTENT
app.post("/api/content", (req, res) => {
  const { section, text } = req.body;

  if (!section) {
    return res.status(400).json({ error: "Section is required" });
  }

  db.query(
    "UPDATE content SET text=? WHERE section=?",
    [text, section],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

app.listen(5000, () => console.log("Server running on port 5000"));