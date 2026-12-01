
import Link from "next/link";
import "./page.scss";

const programs = [
  {
    level: "A0 – A1",
    title: "Débutant",
    description:
      "Acquérir les bases de l'anglais : alphabet, vocabulaire essentiel, grammaire élémentaire et premières conversations.",
    duration: "Débutant",
  },
  {
    level: "A2 – B1",
    title: "Élémentaire et intermédiaire",
    description:
      "Développer son autonomie, comprendre des échanges courants et communiquer dans des situations de la vie quotidienne.",
    duration: "Intermédiaire",
  },
  {
    level: "B2 – C1",
    title: "Avancé",
    description:
      "Renforcer la fluidité, argumenter, comprendre des contenus complexes et maîtriser l'anglais académique et professionnel.",
    duration: "Avancé",
  },
  {
    level: "C2",
    title: "Maîtrise",
    description:
      "Atteindre une excellente maîtrise de la langue, avec précision, aisance et adaptation à différents contextes.",
    duration: "Expert",
  },
];

const specialPrograms = [
  {
    number: "01",
    title: "Business English",
    description:
      "Anglais des affaires, réunions, négociations, présentations, correspondance et communication en entreprise.",
  },
  {
    number: "02",
    title: "Communication professionnelle",
    description:
      "Prise de parole, expression orale, entretiens, présentations et interactions professionnelles.",
  },
  {
    number: "03",
    title: "Préparation aux examens",
    description:
      "Préparation linguistique et méthodologique aux tests et certifications d'anglais selon les objectifs de l'apprenant.",
  },
];

const learningMethods = [
  "Cours interactifs et encadrement pédagogique",
  "Activités de compréhension orale et écrite",
  "Expression orale et mises en situation",
  "Grammaire, vocabulaire et prononciation",
  "Évaluations régulières et suivi des progrès",
  "Ressources pédagogiques numériques et audio",
];

export default function FormationLinguistiquePage() {
  return (
    <main className="service-page linguistic-page">
      <section className="service-hero">
        <div className="service-container service-hero-grid">
          <div className="service-hero-content">
            <span className="service-eyebrow">
              TEMPLE OF KNOWLEDGE ACADEMY · CENTRE 01
            </span>

            <h1>
              Maîtrisez les langues.
              <span> Élargissez vos horizons.</span>
            </h1>

            <p>
              Développez vos compétences linguistiques grâce à des formations
              structurées, progressives et adaptées à vos objectifs personnels,
              académiques et professionnels.
            </p>

            <div className="service-hero-actions">
              <Link href="/demande-de-formation" className="service-btn service-btn-gold">
                Demander une formation
              </Link>
              <Link href="/contact" className="service-btn service-btn-outline">
                Nous contacter
              </Link>
            </div>

            <div className="service-hero-note">
              <span>01</span>
              <p>Learn Today, Be better Tomorrow!</p>
            </div>
          </div>

          <div className="service-hero-visual">
            <div className="linguistic-visual-card">
              <span className="visual-small-label">YOUR LANGUAGE JOURNEY</span>
              <div className="visual-main-letter">A</div>
              <div className="visual-language-list">
                <span>ENGLISH</span>
                <span>COMMUNICATION</span>
                <span>PROFESSIONAL SKILLS</span>
              </div>
              <div className="visual-levels">
                {["A0", "A1", "A2", "B1", "B2", "C1", "C2"].map((level) => (
                  <span key={level}>{level}</span>
                ))}
              </div>
            </div>
            <div className="service-floating-note">
              <strong>A0 – C2</strong>
              <span>Progression structurée</span>
            </div>
          </div>
        </div>
      </section>

      <section className="service-intro section-space">
        <div className="service-container service-two-columns">
          <div>
            <span className="service-kicker">NOTRE CENTRE</span>
            <h2>
              Les langues, un investissement pour votre avenir.
            </h2>
          </div>
          <div className="service-intro-text">
            <p>
              Le Centre de formation linguistique de Temple of Knowledge
              Academy accompagne les apprenants dans l&apos;acquisition et le
              perfectionnement de leurs compétences linguistiques.
            </p>
            <p>
              Notre approche associe apprentissage progressif, pratique
              régulière, accompagnement pédagogique et évaluation des acquis.
              Elle vise une utilisation concrète de la langue dans les études,
              la vie quotidienne et le monde professionnel.
            </p>
          </div>
        </div>
      </section>

      <section className="service-programs section-space">
        <div className="service-container">
          <div className="service-section-heading">
            <span className="service-kicker">ANGLAIS GÉNÉRAL</span>
            <h2>Un parcours adapté à votre niveau</h2>
            <p>
              Des premiers apprentissages à la maîtrise avancée, progressez
              étape par étape.
            </p>
          </div>

          <div className="language-level-grid">
            {programs.map((program, index) => (
              <article className="language-level-card" key={program.level}>
                <span className="level-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="level-tag">{program.level}</span>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <span className="level-footer">{program.duration}</span>
              </article>
            ))}
          </div>

          <p className="service-reference">
            Les niveaux A0 à C2 constituent un parcours pédagogique indicatif.
            Le positionnement initial permet d&apos;orienter chaque apprenant vers
            un niveau adapté.
          </p>
        </div>
      </section>

      <section className="service-special section-space">
        <div className="service-container">
          <div className="service-section-heading">
            <span className="service-kicker">FORMATIONS SPÉCIALISÉES</span>
            <h2>Des compétences pour vos ambitions</h2>
            <p>
              Des parcours ciblés pour répondre aux besoins des étudiants,
              professionnels et organisations.
            </p>
          </div>

          <div className="special-program-grid">
            {specialPrograms.map((program) => (
              <article className="special-program-card" key={program.number}>
                <span>{program.number}</span>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <Link href="/demande-de-formation">
                  Découvrir la formation <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-method section-space">
        <div className="service-container service-method-grid">
          <div className="method-heading">
            <span className="service-kicker">NOTRE APPROCHE</span>
            <h2>Apprendre avec méthode. Progresser avec confiance.</h2>
            <p>
              Une démarche pédagogique qui place la pratique, la progression
              et l&apos;accompagnement au cœur de la formation.
            </p>
          </div>

          <div className="method-list">
            {learningMethods.map((method, index) => (
              <div className="method-item" key={method}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{method}</p>
                <span className="method-check">✓</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-cta">
        <div className="service-container service-cta-content">
          <span className="service-kicker">VOTRE PROCHAINE ÉTAPE</span>
          <h2>Votre parcours linguistique commence ici.</h2>
          <p>
            Faites-nous part de vos objectifs. Nous vous aiderons à identifier
            la formation qui correspond à vos besoins.
          </p>
          <div className="service-hero-actions">
            <Link href="/demande-de-formation" className="service-btn service-btn-dark">
              Faire une demande
            </Link>
            <Link href="/contact" className="service-btn service-btn-light">
              Contacter l&apos;académie
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
