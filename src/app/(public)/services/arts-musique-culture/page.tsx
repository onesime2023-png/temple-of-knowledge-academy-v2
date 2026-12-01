import Link from "next/link";
import "./page.scss";

const disciplines = [
  {
    number: "01",
    icon: "🎨",
    title: "Arts plastiques et arts visuels",
    description:
      "Développer la créativité, le sens de l'observation et la maîtrise des techniques artistiques à travers différentes formes d'expression visuelle.",
    activities: [
      "Dessin et techniques graphiques",
      "Peinture et composition artistique",
      "Initiation aux couleurs et aux formes",
      "Illustration et création visuelle",
      "Arts décoratifs et travaux créatifs",
      "Expression artistique personnelle",
    ],
  },
  {
    number: "02",
    icon: "🎵",
    title: "Formation musicale",
    description:
      "Découvrir le langage musical, développer l'oreille, comprendre les rythmes et acquérir progressivement des compétences musicales.",
    activities: [
      "Initiation à la musique",
      "Solfège et lecture musicale",
      "Éducation musicale et rythmique",
      "Culture et histoire de la musique",
      "Écoute et analyse musicale",
      "Pratique musicale encadrée",
    ],
  },
  {
    number: "03",
    icon: "🎹",
    title: "Pratique instrumentale",
    description:
      "Accompagner les apprenants dans la découverte et la pratique d'instruments, selon leur niveau et les possibilités pédagogiques.",
    activities: [
      "Initiation au clavier et piano",
      "Découverte des instruments",
      "Exercices de coordination",
      "Rythme et accompagnement",
      "Pratique individuelle",
      "Pratique musicale collective",
    ],
  },
  {
    number: "04",
    icon: "🎤",
    title: "Chant et expression vocale",
    description:
      "Travailler la voix, la respiration, l'interprétation et la confiance en soi à travers des activités vocales adaptées.",
    activities: [
      "Initiation au chant",
      "Technique vocale de base",
      "Respiration et articulation",
      "Justesse et rythme",
      "Interprétation de chansons",
      "Expression vocale collective",
    ],
  },
  {
    number: "05",
    icon: "💃",
    title: "Danse et expression corporelle",
    description:
      "Utiliser le mouvement et le corps comme moyens d'expression, de communication et de découverte culturelle.",
    activities: [
      "Initiation à la danse",
      "Expression corporelle",
      "Rythme et coordination",
      "Découverte des danses traditionnelles",
      "Découverte des danses contemporaines",
      "Création de séquences chorégraphiques",
    ],
  },
  {
    number: "06",
    icon: "🎭",
    title: "Théâtre et arts de la scène",
    description:
      "Développer l'expression orale, l'imagination, la présence scénique et les capacités de communication à travers le jeu théâtral.",
    activities: [
      "Initiation au théâtre",
      "Jeux de rôle et improvisation",
      "Expression et diction",
      "Interprétation de textes",
      "Prise de parole en public",
      "Préparation de petites représentations",
    ],
  },
  {
    number: "07",
    icon: "🌍",
    title: "Patrimoine et cultures",
    description:
      "Découvrir, comprendre et valoriser les patrimoines culturels, les traditions et les expressions artistiques d'ici et d'ailleurs.",
    activities: [
      "Découverte des cultures ivoiriennes",
      "Patrimoine culturel africain",
      "Traditions et expressions populaires",
      "Contes et récits traditionnels",
      "Cultures du monde",
      "Éducation et sensibilisation culturelles",
    ],
  },
  {
    number: "08",
    icon: "✨",
    title: "Créativité et projets artistiques",
    description:
      "Encourager l'imagination, la collaboration et la réalisation de projets créatifs individuels ou collectifs.",
    activities: [
      "Ateliers de création",
      "Projets artistiques collectifs",
      "Création de spectacles",
      "Expositions et présentations",
      "Projets culturels éducatifs",
      "Valorisation des talents",
    ],
  },
];

