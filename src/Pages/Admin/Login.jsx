import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../Api/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/login", {
        email,
        password,
      });

      // Sauvegarder le token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.data));

      setMessage("Connexion réussie");
      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      setMessage("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h3>Connexion Admin</h3>

        {message && <div className="alert alert-info">{message}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            className="form-control"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary w-100">
            Se connecter
          </button>
        </form>
      </div>

      <button
        className="btn-return-site"
        onClick={() => (window.location.href = "/")}
      >
        ← Retour au site
      </button>
    </div>
  );
}
