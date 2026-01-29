import React from "react";
import { Carousel, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

const slides = [
  {
    title: "Menuiserie Aluminium & PVC sur mesure",
    text: `Active Build réalise et fournit des solutions complètes en menuiserie aluminium et PVC :
portes, fenêtres, vitrines, balcons et volets roulants.
Nous utilisons des matériaux de haute qualité garantissant isolation, solidité,
durabilité et design moderne pour tous types de projets.`,
    img: "/slide1.jpg"
  },
  {
    title: "Aménagement intérieur & extérieur",
    text: `Nous proposons des solutions modernes pour l’aménagement de vos espaces :
cuisines en aluminium, faux plafonds (BA13, BA10, PVC), peinture intérieure et extérieure,
Forex décoratif et séparation, ainsi que panneaux Alucobond et signalétique publicitaire.`,
    img: "/slide2.jpg"
  },
  {
    title: "Vitrage, inox & solutions techniques",
    text: `Active Build intervient également dans le verre trempé (vitrines, douches, balcons),
les ouvrages en inox (rampes, garde-corps), murs rideaux,
ainsi que les systèmes électriques, vidéosurveillance et alarmes
pour des projets fiables, sécurisés et durables.`,
    img: "/slide3.jpg"
  }
];

  return (
    <Carousel fade interval={5000} pause={false} className="hero-carousel">
      {slides.map((slide, index) => (
        <Carousel.Item key={index}>
          <div className="hero-img-wrapper">
            <img
              className="d-block w-100 hero-img"
              src={slide.img}
              alt={slide.title}
            />
            <div className="hero-overlay"></div>
          </div>
          <Carousel.Caption className="hero-caption">
            <h2>{slide.title}</h2>
            <p>{slide.text}</p>
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => navigate("/products")}
            >
              En savoir Plus
            </Button>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default Hero;