const benefits = [
  {
    icon: "🧠",
    title: "Développer la créativité",
    description:
      "Stimuler l'imagination, l'originalité et la capacité à concevoir des idées nouvelles.",
  },
  {
    icon: "🎯",
    title: "Renforcer la discipline",
    description:
      "Apprendre la régularité, la concentration, la patience et le goût de l'effort.",
  },
  {
    icon: "🤝",
    title: "Favoriser le vivre-ensemble",
    description:
      "Développer l'écoute, la coopération et le respect des différences culturelles.",
  },
  {
    icon: "🌟",
    title: "Révéler les talents",
    description:
      "Donner à chacun un cadre favorable pour découvrir et exprimer ses aptitudes.",
  },
];

const audiences = [
  {
    title: "Enfants",
    description:
      "Des activités d'éveil, de découverte et d'expression artistique adaptées à leur âge.",
    icon: "🧒",
  },
  {
    title: "Adolescents",
    description:
      "Des espaces de création, d'apprentissage et de développement des talents.",
    icon: "🎒",
  },
  {
    title: "Adultes",
    description:
      "Des possibilités d'apprentissage, de perfectionnement et d'épanouissement personnel.",
    icon: "👥",
  },
  {
    title: "Groupes et organisations",
    description:
      "Des activités artistiques et culturelles pouvant être adaptées aux projets collectifs.",
    icon: "🏛",
  },
];

const approach = [
  {
    number: "01",
    title: "Découvrir",
    description:
      "Explorer les disciplines artistiques et identifier les centres d'intérêt.",
  },
  {
    number: "02",
    title: "Apprendre",
    description:
      "Acquérir les notions, les techniques et les connaissances fondamentales.",
  },
  {
    number: "03",
    title: "Pratiquer",
    description:
      "Développer les compétences par des exercices et des activités créatives.",
  },
  {
    number: "04",
    title: "Présenter et progresser",
    description:
      "Valoriser les réalisations et poursuivre son évolution artistique.",
  },
];

