import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaBox, FaList, FaShoppingCart, FaSignOutAlt, FaTimes, FaUser } from "react-icons/fa";

export default function AdminSidebar({ isOpen, closeSidebar }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      
      {/* Header sidebar */}
      <div className="sidebar-header">
        <div className="logo">Active Build</div>

        {/* Bouton fermer mobile */}
        <button className="close-btn" onClick={closeSidebar}>
          <FaTimes />
        </button>
      </div>

      <NavLink to="/admin/dashboard" className="menu-link" onClick={closeSidebar}>
        <FaHome /> <span>Dashboard</span>
      </NavLink>

      <NavLink to="/admin/products" className="menu-link" onClick={closeSidebar}>
        <FaBox /> <span>Produits</span>
      </NavLink>

      <NavLink to="/admin/categories" className="menu-link" onClick={closeSidebar}>
        <FaList /> <span>Catégories</span>
      </NavLink>
      <NavLink to="/admin/devis" className="menu-link" onClick={closeSidebar}>
        <FaList /> <span>Devis</span>
      </NavLink>
      <NavLink to="/admin/commandes" className="menu-link" onClick={closeSidebar}>
        <FaShoppingCart /> <span>Commandes</span>
      </NavLink>
     
      <NavLink to="/admin/profile" className="menu-link" onClick={closeSidebar}>
        <FaUser /> <span>Profil</span>
      </NavLink>

      <button onClick={logout} className="logout-btn">
        <FaSignOutAlt /> Déconnexion
      </button>
    </div>
  );
}
