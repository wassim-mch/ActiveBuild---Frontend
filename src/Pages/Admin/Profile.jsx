import { useEffect, useState } from "react";
import { getAdminProfile, updateAdminProfile } from "../../Api/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function AdminProfile() {
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getAdminProfile().then(res => {
      setEmail(res.data.email);
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await updateAdminProfile({
        email,
        current_password: currentPassword,
        new_password: newPassword,
        new_password_confirmation: confirmPassword
      });

      setMessage("Profil mis à jour avec succès");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la mise à jour");
    }
  };

  return (
    <div className="admin-profile-page">
        <div className="profile-card">
      <h2>Profil Administrateur</h2>

      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}

      <form onSubmit={submit} className="profile-form">

        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} required />

        <label>Ancien mot de passe</label>
        <div className="password-field">
          <input
            type={show ? "text" : "password"}
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
          />
          <span onClick={() => setShow(!show)}>
            {show ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <label>Nouveau mot de passe</label>
        <input
          type={show ? "text" : "password"}
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
        />

        <label>Confirmer mot de passe</label>
        <input
          type={show ? "text" : "password"}
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
        />

        <button type="submit">Mettre à jour</button>

      </form>
    </div>
    </div>
  );
}
