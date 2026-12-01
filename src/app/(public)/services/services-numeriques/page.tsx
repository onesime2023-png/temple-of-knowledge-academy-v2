import Link from "next/link";
import "./page.scss";

const prestations = [
  {
    number: "01",
    icon: "⚙",
    title: "Maintenance et réparation informatique",
    description:
      "Diagnostic, entretien préventif et correctif, réparation et optimisation des ordinateurs et équipements informatiques.",
    services: [
      "Diagnostic matériel et logiciel",
      "Réparation d'ordinateurs",
      "Nettoyage et optimisation des systèmes",
      "Remplacement de composants",
      "Maintenance préventive",
      "Récupération et sauvegarde de données",
    ],
  },
  {
    number: "02",
    icon: "💻",
    title: "Installation et configuration informatique",
    description:
      "Installation, paramétrage et mise en service de solutions informatiques adaptées aux besoins des utilisateurs.",
    services: [
      "Installation de Windows et Linux",
      "Installation de logiciels professionnels",
      "Configuration des ordinateurs",
      "Installation de périphériques",
      "Configuration des imprimantes",
      "Mise à jour des systèmes",
    ],
  },
  {
    number: "03",
    icon: "🌐",
    title: "Création de sites web et développement",
    description:
      "Conception de solutions web modernes, professionnelles, responsives et adaptées à l'identité de chaque organisation.",
    services: [
      "Sites vitrines professionnels",
      "Sites institutionnels",
      "Sites web dynamiques",
      "Sites e-commerce",
      "Applications web",
      "Maintenance et évolution de sites",
    ],
  },
  {
    number: "04",
    icon: "🎨",
    title: "Infographie et design numérique",
    description:
      "Création de supports de communication visuelle pour renforcer l'identité et la visibilité des entreprises et institutions.",
    services: [
      "Création de logos et identités visuelles",
      "Conception d'affiches et flyers",
      "Cartes de visite et brochures",
      "Bannières publicitaires",
      "Supports de communication",
      "Visuels pour réseaux sociaux",
    ],
  },
  {
    number: "05",
    icon: "📱",
    title: "Communication et marketing digital",
    description:
      "Accompagnement des organisations dans leur communication numérique et le développement de leur présence en ligne.",
    services: [
      "Gestion de pages Facebook",
      "Gestion de comptes professionnels",
      "Création de contenus numériques",
      "Stratégie de communication digitale",
      "Publicité sur les réseaux sociaux",
      "Accompagnement à la visibilité en ligne",
    ],
  },
  {
    number: "06",
    icon: "🔗",
    title: "Réseaux informatiques et connectivité",
    description:
      "Installation, organisation et configuration d'infrastructures réseau pour les particuliers, entreprises et établissements.",
    services: [
      "Installation de réseaux locaux (LAN)",
      "Configuration de routeurs",
      "Installation de réseaux Wi-Fi",
      "Partage de ressources informatiques",
      "Configuration des connexions",
      "Diagnostic des problèmes réseau",
    ],
  },
  {
    number: "07",
    icon: "📊",
    title: "Bureautique et solutions professionnelles",
    description:
      "Mise en place de solutions numériques destinées à améliorer la productivité, l'organisation et la gestion administrative.",
    services: [
      "Traitement de documents Word",
      "Tableaux et calculs Excel",
      "Présentations PowerPoint",
      "Conception de documents professionnels",
      "Saisie et mise en forme de données",
      "Numérisation et archivage documentaire",
    ],
  },
  {
    number: "08",
    icon: "🛡",
    title: "Sécurité et assistance numérique",
    description:
      "Accompagnement dans la protection des équipements, la sécurisation des données et la résolution des difficultés numériques.",
    services: [
      "Installation et configuration antivirus",
      "Protection des postes informatiques",
      "Sauvegarde de données",
      "Sensibilisation à la cybersécurité",
      "Assistance et dépannage à distance",
      "Conseils en bonnes pratiques numériques",
    ],
  },
];

const publics = [
  {
    icon: "👤",
    title: "Particuliers",
    description:
      "Un accompagnement informatique adapté aux besoins personnels, familiaux et individuels.",
  },
  {
    icon: "🏢",
    title: "Entreprises",
    description:
      "Des prestations destinées aux PME, entrepreneurs, commerçants et organisations professionnelles.",
  },
  {
    icon: "🏫",
    title: "Établissements scolaires",
    description:
      "Des solutions numériques pour les écoles, collèges, lycées et établissements de formation.",
  },
  {
    icon: "🏛",
    title: "Institutions et associations",
    description:
      "Des services informatiques et de communication pour les institutions, associations et organisations.",
  },
];

