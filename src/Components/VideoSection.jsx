import React from "react";
// Import des vidéos depuis le dossier assets
import video1 from "../assets/Video1.mp4";
import video2 from "../assets/Video2.mp4";

function VideoSection() {
  const sections = [
    {
      title: "Solutions complètes pour vos projets de construction et décoration",
      text: `Active Build accompagne tous vos projets, du concept à la réalisation. 
Nous proposons des solutions sur mesure pour l’aménagement intérieur et extérieur, 
alliant qualité, design moderne et durabilité, pour répondre aux besoins des particuliers et des professionnels.`,
      videoUrl: video1,
      reverse: false
    },
    {
      title: "Expertise technique et innovation pour vos espaces",
      text: `Notre équipe met en œuvre des techniques professionnelles dans tous les domaines : 
structures, revêtements, finitions et installations techniques. 
Nous garantissons des réalisations fiables, esthétiques et sécurisées pour tous types de bâtiments.`,
      videoUrl: video2,
      reverse: true
    }
  ];

  return (
    <section className="video-section">
      {sections.map((sec, index) => (
        <div className={`video-row ${sec.reverse ? "reverse" : ""}`} key={index}>
          <div className="video-text">
            <h2>{sec.title}</h2>
            <p>{sec.text}</p>
            <button className="btn btn-orange" onClick={() => window.location.href="/products"}>
              Voir nos produits
            </button>
          </div>
          <div className="video-wrapper">
            <video
              src={sec.videoUrl}
              autoPlay={true}
              loop={true}
              muted={true}
              playsInline
            />
          </div>
        </div>
      ))}
    </section>
  );
}

export default VideoSection;
