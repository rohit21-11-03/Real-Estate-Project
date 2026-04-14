import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const login = () => {
    API.post("/auth/login", { email, password })
      .then(() => {
        localStorage.setItem("isLoggedIn", "true"); // ✅ save login
        nav("/dashboard");
      })
      .catch(() => alert("Invalid credentials"));
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <input className="form-control mb-2" placeholder="Email"
        onChange={e => setEmail(e.target.value)} />

      <input type="password" className="form-control mb-2" placeholder="Password"
        onChange={e => setPassword(e.target.value)} />

      <button className="btn btn-primary" onClick={login}>
        Login
      </button>
    </div>
  );
}

export default AdminLogin;