const engagements = [
  {
    title: "Écoute et compréhension",
    description:
      "Analyser les besoins avant de proposer une solution adaptée.",
  },
  {
    title: "Professionnalisme",
    description:
      "Privilégier la qualité, la rigueur et le respect des engagements.",
  },
  {
    title: "Solutions adaptées",
    description:
      "Tenir compte des objectifs, des contraintes techniques et du budget.",
  },
  {
    title: "Accompagnement",
    description:
      "Assurer un suivi et conseiller les bénéficiaires après les prestations.",
  },
];

export default function ServicesNumeriquesPage() {
  return (
    <main className="digital-centre">

      {/* HERO */}
      <section className="digital-hero">
        <div className="digital-hero-pattern" aria-hidden="true" />

        <div className="digital-container digital-hero-inner">
          <nav className="digital-breadcrumb" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span>/</span>
            <Link href="/">Nos centres</Link>
            <span>/</span>
            <span>Services informatiques et numériques</span>
          </nav>

          <div className="digital-hero-content">
            <div className="digital-eyebrow">
              <span />
              TEMPLE OF KNOWLEDGE ACADEMY
            </div>

            <h1>
              Services informatiques
              <span>&amp; numériques</span>
            </h1>

            <p className="digital-hero-description">
              Des solutions numériques intelligentes pour accompagner
              les particuliers, les entreprises et les institutions
              dans leur transformation digitale.
            </p>

            <div className="digital-hero-actions">
              <a
                href="#prestations"
                className="digital-button digital-button-gold"
              >
                Découvrir nos prestations <span>→</span>
              </a>

              <a
                href="#demande"
                className="digital-button digital-button-outline"
              >
                Demander un devis
              </a>
            </div>

            <div className="digital-hero-note">
              <span>✦</span>
              Technologie · Créativité · Innovation · Accompagnement
            </div>
          </div>

          <div className="digital-hero-visual" aria-hidden="true">
            <div className="digital-orbit digital-orbit-one" />
            <div className="digital-orbit digital-orbit-two" />

            <div className="digital-device">
              <div className="digital-device-top">
                <span />
                <span />
                <span />
              </div>
              <div className="digital-device-content">
                <div className="digital-device-sidebar">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="digital-device-screen">
                  <div className="digital-screen-label">
                    DIGITAL SOLUTIONS
                  </div>
                  <div className="digital-screen-heading">
                    INNOVATE<span>.</span>
                  </div>
                  <div className="digital-screen-lines">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="digital-screen-cards">
                    <span>01</span>
                    <span>02</span>
                    <span>03</span>
                  </div>
                </div>
              </div>
              <div className="digital-device-base" />
            </div>

            <div className="digital-floating digital-floating-code">
              <span>{`</>`}</span>
              <small>WEB DEVELOPMENT</small>
            </div>

            <div className="digital-floating digital-floating-design">
              <span>✳</span>
              <small>CREATIVE DESIGN</small>
            </div>

            <div className="digital-floating digital-floating-network">
              <span>⌘</span>
              <small>IT SOLUTIONS</small>
            </div>
          </div>
        </div>

        <div className="digital-hero-bottom">
          <span>01 — 07</span>
          <span>DES SERVICES POUR VOTRE AVENIR NUMÉRIQUE</span>
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="digital-intro digital-section">
        <div className="digital-container digital-intro-grid">
          <div>
            <div className="digital-section-label">
              <span /> NOTRE CENTRE
            </div>
            <h2>
              Le numérique au service de vos
              <span> ambitions.</span>
            </h2>
          </div>

          <div className="digital-intro-text">
            <p>
              Le Centre des services informatiques et numériques de
              Temple of Knowledge Academy est dédié à la fourniture
              de solutions technologiques, informatiques et digitales
              répondant aux besoins des particuliers, des professionnels
              et des organisations.
            </p>
            <p>
              Nous intervenons dans plusieurs domaines complémentaires :
              maintenance informatique, développement web, infographie,
              communication digitale, réseaux informatiques, bureautique
              et assistance numérique.
            </p>
            <p>
              Notre ambition est de rendre les technologies accessibles,
              utiles et performantes, tout en contribuant à la
              modernisation des activités et des organisations.
            </p>
          </div>
        </div>
      </section>

      {/* PRESTATIONS */}
      <section className="digital-services digital-section" id="prestations">
        <div className="digital-container">
          <div className="digital-section-heading">
            <div>
              <div className="digital-section-label">
                <span /> NOS DOMAINES D&apos;INTERVENTION
              </div>
              <h2>
                Nos prestations
                <span> numériques</span>
              </h2>
            </div>
            <p>
              Un ensemble de compétences et de services pour répondre
              aux défis informatiques et numériques d&apos;aujourd&apos;hui.
            </p>
          </div>

          <div className="digital-services-grid">
            {prestations.map((item) => (
              <article className="digital-service-card" key={item.number}>
                <div className="digital-service-top">
                  <span className="digital-service-icon">{item.icon}</span>
                  <span className="digital-service-number">{item.number}</span>
                </div>

                <h3>{item.title}</h3>
                <p className="digital-service-description">
                  {item.description}
                </p>

                <div className="digital-service-divider" />

                <ul>
                  {item.services.map((service) => (
                    <li key={service}>
                      <span>✓</span>
                      {service}
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:templeofknowledge333@gmail.com?subject=${encodeURIComponent(
                    `Demande de prestation : ${item.title}`
                  )}`}
                  className="digital-service-link"
                >
                  Demander cette prestation <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICS CIBLES */}
      <section className="digital-audience digital-section">
        <div className="digital-container">
          <div className="digital-section-heading">
            <div>
              <div className="digital-section-label">
                <span /> NOS BÉNÉFICIAIRES
              </div>
              <h2>
                À qui s&apos;adressent
                <span> nos services ?</span>
              </h2>
            </div>
            <p>
              Nous adaptons nos interventions aux réalités et aux
              exigences de chaque catégorie de bénéficiaires.
            </p>
          </div>

          <div className="digital-audience-grid">
            {publics.map((item, index) => (
              <article className="digital-audience-card" key={item.title}>
                <div className="digital-audience-icon">{item.icon}</div>
                <span className="digital-audience-index">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGIE */}
      <section className="digital-process digital-section">
        <div className="digital-container digital-process-grid">
          <div className="digital-process-intro">
            <div className="digital-section-label">
              <span /> NOTRE APPROCHE
            </div>
            <h2>
              Une démarche structurée,
              <span> de l&apos;analyse à la réalisation.</span>
            </h2>
            <p>
              Chaque prestation commence par la compréhension de votre
              besoin afin de construire une réponse cohérente avec vos
              objectifs.
            </p>
          </div>

          <div className="digital-process-steps">
            {[
              {
                number: "01",
                title: "Écoute et analyse",
                description:
                  "Comprendre votre besoin, vos objectifs et vos contraintes.",
              },
              {
                number: "02",
                title: "Proposition technique",
                description:
                  "Définir les solutions, les moyens et les conditions d'intervention.",
              },
              {
                number: "03",
                title: "Réalisation",
                description:
                  "Exécuter la prestation selon les exigences convenues.",
              },
              {
                number: "04",
                title: "Livraison et suivi",
                description:
                  "Présenter le résultat et apporter les conseils nécessaires.",
              },
            ].map((step) => (
              <div className="digital-process-step" key={step.number}>
                <span className="digital-process-number">
                  {step.number}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <span className="digital-process-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section className="digital-commitments digital-section">
        <div className="digital-container">
          <div className="digital-section-heading">
            <div>
              <div className="digital-section-label">
                <span /> NOS ENGAGEMENTS
              </div>
              <h2>
                La qualité au cœur de
                <span> nos interventions.</span>
              </h2>
            </div>
          </div>

          <div className="digital-commitments-grid">
            {engagements.map((item, index) => (
              <article key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DEMANDE DE PRESTATION */}
      <section className="digital-request digital-section" id="demande">
        <div className="digital-container">
          <div className="digital-request-panel">
            <div className="digital-request-content">
              <div className="digital-section-label digital-label-light">
                <span /> DONNONS VIE À VOS PROJETS
              </div>

              <h2>
                Vous avez un projet informatique ou numérique ?
              </h2>

              <p>
                Présentez-nous votre besoin. Notre équipe pourra étudier
                votre demande et vous orienter vers une solution adaptée.
              </p>

              <div className="digital-request-actions">
                <a
                  href="mailto:templeofknowledge333@gmail.com?subject=Demande%20de%20devis%20-%20Services%20informatiques%20et%20numeriques"
                  className="digital-button digital-button-gold"
                >
                  Demander un devis <span>→</span>
                </a>

                <Link
                  href="/contact"
                  className="digital-button digital-button-outline"
                >
                  Nous contacter
                </Link>
              </div>
            </div>

            <div className="digital-request-aside">
              <span className="digital-request-symbol">✳</span>
              <span className="digital-request-caption">
                TEMPLE OF KNOWLEDGE ACADEMY
              </span>
              <strong>
                Your ideas.
                <br />
                Our digital solutions.
              </strong>
              <span className="digital-request-motto">
                Learn Today, Be better Tomorrow!
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="digital-contact digital-section">
        <div className="digital-container digital-contact-inner">
          <div>
            <div className="digital-section-label">
              <span /> RESTONS EN CONTACT
            </div>
            <h2>Construisons ensemble votre avenir numérique.</h2>
          </div>

          <a
            href="mailto:templeofknowledge333@gmail.com"
            className="digital-contact-email"
          >
            templeofknowledge333@gmail.com
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="digital-signature">
        <div className="digital-container">
          <span>TEMPLE OF KNOWLEDGE ACADEMY</span>
          <p>Learn Today, Be better Tomorrow!</p>
        </div>
      </section>

    </main>
  );
}
