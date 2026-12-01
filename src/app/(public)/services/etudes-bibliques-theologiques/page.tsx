import Link from "next/link";
import "./page.scss";

const programmes = [
  {
    number: "01",
    icon: "📖",
    title: "Introduction à la Bible",
    description:
      "Découvrir la composition de la Bible, ses grandes divisions, ses livres, ses auteurs et les principaux repères nécessaires à son étude.",
    subjects: [
      "Présentation générale de la Bible",
      "Ancien Testament et Nouveau Testament",
      "Organisation et classification des livres",
      "Auteurs, contextes et destinataires",
      "Grandes périodes de l'histoire biblique",
      "Introduction aux langues bibliques",
    ],
  },
  {
    number: "02",
    icon: "🔍",
    title: "Étude et interprétation des Écritures",
    description:
      "Acquérir des méthodes d'observation, d'analyse et d'interprétation des textes bibliques en tenant compte de leur contexte.",
    subjects: [
      "Méthodes d'étude biblique",
      "Observation et analyse des textes",
      "Contexte historique et littéraire",
      "Principes d'interprétation biblique",
      "Étude des passages et des thèmes",
      "Application et mise en pratique",
    ],
  },
  {
    number: "03",
    icon: "✝",
    title: "Théologie chrétienne",
    description:
      "Étudier les grands thèmes de la pensée chrétienne et comprendre les fondements doctrinaux de la foi.",
    subjects: [
      "Introduction à la théologie",
      "Doctrine de Dieu",
      "Christologie : étude de Jésus-Christ",
      "Pneumatologie : étude du Saint-Esprit",
      "Anthropologie et doctrine du salut",
      "Ecclésiologie et eschatologie",
    ],
  },
  {
    number: "04",
    icon: "🏛",
    title: "Histoire de l'Église",
    description:
      "Comprendre les origines, les grandes étapes et les évolutions historiques du christianisme à travers les siècles.",
    subjects: [
      "Église primitive et apostolique",
      "Christianisme dans l'Antiquité",
      "Grandes périodes de l'histoire chrétienne",
      "Réformes et mouvements chrétiens",
      "Histoire du christianisme en Afrique",
      "Christianisme et société contemporaine",
    ],
  },
  {
    number: "05",
    icon: "🎙",
    title: "Prédication et enseignement biblique",
    description:
      "Développer les compétences nécessaires à la préparation, à la structuration et à la transmission d'un enseignement biblique.",
    subjects: [
      "Introduction à l'homilétique",
      "Préparation d'un message biblique",
      "Structure et organisation d'une prédication",
      "Communication et prise de parole",
      "Enseignement biblique pour différents publics",
      "Éthique de la communication spirituelle",
    ],
  },
  {
    number: "06",
    icon: "🤝",
    title: "Leadership et ministère chrétien",
    description:
      "Étudier les principes du leadership fondé sur le service, la responsabilité, l'intégrité et l'accompagnement des communautés.",
    subjects: [
      "Fondements du leadership chrétien",
      "Responsabilité et service",
      "Organisation des activités ecclésiales",
      "Gestion des équipes et collaboration",
      "Accompagnement des communautés",
      "Éthique et responsabilité ministérielle",
    ],
  },
  {
    number: "07",
    icon: "❤️",
    title: "Éthique chrétienne et vie sociale",
    description:
      "Réfléchir aux enjeux moraux, relationnels et sociaux à la lumière des principes bibliques et de la pensée chrétienne.",
    subjects: [
      "Principes de l'éthique chrétienne",
      "Valeurs et responsabilité personnelle",
      "Famille et relations humaines",
      "Justice, solidarité et compassion",
      "Foi et engagement social",
      "Défis éthiques contemporains",
    ],
  },
  {
    number: "08",
    icon: "🌍",
    title: "Mission, évangélisation et culture",
    description:
      "Comprendre les fondements de la mission chrétienne et les enjeux de la transmission de la foi dans différents contextes culturels.",
    subjects: [
      "Fondements bibliques de la mission",
      "Introduction à l'évangélisation",
      "Communication interculturelle",
      "Christianisme et cultures africaines",
      "Dialogue et relations interconfessionnelles",
      "Engagement communautaire",
    ],
  },
];

