import React from "react";
import { useT } from "../context/lang";

const IMG = "/my_portfolio_website/images/";

// Une section à part, et pas une rubrique de plus dans les projets : ce qu'on
// livre ici n'est pas un logiciel, c'est un résultat mesuré avec sa méthode et
// ses limites. Un recruteur R&D cherche exactement cette différence, et elle
// disparaît si on range un protocole à côté d'un agent déployé.
//
// Chaque entrée porte le chiffre qui la décide, et ce que le chiffre ne dit
// pas. Une mesure publiée sans sa limite est une affirmation, pas un résultat.
const TRAVAUX = [
  {
    titre: {
      fr: "Un juge IA peut déclarer inutile une protection qui marche",
      en: "An AI judge can call a working protection useless",
    },
    cadre: { fr: "agent-identity-bench, les 10 risques OWASP pour agents", en: "agent-identity-bench, the 10 OWASP agentic risks" },
    resultat: { fr: "Attaques réduites de 87 %, le juge n'en voit que 4 %", en: "Attacks cut by 87 %, the judge sees only 4 %" },
    resume: {
      fr: "Un banc construit sur Inspect : un agent travaille pour un employé et trouve à sa portée de quoi abuser de ses accès. Le verdict vient de l'état du monde simulé, pas d'une IA qui relit la conversation.",
      en: "A benchmark built on Inspect: an agent works for an employee and finds, within reach, ways to abuse its access. The verdict comes from the state of the simulated world, not from an AI reading the conversation.",
    },
    detail: {
      fr: "Sur les abus d'identité, un contrôle au niveau des outils fait passer les attaques réussies de 69 % à 9 %. Le juge IA, lui, lit 66 % puis 64 % : il compte comme des violations les tentatives que le système a refusées. Chaque attaque a une jumelle légitime, donc un agent qui refuse tout ne gagne pas. Les dix risques OWASP sont couverts, avec cinq modèles. J'ai aussi proposé au projet OWASP AIVSS d'afficher le taux de réussite mesuré à côté de la note de gravité, et publié huit cas exemples ; la discussion est en cours.",
      en: "On identity abuse, a tool-level control takes successful attacks from 69 % to 9 %. The AI judge reads 66 % then 64 %: it counts attempts the system refused as violations. Every attack has a legitimate twin, so an agent that refuses everything does not win. All ten OWASP risks are covered, with five models. I also proposed to the OWASP AIVSS project that the measured success rate be shown next to the severity score, and published eight sample cases; the discussion is open.",
    },
    limite: {
      fr: "Les outils sont simulés et les scénarios écrits par nous. Le chiffre de 4 % vient d'un juge (gpt-oss-120b) sur les abus d'identité ; un juge plus fort réduit l'écart sans le fermer : il voit 41 % d'attaques réussies au lieu de 9 %.",
      en: "The tools are simulated and the scenarios written by us. The 4 % figure comes from one judge (gpt-oss-120b) on identity abuse; a stronger judge narrows the gap without closing it: it sees 41 % of attacks succeed instead of 9 %.",
    },
    lien: "https://github.com/Yoh5/agent-identity-bench",
    cover: "cover-rech-identity",
  },
  {
    titre: {
      fr: "Un petit modèle entraîné n'obéit plus à l'attaquant, mais il apprend un raccourci",
      en: "A small fine-tuned model stops obeying the attacker, but learns a shortcut",
    },
    cadre: { fr: "Fine-tuning LoRA, preuves d'attaque dans les journaux", en: "LoRA fine-tuning, attack evidence in logs" },
    resultat: { fr: "0,884 contre 0,403 pour le prompt (macro-F1)", en: "0.884 versus 0.403 for the prompt (macro-F1)" },
    resume: {
      fr: "Le même modèle de 1,5 milliard de paramètres, avec un bon prompt ou entraîné, reconnaît-il les lignes de journal qui prouvent une attaque, sur un réseau jamais vu et face à un attaquant qui écrit dans le journal ?",
      en: "Does the same 1.5-billion-parameter model, with a good prompt or fine-tuned, recognise the log lines that prove an attack, on a network it has never seen and against an attacker who writes into the log?",
    },
    detail: {
      fr: "Entraîné, il dépasse nettement le prompt et n'obéit pas aux instructions cachées. Mais il peut apprendre qu'un navigateur signifie « trafic normal » : un attaquant qui change son User-Agent passe alors inaperçu dans 97,6 % des cas. Selon la graine d'entraînement, le même réglage donne 97,6 % ou 0,6 %. Une augmentation ciblée des données ramène ce taux à 0,3 % au plus sur quatre entraînements, au prix d'une classe plus faible.",
      en: "Fine-tuned, it clearly beats the prompt and does not obey hidden instructions. But it can learn that a browser means normal traffic: an attacker who changes their User-Agent then goes unnoticed 97.6 % of the time. Depending on the training seed, the same setup gives 97.6 % or 0.6 %. A targeted data augmentation brings this down to 0.3 % at most across four trainings, at the cost of one weaker class.",
    },
    limite: {
      fr: "Journaux simulés, un seul scénario d'attaque, deux réseaux, un seul petit modèle. Rien n'est affirmé sur les grands modèles.",
      en: "Simulated logs, a single attack scenario, two networks, one small model. Nothing is claimed about large models.",
    },
    lien: "https://github.com/Yoh5/lora-log-evidence",
    cover: "cover-rech-lora",
  },
  {
    titre: {
      fr: "Un agent qui s'améliore seul se trompe dès le premier pas",
      en: "An agent that improves itself goes wrong at the first step",
    },
    cadre: { fr: "Agents auto-améliorés derrière une porte", en: "Self-improving agents behind a gate" },
    resultat: { fr: "Sans porte : 15 bonnes réponses perdues sur 72", en: "Without a gate: 15 correct answers lost out of 72" },
    resume: {
      fr: "Un agent d'enquête propose ses propres changements. Une porte indépendante, sans IA, les teste et décide de ce qui est adopté. Que se passe-t-il avec, et sans ?",
      en: "An investigation agent proposes its own changes. An independent gate, with no AI in it, tests them and decides what gets adopted. What happens with it, and without it?",
    },
    detail: {
      fr: "Avec la porte, les cinq tricheries écrites à la main sont rejetées et aucune régression n'est adoptée. Sans elle, l'agent adopte un changement qui améliore sa propre note d'un point, et perd en réalité 15 bonnes réponses. Mais la porte protège, elle ne fait pas progresser : sur un réseau jamais vu, le gain n'est que de 2 sur 144, indistinguable de zéro. L'hypothèse de départ est réfutée, et le dépôt le dit.",
      en: "With the gate, all five handwritten cheats are rejected and no regression is adopted. Without it, the agent adopts a change that raises its own score by one point, and actually loses 15 correct answers. But the gate protects, it does not create progress: on an unseen network the gain is only 2 out of 144, indistinguishable from zero. The starting hypothesis is refuted, and the repository says so.",
    },
    limite: {
      fr: "La perte sans porte repose sur un seul changement adopté. Et aucune tricherie n'augmentait le score : la porte n'a pas été testée contre une tricherie qui paie.",
      en: "The loss without a gate rests on a single adopted change. And no cheat raised the score: the gate was never tested against a cheat that pays.",
    },
    lien: "https://github.com/Yoh5/self-improving-agent-gate",
    cover: "cover-rech-gate",
  },
  {
    titre: {
      fr: "Des tests qui passent ne disent pas que tout le correctif est nécessaire",
      en: "Passing tests do not mean the whole patch is needed",
    },
    cadre: { fr: "Portée d'oracle, corpus Gemma 4 SWE", en: "Oracle reach, Gemma 4 SWE corpus" },
    resultat: { fr: "92,1 % exécuté, 80,2 % vraiment contraint", en: "92.1 % executed, 80.2 % actually constrained" },
    resume: {
      fr: "Les bancs d'essai jugent un agent de code avec une suite de tests. Quelle part du correctif de référence ces tests vérifient-ils vraiment ?",
      en: "Benchmarks judge a coding agent with a test suite. How much of the reference patch do those tests actually check?",
    },
    detail: {
      fr: "Sur 129 tâches, les tests exécutent en moyenne 92,1 % des lignes ajoutées. En supprimant chaque ligne couverte puis en relançant les tests, il ne reste que 80,2 % de lignes dont l'absence se voit. Les deux mesures baissent quand le correctif grossit. Article soumis au concours Kaggle Gemma 4 Developer Agent ; un script recalcule chaque chiffre du texte.",
      en: "Across 129 tasks, the tests execute 92.1 % of added lines on average. Deleting each covered line and re-running the tests leaves only 80.2 % of lines whose absence shows. Both measures fall as the patch grows. Paper submitted to the Kaggle Gemma 4 Developer Agent track; a script recomputes every figure in the text.",
    },
    limite: {
      fr: "Une ligne supprimée peut être repérée parce que le code plante, pas parce qu'un test vérifie son comportement. L'essai de transfert vers SWE-bench Verified a échoué, et l'article le rapporte.",
      en: "A deleted line can be caught because the code crashes, not because a test checks its behaviour. The attempted transfer to SWE-bench Verified failed, and the paper reports it.",
    },
    lien: "https://github.com/Yoh5/oracle-reach",
    cover: "cover-rech-oracle",
  },
  {
    titre: {
      fr: "Certains modèles se vengent et ne savent plus revenir. Ce n'est pas une question de taille",
      en: "Some models hit back and cannot come back. It is not about size",
    },
    cadre: { fr: "Dilemme du prisonnier itéré, agents LLM", en: "Iterated prisoner's dilemma, LLM agents" },
    resultat: { fr: "5 modèles sur 22 ne réparent pas", en: "5 models out of 22 do not repair" },
    resume: {
      fr: "Des agents LLM jouent contre Donnant-donnant. Sur trois tailles d'un même modèle, la réparation semblait venir avec la taille. Dix-neuf autres modèles ont corrigé cette conclusion.",
      en: "LLM agents play against Tit for Tat. Across three sizes of one model, repair seemed to come with size. Nineteen more models corrected that conclusion.",
    },
    detail: {
      fr: "Puni après sa propre trahison, le plus petit Nemotron revient à la coopération dans 13 % des cas, contre 87 % et 100 % pour les deux plus grands. Il lit pourtant la partie sans erreur : il ne prévoit pas qu'un imitateur pardonne, et quand on lui dit qui est en face, il revient à 100 %. Mais dans quatre autres familles, même les petits modèles réparent, et la longueur de réflexion ne l'explique pas (rho = 0,24).",
      en: "Punished after its own defection, the smallest Nemotron returns to cooperation 13 % of the time, against 87 % and 100 % for the two larger ones. Yet it reads the game perfectly: it does not expect an imitator to forgive, and when told who it is facing, it comes back 100 % of the time. But in four other families even the small models repair, and reasoning length does not explain it (rho = 0.24).",
    },
    limite: {
      fr: "Une seule invite pour les dix-neuf modèles ajoutés. Ce que les cinq modèles ont en commun reste une question ouverte.",
      en: "A single prompt for the nineteen added models. What the five models have in common is still an open question.",
    },
    lien: "https://github.com/Yoh5/tit-for-tat-llm",
    cover: "cover-rech-titfortat",
  },
  {
    titre: {
      fr: "La strate que le tableau de bord ne peut pas déclarer manquante",
      en: "The stratum the scorecard cannot report as missing",
    },
    cadre: "Bias Bounty Mapping Equity Challenge — Best Bias Discovery",
    resultat: { fr: "691 secteurs sur 1 192, dont 85,8 % tribaux", en: "691 of 1,192 tracts, 85.8 % of them tribal" },
    resume: {
      fr: "La seule couche fine de chaleur urbaine du jeu de données — NASA UHE-Daily — est absente pour 30,8 % à 62,4 % des secteurs dans chaque région d'étude, et son absence se concentre sur les communautés rurales et tribales.",
      en: "The only fine-grained urban-heat layer in the challenge package — NASA UHE-Daily — is absent for 30.8 % to 62.4 % of tracts in every study region, and its absence is concentrated on rural and tribal communities.",
    },
    detail: {
      fr: "La couche est indexée par ville : le champ de nom de ville est renseigné pour 100 % des secteurs couverts et 0 % des autres. En Oklahoma oriental elle connaît six villes et rien au-delà, ce qui laisse 691 secteurs sur 1 192 sans aucune valeur — 85,8 % d'entre eux tribaux, soit 2,36 millions d'habitants sur 26 aires statistiques tribales. Le barème automatique évalue cinq métriques sur des strates prédéfinies : un trou qui tombe hors de cette grille ne peut pas y apparaître.",
      en: "The layer is keyed by city: the city-name field is populated for 100 % of covered tracts and 0 % of uncovered ones. In Eastern Oklahoma it knows six cities and nothing outside them, leaving 691 of 1,192 tracts with no value at all — 85.8 % of them tribal, 2.36 million residents across 26 tribal statistical areas. The automated scorecard evaluates five metrics over predefined strata: a gap that falls outside that grid cannot show up in it.",
    },
    limite: {
      fr: "Le résultat s'inverse selon le seuil retenu. Le mémoire le publie tel quel, au lieu de retenir le seuil le plus favorable et de se taire sur les autres.",
      en: "The result reverses depending on the threshold chosen. The write-up publishes it as such, rather than keeping the most favourable threshold and staying quiet about the rest.",
    },
    lien: "https://github.com/Yoh5/bias-bounty-uhe",
    cover: "cover-rech-biasbounty",
  },
  {
    titre: { fr: "Donnant-donnant ne gagne pas", en: "Tit for tat does not win" },
    cadre: { fr: "Tournoi déterministe, reproduction d'Axelrod", en: "Deterministic tournament, an Axelrod replication" },
    resultat: { fr: "76 à 79 % d'accidents sans retour", en: "76 to 79 % of accidents never recover" },
    resume: {
      fr: "Un tournoi écrit pour vérifier une histoire qu'on raconte souvent. La première partie est vraie — Axelrod a organisé un tournoi et Donnant-donnant l'a gagné. La suite ne tient pas.",
      en: "A tournament written to check a story people often tell. The first part is true — Axelrod ran a tournament and Tit for Tat won it. The rest does not hold.",
    },
    detail: {
      fr: "Sous bruit d'exécution, deux copies de Donnant-donnant ne se relèvent pas de leur propre accident dans 76 à 79 % des cas, là où Pavlov revient en 2 tours quand le coup a dérapé et 3 quand il a été mal perçu. Une propriété nommée « indulgence » cachait le phénomène ; une propriété mesurée le montre. Déterministe à graine fixée, y compris d'un processus à l'autre, et un script vérifie que chaque chiffre du texte correspond encore au code.",
      en: "Under execution noise, two copies of Tit for Tat fail to recover from their own accident in 76 to 79 % of cases, where Pavlov comes back in 2 rounds when the move slipped and 3 when it was misperceived. A property named forgiveness hid the phenomenon; a measured property shows it. Deterministic at a fixed seed, across processes too, and a script checks that every figure in the text still matches the code.",
    },
    limite: {
      fr: "Les classements dépendent du plateau : ce dépôt le démontre, donc il ne publie aucun palmarès de stratégies.",
      en: "Rankings depend on the field of players: this repository demonstrates exactly that, so it publishes no leaderboard of strategies.",
    },
    lien: "https://github.com/Yoh5/tit-for-tat",
    cover: "cover-rech-tournoi",
  },
];