export default function ArtsMusiqueCulturePage() {
  return (
    <main className="arts-centre">

      {/* HERO */}
      <section className="arts-hero">
        <div className="arts-hero-texture" aria-hidden="true" />

        <div className="arts-container arts-hero-inner">
          <nav className="arts-breadcrumb" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span>/</span>
            <Link href="/">Nos centres</Link>
            <span>/</span>
            <span>Arts, musique et culture</span>
          </nav>

          <div className="arts-hero-content">
            <div className="arts-eyebrow">
              <span />
              TEMPLE OF KNOWLEDGE ACADEMY
            </div>

            <h1>
              Arts, musique
              <span>&amp; culture</span>
            </h1>

            <p>
              Éveiller la créativité, développer les talents et faire
              de l&apos;expression artistique un chemin d&apos;apprentissage,
              de découverte et d&apos;épanouissement.
            </p>

            <div className="arts-hero-actions">
              <a href="#disciplines" className="arts-button arts-button-gold">
                Explorer nos disciplines <span>→</span>
              </a>
              <a href="#inscription" className="arts-button arts-button-outline">
                Nous contacter
              </a>
            </div>

            <div className="arts-hero-note">
              <span>✦</span>
              CRÉATIVITÉ · EXPRESSION · CULTURE · TALENT
            </div>
          </div>

          <div className="arts-hero-art" aria-hidden="true">
            <div className="arts-art-circle arts-art-circle-one" />
            <div className="arts-art-circle arts-art-circle-two" />

            <div className="arts-art-main">
              <div className="arts-art-palette">
                <span className="arts-paint paint-one" />
                <span className="arts-paint paint-two" />
                <span className="arts-paint paint-three" />
                <span className="arts-paint paint-four" />
                <span className="arts-paint paint-five" />
                <span className="arts-palette-hole" />
              </div>
              <div className="arts-art-brush">
                <span />
              </div>
            </div>

            <div className="arts-art-floating arts-art-music">
              <span>♫</span>
              <small>MUSIC</small>
            </div>

            <div className="arts-art-floating arts-art-theatre">
              <span>🎭</span>
              <small>PERFORMANCE</small>
            </div>

            <div className="arts-art-floating arts-art-culture">
              <span>✳</span>
              <small>CULTURE</small>
            </div>
          </div>
        </div>

        <div className="arts-hero-bottom">
          <span>06 — 07</span>
          <span>L&apos;ART D&apos;APPRENDRE ET DE S&apos;EXPRIMER</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="arts-intro arts-section">
        <div className="arts-container arts-intro-grid">
          <div>
            <div className="arts-section-label">
              <span /> NOTRE CENTRE
            </div>
            <h2>
              La créativité est une
              <span> richesse à cultiver.</span>
            </h2>
          </div>

          <div className="arts-intro-copy">
            <p>
              Le Centre des arts, de la musique et de la culture de
              Temple of Knowledge Academy a pour vocation de favoriser
              l&apos;éveil artistique, l&apos;apprentissage des pratiques créatives
              et la découverte des patrimoines culturels.
            </p>
            <p>
              Il constitue un espace d&apos;expression et de développement
              personnel où les apprenants peuvent découvrir différentes
              disciplines, acquérir des connaissances, expérimenter
              des techniques et valoriser leurs talents.
            </p>
            <p>
              Notre approche met l&apos;accent sur la pratique, la créativité,
              la transmission culturelle et l&apos;ouverture sur les
              expressions artistiques africaines et internationales.
            </p>
          </div>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="arts-disciplines arts-section" id="disciplines">
        <div className="arts-container">
          <div className="arts-section-heading">
            <div>
              <div className="arts-section-label">
                <span /> NOS DOMAINES DE FORMATION
              </div>
              <h2>
                Explorez nos univers
                <span> artistiques.</span>
              </h2>
            </div>
            <p>
              Des disciplines complémentaires pour apprendre,
              expérimenter, créer et développer son potentiel artistique.
            </p>
          </div>

          <div className="arts-disciplines-grid">
            {disciplines.map((item) => (
              <article className="arts-discipline-card" key={item.number}>
                <div className="arts-card-top">
                  <span className="arts-card-icon">{item.icon}</span>
                  <span className="arts-card-number">{item.number}</span>
                </div>

                <h3>{item.title}</h3>
                <p className="arts-card-description">{item.description}</p>

                <div className="arts-card-divider" />

                <ul>
                  {item.activities.map((activity) => (
                    <li key={activity}>
                      <span>✓</span>
                      {activity}
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:templeofknowledge333@gmail.com?subject=${encodeURIComponent(
                    `Renseignement : ${item.title}`
                  )}`}
                  className="arts-card-link"
                >
                  Se renseigner <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OBJECTIFS */}
      <section className="arts-benefits arts-section">
        <div className="arts-container">
          <div className="arts-section-heading">
            <div>
              <div className="arts-section-label">
                <span /> LES BIENFAITS DES ARTS
              </div>
              <h2>
                Apprendre par l&apos;art,
                <span> grandir par la créativité.</span>
              </h2>
            </div>
            <p>
              Les pratiques artistiques contribuent au développement
              intellectuel, émotionnel, social et culturel.
            </p>
          </div>

          <div className="arts-benefits-grid">
            {benefits.map((item, index) => (
              <article className="arts-benefit-card" key={item.title}>
                <span className="arts-benefit-number">0{index + 1}</span>
                <div className="arts-benefit-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICS */}
      <section className="arts-audiences arts-section">
        <div className="arts-container">
          <div className="arts-section-label">
            <span /> UN CENTRE OUVERT À TOUS
          </div>
          <h2 className="arts-audience-heading">
            L&apos;expression artistique
            <span> à chaque étape de la vie.</span>
          </h2>

          <div className="arts-audience-grid">
            {audiences.map((item, index) => (
              <article className="arts-audience-card" key={item.title}>
                <div className="arts-audience-top">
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

      {/* METHODE */}
      <section className="arts-method arts-section">
        <div className="arts-container arts-method-grid">
          <div className="arts-method-intro">
            <div className="arts-section-label">
              <span /> NOTRE APPROCHE PÉDAGOGIQUE
            </div>
            <h2>
              De la découverte
              <span> à l&apos;expression du talent.</span>
            </h2>
            <p>
              Nous privilégions une démarche progressive qui associe
              découverte, apprentissage, pratique et valorisation
              des réalisations.
            </p>
          </div>

          <div className="arts-method-list">
            {approach.map((item) => (
              <article className="arts-method-item" key={item.number}>
                <span className="arts-method-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="arts-method-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVITES ET PROJETS */}
      <section className="arts-projects arts-section">
        <div className="arts-container">
          <div className="arts-section-heading">
            <div>
              <div className="arts-section-label">
                <span /> APPRENDRE EN CRÉANT
              </div>
              <h2>
                Des expériences
                <span> artistiques à valoriser.</span>
              </h2>
            </div>
            <p>
              Les activités peuvent donner lieu à des réalisations
              individuelles ou collectives et à des moments de partage.
            </p>
          </div>

          <div className="arts-project-grid">
            <article className="arts-project-card arts-project-large">
              <span className="arts-project-symbol">✳</span>
              <small>CRÉATION</small>
              <h3>Ateliers artistiques</h3>
              <p>
                Des moments d&apos;expérimentation, de découverte technique
                et de création personnelle ou collective.
              </p>
            </article>

            <article className="arts-project-card arts-project-music">
              <span className="arts-project-symbol">♫</span>
              <small>EXPRESSION</small>
              <h3>Activités musicales</h3>
              <p>
                Des expériences autour du rythme, de la voix,
                de l&apos;écoute et de la pratique musicale.
              </p>
            </article>

            <article className="arts-project-card arts-project-culture">
              <span className="arts-project-symbol">🌍</span>
              <small>TRANSMISSION</small>
              <h3>Découvertes culturelles</h3>
              <p>
                Des activités pour mieux connaître les cultures,
                les traditions et les patrimoines.
              </p>
            </article>

            <article className="arts-project-card arts-project-stage">
              <span className="arts-project-symbol">🎭</span>
              <small>VALORISATION</small>
              <h3>Présentations et spectacles</h3>
              <p>
                Des occasions de partager les créations et de
                développer la confiance en soi.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT */}
      <section className="arts-values arts-section">
        <div className="arts-container arts-values-inner">
          <div>
            <div className="arts-section-label">
              <span /> NOTRE ENGAGEMENT
            </div>
            <h2>
              Valoriser chaque talent,
              <span> respecter chaque expression.</span>
            </h2>
          </div>

          <p>
            Nous souhaitons offrir un environnement favorable à la
            découverte, à la pratique et à l&apos;épanouissement artistique.
            Chaque apprenant doit pouvoir progresser selon ses aptitudes,
            ses intérêts et ses objectifs.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="arts-request arts-section" id="inscription">
        <div className="arts-container">
          <div className="arts-request-panel">
            <div className="arts-request-content">
              <div className="arts-section-label arts-label-light">
                <span /> FAITES GRANDIR VOTRE TALENT
              </div>

              <h2>
                Votre passion mérite un espace pour s&apos;exprimer.
              </h2>

              <p>
                Vous souhaitez découvrir une discipline artistique,
                obtenir des informations sur nos activités ou proposer
                un projet culturel ? Échangeons autour de votre idée.
              </p>

              <div className="arts-request-actions">
                <a
                  href="mailto:templeofknowledge333@gmail.com?subject=Renseignements%20-%20Arts%2C%20musique%20et%20culture"
                  className="arts-button arts-button-gold"
                >
                  Demander des renseignements <span>→</span>
                </a>

                <Link href="/contact" className="arts-button arts-button-outline">
                  Nous contacter
                </Link>
              </div>
            </div>

            <div className="arts-request-aside">
              <span className="arts-request-star">✳</span>
              <small>TEMPLE OF KNOWLEDGE ACADEMY</small>
              <strong>
                Imagine.
                <br />
                Create.
                <br />
                Express.
              </strong>
              <p>Learn Today, Be better Tomorrow!</p>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="arts-signature">
        <div className="arts-container">
          <span>TEMPLE OF KNOWLEDGE ACADEMY</span>
          <p>Learn Today, Be better Tomorrow!</p>
        </div>
      </section>

    </main>
  );
}
