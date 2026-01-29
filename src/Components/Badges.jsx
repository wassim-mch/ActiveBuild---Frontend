import React from "react";
import { FaTools, FaShieldAlt, FaBolt } from "react-icons/fa";


function Badges() {
  const items = [
    {
      icon: <FaTools />,
      title: "Qualité professionnelle",
      text: "Produits sélectionnés pour leur durabilité et performance."
    },
    {
      icon: <FaShieldAlt />,
      title: "Garantie & sécurité",
      text: "Matériaux certifiés et fabrication contrôlée."
    },
    {
      icon: <FaBolt />,
      title: "Installation rapide",
      text: "Produits prêts à poser et faciles à installer."
    }
  ];

  return (
    <section className="badges-section">
      <div className="badges-container">
        {items.map((item, index) => (
          <div className="badge-card" key={index}>
            <div className="badge-icon">{item.icon}</div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Badges;