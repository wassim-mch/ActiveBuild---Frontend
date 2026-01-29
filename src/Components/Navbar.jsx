import { FaBars } from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/Logo.png"; // ajuste le chemin si besoin

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
      <div className="container">

        {/* Logo image */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src={logo}
            alt="Active Build"
            className="navbar-logo"
          />
        </Link>

        {/* Button mobile */}
        <button
          className="navbar-toggler text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <FaBars />
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">Accueil</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/entreprise">Entreprise</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/products">Nos Produits</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact</NavLink>
            </li>

          </ul>

          <Link to="/products" className="btn btn-devis ms-lg-3">
            Demander un devis
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
