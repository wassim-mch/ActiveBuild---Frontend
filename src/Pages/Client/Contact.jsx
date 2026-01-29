import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <div className="overlay"></div>
        <h1>Contactez-nous</h1>
      </section>

      {/* SECTION PRINCIPALE */}
      <section className="contact-section container">

        <div className="contact-grid">

          {/* FORMULAIRE */}
          <div className="contact-form-box">
            <h2>Envoyez-nous un message</h2>

            <form>
              <div className="form-row">
                <input type="text" placeholder="Nom complet" required />
                <input type="email" placeholder="Adresse email" required />
              </div>

              <input type="text" placeholder="Sujet" required />

              <textarea rows="5" placeholder="Votre message..." required></textarea>

              <button type="submit">Envoyer le message</button>
            </form>
          </div>

          {/* INFOS + MAP */}
          <div className="contact-info-box">

            <div className="contact-info">
              <h2>Nos coordonnées</h2>

              <p><FaMapMarkerAlt /> Alger, Algérie</p>
              <p><FaPhoneAlt /> +213 775 978 586 / +213 560 453 533</p>
              <p><FaEnvelope /> ActiveBuild@gmail.com</p>
            </div>

            <div className="contact-map">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Alger&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Contact;
