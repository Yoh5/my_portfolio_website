import React from "react";
import { useLang, useT } from "../context/lang";

// Le héros portait une animation de titres de poste qui tournaient — « AI /
// Agent Engineer », puis trois variantes. C'est le dispositif le plus templaté
// du genre, et il n'apprend rien : un recruteur en déduit qu'on ne sait pas
// comment se nommer. À sa place, la thèse qui traverse tous les projets, et
// trois faits vérifiables.
//
// Les trois chiffres sont sourcés, pas estimés : le total de tests est la somme
// de ceux annoncés par les fiches projet (voir Projects.jsx), et chacun est
// contrôlable dans son dépôt. Un chiffre invérifiable sur une page d'accueil
// coûte plus qu'il ne rapporte.
//
// Il a changé une fois, le 31/10/2026, parce que Glass Box était donné pour
// privé alors que son dépôt est public depuis la soumission Nebius : 329 tests
// n'étaient comptés nulle part. Quand une fiche gagne ou perd un nombre, celui
// d'ici se recompte — sinon la page se contredit à deux écrans d'intervalle.
// Recompté le 05/11/2026, et trois fiches étaient fausses — ce total les
// sommait donc en silence. Les suites ont été exécutées, pas relues : Call
// First annonçait 146 tests et en passe 267 ; Runway annonçait 302 et en passe
// 309 ; Career Match affichait 208, c'est juste, c'est son README qui était
// resté à 199. Spend Mandate entre dans le compte avec ses 121.
//
// Recompté le 29/12/2026 : Data Cleaner passe de 33 à 379, et
// agent-identity-bench entre avec 318. 178 + 121 + 191 + 267 + 208 + 101 + 329
// + 309 + 379 + 318 = 2 401, sur dix projets. « Utilisés chaque jour » a été
// retiré : l'usage est confirmé, pas sa fréquence.
//
// Le titre disait « Le modèle lit. Le code décide. » C'est un bon principe pour
// certains projets, pas pour tous : ce qui les réunit, c'est la mesure.
const PREUVES = [
  {
    chiffre: { fr: "2 401", en: "2,401" },
    quoi: { fr: "tests sur 10 projets", en: "tests across 10 projects" },
  },
  {
    chiffre: "10/10",
    quoi: {
      fr: "risques OWASP pour agents, mesurés sur 5 modèles",
      en: "OWASP agentic risks, measured on 5 models",
    },
  },
  {
    chiffre: { fr: "Finaliste", en: "Finalist" },
    quoi: "KeeperHub Agent Economy 2026",
  },
];

const Hero = () => {
  const t = useT();
  const { lang } = useLang();

  const allerA = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const telechargerCV = () => {
    const lien = document.createElement("a");
    const suffixe = lang === "fr" ? "FR" : "EN";
    lien.href = `/my_portfolio_website/images/CV_Axel_AHO_${suffixe}.pdf`;
    lien.download = `CV_Axel_AHO_${suffixe}.pdf`;
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">
          {t({ fr: "Axel AHO — Ingénieur IA & agents", en: "Axel AHO — AI & agent engineer" })}
        </p>

        <h1 className="hero-these">
          {t({ fr: "Je construis des agents IA.", en: "I build AI agents." })}
          <br />
          <span className="highlight">
            {t({ fr: "Et je mesure s'ils tiennent.", en: "Then I measure if they hold." })}
          </span>
        </h1>

        <p className="hero-sous">
          {t({
            fr: "Un agent d'entretien en production, utilisé pour le recrutement, et des bancs qui attaquent mes propres agents. Un agent qui a l'air sûr et un agent qui l'est, ce n'est pas la même chose : je publie la différence, avec ses limites.",
            en: "An interview agent in production, used for recruiting, and test benches that attack my own agents. An agent that looks safe and an agent that is safe are not the same thing: I publish the difference, with its limits.",
          })}
        </p>

        <ul className="hero-preuves">
          {PREUVES.map((p) => (
            <li key={t(p.quoi)}>
              <strong>{t(p.chiffre)}</strong>
              <span>{t(p.quoi)}</span>
            </li>
          ))}
        </ul>

        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => allerA("projects")}>
            {t({ fr: "Voir les projets", en: "See the projects" })} →
          </button>
          <button className="btn btn-secondary" onClick={telechargerCV}>
            {t({ fr: "Télécharger le CV", en: "Download the CV" })}
          </button>
        </div>
      </div>

      {/* Le portrait est détouré : il n'a plus de fond à lui. La photo d'origine
          en portait un, blanc, qui donnait un aplat à 13,9:1 sur le thème sombre
          — l'objet le plus lumineux de la page, devant le titre — et qui
          disparaissait sur le thème clair, à 1,2:1. Un fond qui ne va avec aucun
          des deux thèmes se retire ; il ne se corrige pas en arrondissant ses
          coins. Le bas est fondu dans la page, sinon le détourage laisserait une
          coupe franche en travers du torse, flottant dans le vide.
          Régénérer avec `python scripts/detourer_portrait.py`.

          WebP pour tout le monde ou presque ; le PNG ne sert que de repli, donc
          une seule taille. `width`/`height` réservent la place pour que le texte
          ne saute pas pendant le chargement, et `fetchPriority` le fait venir
          tôt puisqu'il est au-dessus de la ligne de flottaison. */}
      <figure className="hero-portrait">
        <picture>
          <source
            type="image/webp"
            srcSet="/my_portfolio_website/images/axel-detoure-560.webp 560w, /my_portfolio_website/images/axel-detoure-787.webp 787w"
            sizes="(max-width: 60rem) 11rem, 18rem"
          />
          <img
            src="/my_portfolio_website/images/axel-detoure-560.png"
            sizes="(max-width: 60rem) 11rem, 18rem"
            width="560"
            height="797"
            fetchPriority="high"
            alt="Axel AHO, de face, les bras croisés."
          />
        </picture>
      </figure>
    </section>
  );
};

export default Hero;