const publics = [
  {
    icon: "📚",
    title: "Étudiants et passionnés de la Bible",
    description:
      "Pour toute personne souhaitant approfondir sa connaissance des Écritures et de la pensée chrétienne.",
  },
  {
    icon: "⛪",
    title: "Responsables d'Église",
    description:
      "Pour les responsables, encadreurs et personnes engagées dans la vie et l'organisation des communautés chrétiennes.",
  },
  {
    icon: "🎓",
    title: "Futurs enseignants bibliques",
    description:
      "Pour ceux qui souhaitent acquérir des bases méthodologiques en étude, interprétation et transmission bibliques.",
  },
  {
    icon: "🌱",
    title: "Personnes en quête de formation",
    description:
      "Pour les personnes désireuses de construire une connaissance plus approfondie et structurée du christianisme.",
  },
];

const method = [
  {
    number: "01",
    title: "Découverte des fondements",
    description:
      "Acquérir les repères bibliques, historiques et théologiques essentiels.",
  },
  {
    number: "02",
    title: "Approfondissement",
    description:
      "Étudier les textes, les doctrines et les grands thèmes de la tradition chrétienne.",
  },
  {
    number: "03",
    title: "Analyse et réflexion",
    description:
      "Développer l'esprit critique, la capacité d'analyse et la réflexion personnelle.",
  },
  {
    number: "04",
    title: "Transmission et application",
    description:
      "Mobiliser les connaissances dans l'enseignement, le service et la vie quotidienne.",
  },
];

const values = [
  {
    number: "01",
    title: "Fidélité aux textes",
    description:
      "Accorder une place centrale à l'étude attentive des textes bibliques et de leurs contextes.",
  },
  {
    number: "02",
    title: "Rigueur intellectuelle",
    description:
      "Encourager la recherche, l'analyse, la réflexion et la qualité de l'argumentation.",
  },
  {
    number: "03",
    title: "Respect et dialogue",
    description:
      "Favoriser une approche respectueuse des traditions chrétiennes et des convictions.",
  },
  {
    number: "04",
    title: "Responsabilité et service",
    description:
      "Relier les connaissances acquises à l'intégrité, à la responsabilité et au service d'autrui.",
  },
];

