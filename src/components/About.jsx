import React, { useEffect, useRef } from "react";
import { useT } from "../context/lang";

const About = () => {
  const t = useT();
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <div className="about-container reveal about-no-image" ref={sectionRef}>
        <div className="about-content">
          <div className="about-header">
            <h2>{t({ fr: "À propos", en: "About" })}</h2>
          </div>

          <div className="about-text-full">
            <p className="lead">
              {t({
                fr: "Je suis Axel, étudiant ingénieur en intelligence artificielle et data à l'ISGA Casablanca. Je conçois des agents LLM qui planifient, utilisent des outils, mémorisent et s'auto-corrigent, puis je vérifie ce qu'ils font vraiment.",
                en: "I am Axel, an engineering student in artificial intelligence and data at ISGA Casablanca. I design LLM agents that plan, use tools, remember and correct themselves, then I check what they really do.",
              })}
            </p>

            <p>
              {t({
                fr: "Mon parcours à EPITECH Bénin et mon expérience en entreprise (Holokia, Orabank, Biris Technologie) m'ont permis de couvrir le cycle complet : de la conception d'un agent à son déploiement continu en production, sur une base backend et cloud solide.",
                en: "My time at EPITECH Benin and my work at Holokia, Orabank and Biris Technologie have taken me across the whole cycle: from designing an agent to deploying it continuously in production, on a solid backend and cloud foundation.",
              })}
            </p>

            <p>
              {t({
                fr: "Ce qui m'intéresse surtout, c'est la sécurité des agents et l'IA appliquée à la cybersécurité : attaquer un agent, mesurer ce qui l'arrête vraiment, et publier la limite avec le chiffre.",
                en: "What interests me most is agent security and AI applied to cybersecurity: attacking an agent, measuring what really stops it, and publishing the limit alongside the figure.",
              })}
            </p>
          </div>

          {/* Stats rapides optionnelles pour remplir l'espace */}
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">3+</span>
              <span className="stat-label">
                {t({ fr: "Années d'expérience", en: "Years of experience" })}
              </span>
            </div>
            <div className="stat-item">
              {/* Compté sur les fiches de Projects.jsx et de Recherche.jsx, pas
                  arrondi : 32 fiches projet, 7 travaux. À recompter à chaque
                  ajout. */}
              <span className="stat-number">32</span>
              <span className="stat-label">
                {t({ fr: "Projets publiés", en: "Published projects" })}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-number">7</span>
              <span className="stat-label">
                {t({ fr: "Travaux de recherche", en: "Research studies" })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;