import React from "react";
import { FaFacebookF, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/Logo.png"; 

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo + description */}
        <div className="footer-brand">
          <img src={logo} alt="Active Build" className="footer-logo" />

          <p>
            Active Build propose les meilleures solutions en aluminium et PVC pour vos projets.
            Qualité, durabilité et design moderne.
          </p>
        </div>

        {/* Liens rapides */}
        <div className="footer-links">
          <h4>Liens rapides</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/products">Produits</Link></li>
            <li><Link to="/entreprise">À propos</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Coordonnées */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>123 Rue des Projets, Alger, Algérie</p>
          <p>Téléphone : +213 775 978 586 / +213 560 453 533</p>
          <p>Email : ActiveBuild@gmail.com</p>
        </div>

        {/* Réseaux sociaux */}
        <div className="footer-social">
          <h4>Suivez-nous</h4>
          <div className="social-icons">
  <a href="https://facebook.com" target="_blank" rel="noreferrer">
    <FaFacebookF />
  </a>

  <a href="mailto:ActiveBuild@gmail.com">
    <FaEnvelope />
  </a>

  <a
    href="https://maps.app.goo.gl/r1CBaMNAEd9cG2WY7"
    target="_blank"
    rel="noreferrer"
  >
    <FaMapMarkerAlt />
  </a>
</div>

        </div>

      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Active Build. Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;