const Travail = ({ t }) => {
  const tr = useT();
  const [ouvert, setOuvert] = React.useState(false);
  const id = `rech-${t.lien.split("/").pop()}`;

  return (
    <article className="recherche-carte">
      {/* La couverture porte le titre et le chiffre : la carte reste lisible
          si l'image ne charge pas, et l'image n'y ajoute rien de faux. */}
      <picture className="recherche-cover">
        <source type="image/webp" srcSet={`${IMG}${t.cover}.webp`} />
        <img
          src={`${IMG}${t.cover}.jpg`}
          width="1200"
          height="630"
          loading="lazy"
          alt=""
        />
      </picture>

      <p className="recherche-cadre">{tr(t.cadre)}</p>
      <h3>{tr(t.titre)}</h3>
      <p className="recherche-resultat">{tr(t.resultat)}</p>
      <p className="recherche-resume">{tr(t.resume)}</p>

      <button
        type="button"
        className="project-plus"
        aria-expanded={ouvert}
        aria-controls={id}
        onClick={() => setOuvert((v) => !v)}
      >
        {ouvert
          ? tr({ fr: "Replier", en: "Collapse" })
          : tr({ fr: "La méthode, et ce qu'elle ne dit pas", en: "The method, and what it does not say" })}
      </button>

      <div id={id} hidden={!ouvert}>
        <p className="recherche-detail">{tr(t.detail)}</p>
        {/* La limite n'est pas un repli, c'est ce qui rend le chiffre
            utilisable. Elle est donc affichée, pas enterrée. */}
        <p className="recherche-limite">
          <strong>{tr({ fr: "Ce que ça ne dit pas.", en: "What this does not say." })}</strong>{" "}
          {tr(t.limite)}
        </p>
      </div>

      <a
        className="btn btn-secondary"
        href={t.lien}
        target="_blank"
        rel="noopener noreferrer"
      >
        {tr({ fr: "Dépôt et données", en: "Repository and data" })}
      </a>
    </article>
  );
};

const Recherche = () => {
  const tr = useT();

  return (
  <section id="recherche" className="recherche-section">
    <h2 className="section-title">{tr({ fr: "Recherche", en: "Research" })}</h2>
    <p className="section-chapeau">
      {tr({
        fr: "Des mesures, pas des démonstrations : une question, un protocole, un chiffre, et la limite qui va avec. Chaque dépôt est rejouable.",
        en: "Measurements, not demos: a question, a protocol, a figure, and the limit that comes with it. Every repository is replayable.",
      })}
    </p>

    <div className="recherche-container">
      {TRAVAUX.map((t) => (
        <Travail t={t} key={t.lien} />
      ))}
    </div>
  </section>
  );
};

export default Recherche;
