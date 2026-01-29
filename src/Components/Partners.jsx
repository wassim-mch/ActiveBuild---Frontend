import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import prescripteurImg from "../assets/Prescripteur.jpg";
import revendeurImg from "../assets/Revendeur.jpg";
import particulierImg from "../assets/Particulier.jpg";

function Partners() {
  const partners = [
    {
      title: "Prescripteur",
      img: prescripteurImg,
      text: "Recommandez nos produits et solutions à vos clients professionnels."
    },
    {
      title: "Revendeur",
      img: revendeurImg,
      text: "Distribuez nos produits et augmentez votre catalogue d’offres."
    },
    {
      title: "Particulier",
      img: particulierImg,
      text: "Bénéficiez de nos produits pour vos projets personnels."
    }
  ];

  return (
    <section className="partners-section">
      <div className="partners-container">
        <h2 className="partners-title">Devenez partenaire de ACTIVE BUILD</h2>

        <Swiper
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 }
          }}
        >
          {partners.map((partner, index) => (
            <SwiperSlide key={index}>
              <div className="partner-card">
                <div className="partner-img">
                  <img src={partner.img} alt={partner.title} />
                </div>
                <h3>{partner.title}</h3>
                <p>{partner.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="partners-buttons">
          <button className="btn btn-orange" onClick={() => window.location.href="/products"}>
            Voir ce que nous vendons
          </button>
          <button className="btn btn-outline-light" onClick={() => window.location.href="/contact"}>
            Nous contacter
          </button>
        </div>
      </div>
    </section>
  );
}

export default Partners;