export default function EtudesBibliquesTheologiquesPage() {
  return (
    <main className="biblical-centre">

      {/* HERO */}
      <section className="biblical-hero">
        <div className="biblical-hero-texture" aria-hidden="true" />

        <div className="biblical-container biblical-hero-inner">
          <nav className="biblical-breadcrumb" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span>/</span>
            <Link href="/">Nos centres</Link>
            <span>/</span>
            <span>Études bibliques et théologiques</span>
          </nav>

          <div className="biblical-hero-content">
            <div className="biblical-eyebrow">
              <span />
              TEMPLE OF KNOWLEDGE ACADEMY
            </div>

            <h1>
              Études bibliques
              <span>&amp; théologiques</span>
            </h1>

            <p>
              Approfondir les Écritures, comprendre les fondements
              de la foi chrétienne et développer une connaissance
              structurée de la théologie et de l&apos;histoire de l&apos;Église.
            </p>

            <div className="biblical-hero-actions">
              <a
                href="#programmes"
                className="biblical-button biblical-button-gold"
              >
                Découvrir nos programmes <span>→</span>
              </a>

              <a
                href="#inscription"
                className="biblical-button biblical-button-outline"
              >
                Nous contacter
              </a>
            </div>

            <div className="biblical-hero-note">
              <span>✦</span>
              ÉCRITURES · CONNAISSANCE · RÉFLEXION · SERVICE
            </div>
          </div>

          <div className="biblical-hero-visual" aria-hidden="true">
            <div className="biblical-halo biblical-halo-one" />
            <div className="biblical-halo biblical-halo-two" />

            <div className="biblical-book">
              <div className="biblical-book-left">
                <span className="biblical-book-cross">✝</span>
                <span className="biblical-book-title">HOLY</span>
                <span className="biblical-book-subtitle">SCRIPTURES</span>
                <span className="biblical-book-line" />
              </div>
              <div className="biblical-book-right">
                <span className="biblical-book-cross">✝</span>
                <span className="biblical-book-title">BIBLE</span>
                <span className="biblical-book-subtitle">WORD OF LIFE</span>
                <span className="biblical-book-line" />
              </div>
              <div className="biblical-book-pages" />
            </div>

            <div className="biblical-floating biblical-floating-study">
              <span>📖</span>
              <small>BIBLE STUDY</small>
            </div>

            <div className="biblical-floating biblical-floating-theology">
              <span>✦</span>
              <small>THEOLOGY</small>
            </div>

            <div className="biblical-floating biblical-floating-history">
              <span>🏛</span>
              <small>CHURCH HISTORY</small>
            </div>
          </div>
        </div>

        <div className="biblical-hero-bottom">
          <span>07 — 07</span>
          <span>CONNAÎTRE · COMPRENDRE · TRANSMETTRE</span>
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="biblical-intro biblical-section">
        <div className="biblical-container biblical-intro-grid">
          <div>
            <div className="biblical-section-label">
              <span /> NOTRE CENTRE
            </div>

            <h2>
              Une connaissance approfondie
              <span> des Écritures et de la foi.</span>
            </h2>
          </div>

          <div className="biblical-intro-copy">
            <p>
              Le Centre d&apos;études bibliques et théologiques de
              Temple of Knowledge Academy a pour vocation de proposer
              un cadre d&apos;apprentissage consacré à l&apos;étude de la Bible,
              à la compréhension de la théologie chrétienne et à la
              connaissance de l&apos;histoire du christianisme.
            </p>

            <p>
              Il s&apos;adresse aux personnes désireuses d&apos;approfondir
              leur compréhension des textes bibliques, d&apos;étudier
              les doctrines chrétiennes, de développer des capacités
              d&apos;analyse et de mieux comprendre les enjeux de la foi
              dans les sociétés contemporaines.
            </p>

            <p>
              L&apos;approche pédagogique privilégie la lecture, l&apos;étude
              méthodique, la recherche documentaire, la réflexion
              et la transmission responsable des connaissances.
            </p>
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="biblical-programmes biblical-section" id="programmes">
        <div className="biblical-container">
          <div className="biblical-section-heading">
            <div>
              <div className="biblical-section-label">
                <span /> NOS DOMAINES DE FORMATION
              </div>

              <h2>
                Un parcours d&apos;étude
                <span> structuré et diversifié.</span>
              </h2>
            </div>

            <p>
              Des enseignements complémentaires pour construire
              progressivement une connaissance biblique, historique,
              théologique et pratique.
            </p>
          </div>

          <div className="biblical-programmes-grid">
            {programmes.map((item) => (
              <article className="biblical-programme-card" key={item.number}>
                <div className="biblical-programme-top">
                  <span className="biblical-programme-icon">
                    {item.icon}
                  </span>
                  <span className="biblical-programme-number">
                    {item.number}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p className="biblical-programme-description">
                  {item.description}
                </p>

                <div className="biblical-programme-divider" />

                <ul>
                  {item.subjects.map((subject) => (
                    <li key={subject}>
                      <span>✓</span>
                      {subject}
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:templeofknowledge333@gmail.com?subject=${encodeURIComponent(
                    `Renseignements : ${item.title}`
                  )}`}
                  className="biblical-programme-link"
                >
                  Se renseigner <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OBJECTIFS */}
      <section className="biblical-objectives biblical-section">
        <div className="biblical-container biblical-objectives-grid">
          <div className="biblical-objectives-intro">
            <div className="biblical-section-label">
              <span /> NOS OBJECTIFS PÉDAGOGIQUES
            </div>

            <h2>
              Former des esprits
              <span> éclairés et responsables.</span>
            </h2>

            <p>
              La formation vise à développer une compréhension
              approfondie des textes et des doctrines, ainsi que
              des compétences utiles à la réflexion, à l&apos;enseignement
              et au service.
            </p>
          </div>

          <div className="biblical-objectives-list">
            {[
              {
                number: "01",
                title: "Connaître les Écritures",
                description:
                  "Comprendre la structure, les livres et les grands thèmes bibliques.",
              },
              {
                number: "02",
                title: "Maîtriser des méthodes d'étude",
                description:
                  "Apprendre à observer, analyser et interpréter les textes.",
              },
              {
                number: "03",
                title: "Comprendre la pensée chrétienne",
                description:
                  "Étudier les doctrines, les traditions et les évolutions théologiques.",
              },
              {
                number: "04",
                title: "Développer des compétences de transmission",
                description:
                  "Savoir organiser et communiquer un enseignement de manière responsable.",
              },
            ].map((item) => (
              <article className="biblical-objective-item" key={item.number}>
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="biblical-objective-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICS */}
      <section className="biblical-audiences biblical-section">
        <div className="biblical-container">
          <div className="biblical-section-heading">
            <div>
              <div className="biblical-section-label">
                <span /> NOS PUBLICS
              </div>

              <h2>
                Une formation ouverte
                <span> à différents profils.</span>
              </h2>
            </div>

            <p>
              Les parcours peuvent être adaptés aux connaissances
              initiales, aux intérêts et aux objectifs de chaque
              apprenant.
            </p>
          </div>

          <div className="biblical-audiences-grid">
            {publics.map((item, index) => (
              <article className="biblical-audience-card" key={item.title}>
                <div className="biblical-audience-top">
                  <span>{item.icon}</span>
                  <small>0{index + 1}</small>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGIE */}
      <section className="biblical-method biblical-section">
        <div className="biblical-container biblical-method-grid">
          <div className="biblical-method-intro">
            <div className="biblical-section-label">
              <span /> NOTRE APPROCHE PÉDAGOGIQUE
            </div>

            <h2>
              Étudier avec méthode,
              <span> progresser avec rigueur.</span>
            </h2>

            <p>
              Les enseignements s&apos;appuient sur une démarche progressive
              qui associe connaissances fondamentales, analyse des
              sources, réflexion personnelle et mise en application.
            </p>
          </div>

          <div className="biblical-method-list">
            {method.map((item) => (
              <article className="biblical-method-item" key={item.number}>
                <span className="biblical-method-number">
                  {item.number}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="biblical-method-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="biblical-values biblical-section">
        <div className="biblical-container">
          <div className="biblical-section-heading">
            <div>
              <div className="biblical-section-label">
                <span /> NOS PRINCIPES
              </div>

              <h2>
                Une formation fondée sur
                <span> des principes solides.</span>
              </h2>
            </div>
          </div>

          <div className="biblical-values-grid">
            {values.map((item) => (
              <article className="biblical-value-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESSOURCES */}
      <section className="biblical-resources biblical-section">
        <div className="biblical-container biblical-resources-grid">
          <div>
            <div className="biblical-section-label">
              <span /> APPRENDRE ET APPROFONDIR
            </div>

            <h2>
              Des ressources pour
              <span> enrichir l&apos;étude.</span>
            </h2>

            <p>
              L&apos;apprentissage peut être soutenu par des textes bibliques,
              des supports de cours, des ouvrages de référence, des
              documents historiques et des ressources pédagogiques.
            </p>
          </div>

          <div className="biblical-resource-list">
            <div>
              <span>01</span>
              <strong>Textes bibliques et références</strong>
              <small>Lecture et étude des Écritures</small>
            </div>

            <div>
              <span>02</span>
              <strong>Supports pédagogiques</strong>
              <small>Cours, notes et fiches de travail</small>
            </div>

            <div>
              <span>03</span>
              <strong>Ouvrages et documents</strong>
              <small>Histoire, théologie et recherche</small>
            </div>

            <div>
              <span>04</span>
              <strong>Travaux et évaluations</strong>
              <small>Exercices, analyses et productions</small>
            </div>
          </div>
        </div>
      </section>

      {/* DEMANDE D'INFORMATIONS */}
      <section className="biblical-request biblical-section" id="inscription">
        <div className="biblical-container">
          <div className="biblical-request-panel">
            <div className="biblical-request-content">
              <div className="biblical-section-label biblical-label-light">
                <span /> COMMENCEZ VOTRE PARCOURS
              </div>

              <h2>
                Approfondissez vos connaissances bibliques et théologiques.
              </h2>

              <p>
                Vous souhaitez connaître les programmes, les modalités
                de formation ou les possibilités d&apos;accompagnement ?
                Contactez Temple of Knowledge Academy pour obtenir
                des informations.
              </p>

              <div className="biblical-request-actions">
                <a
                  href="mailto:templeofknowledge333@gmail.com?subject=Renseignements%20-%20Etudes%20bibliques%20et%20theologiques"
                  className="biblical-button biblical-button-gold"
                >
                  Demander des renseignements <span>→</span>
                </a>

                <Link
                  href="/"
                  className="biblical-button biblical-button-outline"
                >
                  Retour à l&apos;accueil
                </Link>
              </div>
            </div>

            <div className="biblical-request-aside">
              <span className="biblical-request-symbol">✝</span>
              <small>TEMPLE OF KNOWLEDGE ACADEMY</small>
              <strong>
                Study.
                <br />
                Understand.
                <br />
                Share.
              </strong>
              <p>Learn Today, Be better Tomorrow!</p>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="biblical-signature">
        <div className="biblical-container">
          <span>TEMPLE OF KNOWLEDGE ACADEMY</span>
          <p>Learn Today, Be better Tomorrow!</p>
        </div>
      </section>

    </main>
  );
}
