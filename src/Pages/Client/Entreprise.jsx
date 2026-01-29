import React from "react";
import { FaBuilding, FaCheckCircle, FaEye, FaFileInvoice } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Entreprise() {
  const navigate = useNavigate();

  return (
    <div className="enterprise-page">

      {/* HERO */}
      <section className="enterprise-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Notre Entreprise</h1>
          <p>Innovation • Qualité • Fiabilité</p>
        </div>
      </section>

      {/* QUI SOMMES NOUS */}
      <section className="enterprise-section colored">
        <div className="container enterprise-row">
          <div className="enterprise-text">
            <div className="section-header">
              <FaBuilding className="section-icon" />
              <h2>Qui sommes-nous ?</h2>
            </div>
            <p>
              <strong>Active Build</strong> est une entreprise spécialisée dans les travaux de construction,
              menuiserie aluminium et PVC, aménagement intérieur et extérieur, vitrage,
              inox et solutions architecturales modernes.
              <br /><br />
              Nous accompagnons les <strong>professionnels</strong> et les <strong>particuliers</strong>  dans la réalisation
              de leurs projets avec des solutions sur mesure, durables, esthétiques et
              conformes aux normes de qualité les plus exigeantes.
            </p>

          </div>

          <div className="enterprise-image">
            <img src="src\assets\quisommenous.jpg" />
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="enterprise-section light">
        <div className="container enterprise-row reverse">

         

          <div className="enterprise-text">
            <div className="section-header">
              <FaCheckCircle className="section-icon" />
              <h2>Pourquoi nous choisir ?</h2>
            </div>

            <ul className="features-list">
              <li>✔ Large expertise en menuiserie, vitrage et aménagement</li>
              <li>✔ Matériaux de haute qualité certifiés</li>
              <li>✔ Respect des délais et engagement professionnel</li>
              <li>✔ Solutions personnalisées selon vos besoins</li>
              <li>✔ Équipe technique qualifiée</li>
              <li>✔ Excellent rapport qualité / prix</li>
            </ul>

          </div>
           
              <div className="enterprise-image">
              <img src="src\assets\Pourquoinouschoisir.jpg" alt="Pourquoi nous choisir" />
            </div>
        </div>
      </section>

      {/* DOMAINES D’ACTIVITE AVEC IMAGES */}
<section className="enterprise-section domains">
  <div className="container text-center">
    <h2>Nos Domaines d’Activité</h2>
    <p>Active Build intervient dans plusieurs secteurs pour répondre à tous vos besoins en construction et aménagement.</p>
    
    <div className="domains-grid">
      {[
        { title: "Menuiserie Aluminium & PVC", img: "src/assets/MenuiserieAluminium&PVC.jpg" },
        { title: "Cuisine Aluminium", img: "src/assets/CuisineAluminium.jpg" },
        { title: "Verre trempé", img: "src/assets/Verretrempé.jpg" },
        { title: "Inox", img: "src/assets/Inox.jpg" },
        { title: "Alucobond & Panneaux pub", img: "src/assets/Alucobond&Panneauxpub.jpg" },
        { title: "Mur rideau", img: "src/assets/Murrideau.jpg" },
        { title: "Faux plafond", img: "src/assets/Fauxplafond.jpg" },
        { title: "Forex", img: "src/assets/Forexmenuiserie.jpg" },
        { title: "Électricité et alarme", img: "src/assets/Électricitéetalarme.jpg" },
        { title: "Peinture intérieure & extérieure", img: "src/assets/Peintureintérieure&extérieure.jpg" },
      ].map((domain, index) => (
        <div className="domain-card" key={index}>
          <div className="domain-img">
            <img src={domain.img} alt={domain.title} />
          </div>
          <h4>{domain.title}</h4>
        </div>
      ))}
    </div>
  </div>
</section>



      {/* NOTRE VISION */}
      <section className="vision-section">
        <div className="vision-overlay"></div>
        <div className="vision-content">
          <FaEye className="vision-icon" />
          <h2>Notre Vision</h2>
          <hr />
          <p>
            Devenir une référence nationale dans le domaine de la construction
            et de l’aménagement moderne, en proposant des solutions innovantes,
            fiables et durables, tout en plaçant la satisfaction du client
            au cœur de notre engagement.
          </p>

        </div>
      </section>

      {/* CTA */}
      <section className="enterprise-cta premium">
        <h2>Besoin d’un devis personnalisé ?</h2>
        <button onClick={() => navigate("/contact")}>
          <FaFileInvoice /> Demander un devis
        </button>
      </section>

    </div>
  );
}

export default Entreprise;
