import Link from "next/link";
import "./page.scss";

const programmes = [
  {
    number: "01",
    icon: "🌙",
    title: "Cours du soir",
    description:
      "Un accompagnement scolaire organisé en dehors des horaires habituels de classe pour permettre aux apprenants de poursuivre leurs études dans de meilleures conditions.",
    details: [
      "Séances après les cours",
      "Révision des leçons étudiées en classe",
      "Explication des notions difficiles",
      "Travaux dirigés et exercices",
      "Préparation aux devoirs et interrogations",
      "Suivi régulier de la progression",
    ],
  },
  {
    number: "02",
    icon: "📚",
    title: "Cours de renforcement",
    description:
      "Des séances destinées à consolider les connaissances, combler les lacunes et améliorer les performances scolaires dans les différentes disciplines.",
    details: [
      "Reprise des notions fondamentales",
      "Renforcement des acquis",
      "Résolution d'exercices d'application",
      "Travaux pratiques et méthodologiques",
      "Préparation aux compositions",
      "Remédiation aux difficultés scolaires",
    ],
  },
  {
    number: "03",
    icon: "🎯",
    title: "Coaching scolaire",
    description:
      "Un accompagnement pédagogique qui aide chaque élève à mieux s'organiser, à développer ses méthodes de travail et à atteindre ses objectifs scolaires.",
    details: [
      "Diagnostic des difficultés",
      "Définition d'objectifs de progression",
      "Organisation du travail personnel",
      "Méthodes de mémorisation",
      "Gestion du temps et des révisions",
      "Préparation aux examens et concours",
    ],
  },
  {
    number: "04",
    icon: "🔬",
    title: "Clubs des disciplines",
    description:
      "Des espaces d'apprentissage et de pratique pour approfondir les matières scolaires, développer la curiosité et apprendre autrement.",
    details: [
      "Clubs scientifiques",
      "Club de mathématiques",
      "Club de lecture et de littérature",
      "Club d'anglais et de langues",
      "Club d'informatique",
      "Clubs de culture générale et d'expression",
    ],
  },
];

const cycles = [
  {
    number: "01",
    title: "Premier cycle",
    level: "De la 6e à la 3e",
    description:
      "Un accompagnement dans toutes les matières du premier cycle de l'enseignement général pour construire des bases solides et préparer le BEPC.",
    classes: ["6e", "5e", "4e", "3e"],
    subjects: [
      "Français",
      "Mathématiques",
      "Anglais",
      "Histoire-Géographie",
      "Éducation civique et morale",
      "Sciences de la Vie et de la Terre",
      "Physique-Chimie",
      "Technologie",
      "Éducation Physique et Sportive",
      "Autres disciplines du programme officiel",
    ],
    exam: "Préparation au BEPC",
  },
  {
    number: "02",
    title: "Second cycle",
    level: "De la 2nde à la Terminale",
    description:
      "Un accompagnement adapté aux exigences des différentes séries de l'enseignement général, avec un travail approfondi sur les matières spécifiques et les disciplines communes.",
    classes: ["2nde", "1ère", "Terminale"],
    subjects: [
      "Français et littérature",
      "Philosophie",
      "Mathématiques",
      "Anglais",
      "Histoire-Géographie",
      "Sciences de la Vie et de la Terre",
      "Physique-Chimie",
      "Autres matières selon la série",
    ],
    exam: "Préparation au Baccalauréat",
  },
];

const series = [
  {
    name: "A1",
    title: "Série littéraire",
    description:
      "Accompagnement dans les disciplines littéraires et les matières générales, avec un travail sur l'analyse, l'expression et la méthodologie.",
  },
  {
    name: "A2",
    title: "Série littéraire",
    description:
      "Renforcement des compétences en langues, littérature, philosophie, histoire-géographie et autres matières du programme.",
  },
  {
    name: "C",
    title: "Série scientifique",
    description:
      "Approfondissement des mathématiques, de la physique-chimie et des disciplines scientifiques, en complément des matières communes.",
  },
  {
    name: "D",
    title: "Série scientifique",
    description:
      "Accompagnement en mathématiques, sciences de la vie et de la terre, physique-chimie et disciplines générales.",
  },
];

const clubs = [
  {
    icon: "➗",
    title: "Club de mathématiques",
    description:
      "Logique, calcul, raisonnement, résolution de problèmes et défis mathématiques.",
  },
  {
    icon: "🧪",
    title: "Club des sciences",
    description:
      "Découverte scientifique, expériences pédagogiques et approfondissement des notions de sciences.",
  },
  {
    icon: "📖",
    title: "Club de lecture et littérature",
    description:
      "Lecture, compréhension de textes, analyse littéraire, rédaction et culture générale.",
  },
  {
    icon: "🇬🇧",
    title: "English Club",
    description:
      "Pratique de l'anglais, expression orale, vocabulaire, débats et jeux linguistiques.",
  },
  {
    icon: "💻",
    title: "Club informatique",
    description:
      "Culture numérique, initiation à l'informatique, outils bureautiques et découverte du numérique.",
  },
  {
    icon: "🎤",
    title: "Club d'expression et de communication",
    description:
      "Prise de parole, argumentation, débats, exposés et confiance en soi.",
  },
  {
    icon: "🌍",
    title: "Club d'histoire et de culture générale",
    description:
      "Découverte des civilisations, actualité, patrimoine et connaissances générales.",
  },
  {
    icon: "✍️",
    title: "Club d'écriture",
    description:
      "Expression écrite, rédaction, orthographe, créativité et production de textes.",
  },
];

const coachingSteps = [
  {
    number: "01",
    title: "Évaluer le niveau",
    description:
      "Identifier les acquis, les difficultés et les besoins de l'apprenant.",
  },
  {
    number: "02",
    title: "Définir les objectifs",
    description:
      "Établir des objectifs de progression adaptés à la classe et aux ambitions scolaires.",
  },
  {
    number: "03",
    title: "Accompagner et renforcer",
    description:
      "Mettre en place des séances ciblées, des exercices et des méthodes de travail.",
  },
  {
    number: "04",
    title: "Mesurer les progrès",
    description:
      "Suivre les résultats, corriger les difficultés persistantes et ajuster l'accompagnement.",
  },
];

const benefits = [
  {
    icon: "🧭",
    title: "Meilleure organisation",
    description:
      "Apprendre à planifier son travail, gérer son temps et organiser ses révisions.",
  },
  {
    icon: "💡",
    title: "Compréhension renforcée",
    description:
      "Reprendre les notions difficiles et développer une compréhension durable des cours.",
  },
  {
    icon: "📈",
    title: "Progression scolaire",
    description:
      "Améliorer les résultats grâce à un travail régulier et à un suivi pédagogique.",
  },
  {
    icon: "🏆",
    title: "Préparation aux examens",
    description:
      "S'entraîner aux épreuves et acquérir les méthodes nécessaires à la réussite.",
  },
];

export default function SoutienScolairePage() {
  return (
    <main className="school-centre">

      {/* HERO */}
      <section className="school-hero">
        <div className="school-hero-pattern" aria-hidden="true" />

        <div className="school-container school-hero-inner">
          <nav className="school-breadcrumb" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span>/</span>
            <Link href="/">Nos centres</Link>
            <span>/</span>
            <span>Soutien scolaire et coaching</span>
          </nav>

          <div className="school-hero-content">
            <div className="school-eyebrow">
              <span />
              TEMPLE OF KNOWLEDGE ACADEMY
            </div>

            <h1>
              Soutien scolaire
              <span>&amp; coaching</span>
            </h1>

            <p>
              Des cours du soir, des cours de renforcement, des clubs
              disciplinaires et un coaching pédagogique pour accompagner
              chaque apprenant vers la réussite scolaire.
            </p>

            <div className="school-hero-actions">
              <a href="#programmes" className="school-button school-button-gold">
                Découvrir nos programmes <span>→</span>
              </a>
              <a href="#inscription" className="school-button school-button-outline">
                Demander des renseignements
              </a>
            </div>

            <div className="school-hero-note">
              <span>✦</span>
              APPRENDRE · RENFORCER · PROGRESSER · RÉUSSIR
            </div>
          </div>

          <div className="school-hero-visual" aria-hidden="true">
            <div className="school-visual-circle school-circle-one" />
            <div className="school-visual-circle school-circle-two" />

            <div className="school-book-stack">
              <div className="school-book school-book-top">
                <span>LEARNING</span>
                <strong>A+</strong>
              </div>
              <div className="school-book school-book-middle">
                <span>KNOWLEDGE</span>
                <strong>01</strong>
              </div>
              <div className="school-book school-book-bottom">
                <span>SUCCESS</span>
                <strong>★</strong>
              </div>
            </div>

            <div className="school-floating school-floating-pencil">
              <span>✎</span>
              <small>STUDY</small>
            </div>

            <div className="school-floating school-floating-target">
              <span>◎</span>
              <small>GOALS</small>
            </div>

            <div className="school-floating school-floating-star">
              <span>✦</span>
              <small>SUCCESS</small>
            </div>
          </div>
        </div>

        <div className="school-hero-bottom">
          <span>03 — 07</span>
          <span>UN ACCOMPAGNEMENT POUR CHAQUE APPRENANT</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="school-intro school-section">
        <div className="school-container school-intro-grid">
          <div>
            <div className="school-section-label">
              <span /> NOTRE CENTRE
            </div>
            <h2>
              Chaque élève peut
              <span> progresser avec le bon accompagnement.</span>
            </h2>
          </div>

          <div className="school-intro-copy">
            <p>
              Le Centre de soutien scolaire et coaching de Temple of
              Knowledge Academy accompagne les élèves du premier et du
              second cycle de l&apos;enseignement général. Il propose un cadre
              d&apos;apprentissage complémentaire à l&apos;école, orienté vers la
              consolidation des connaissances et l&apos;amélioration des
              performances scolaires.
            </p>
            <p>
              Notre offre comprend les cours du soir, les cours de
              renforcement, les clubs consacrés aux différentes disciplines
              et le coaching scolaire dans toutes les matières du programme.
            </p>
            <p>
              L&apos;accompagnement tient compte du niveau de l&apos;apprenant,
              de sa classe, de ses difficultés et des exigences de sa série.
              Il vise à développer l&apos;autonomie, la méthode de travail,
              la confiance et le goût de l&apos;apprentissage.
            </p>
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="school-programmes school-section" id="programmes">
        <div className="school-container">
          <div className="school-section-heading">
            <div>
              <div className="school-section-label">
                <span /> NOS QUATRE AXES D&apos;ACCOMPAGNEMENT
              </div>
              <h2>
                Des solutions adaptées
                <span> aux besoins scolaires.</span>
              </h2>
            </div>
            <p>
              Plusieurs formes d&apos;accompagnement complémentaires pour
              répondre aux besoins de chaque élève.
            </p>
          </div>

          <div className="school-programmes-grid">
            {programmes.map((item) => (
              <article className="school-programme-card" key={item.number}>
                <div className="school-card-top">
                  <span className="school-card-icon">{item.icon}</span>
                  <span className="school-card-number">{item.number}</span>
                </div>

                <h3>{item.title}</h3>
                <p className="school-card-description">{item.description}</p>

                <div className="school-card-divider" />

                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>
                      <span>✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:templeofknowledge333@gmail.com?subject=${encodeURIComponent(
                    `Renseignements : ${item.title}`
                  )}`}
                  className="school-card-link"
                >
                  En savoir plus <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CYCLES */}
      <section className="school-cycles school-section" id="cycles">
        <div className="school-container">
          <div className="school-section-heading">
            <div>
              <div className="school-section-label">
                <span /> NIVEAUX SCOLAIRES
              </div>
              <h2>
                Du premier au
                <span> second cycle.</span>
              </h2>
            </div>
            <p>
              Un accompagnement couvrant les classes du collège et du lycée
              de l&apos;enseignement général.
            </p>
          </div>

          <div className="school-cycle-grid">
            {cycles.map((cycle) => (
              <article className="school-cycle-card" key={cycle.number}>
                <div className="school-cycle-heading">
                  <span>{cycle.number}</span>
                  <div>
                    <h3>{cycle.title}</h3>
                    <strong>{cycle.level}</strong>
                  </div>
                </div>

                <p>{cycle.description}</p>

                <div className="school-class-list">
                  {cycle.classes.map((level) => (
                    <span key={level}>{level}</span>
                  ))}
                </div>

                <h4>Disciplines accompagnées</h4>
                <ul>
                  {cycle.subjects.map((subject) => (
                    <li key={subject}>
                      <span>✓</span>
                      {subject}
                    </li>
                  ))}
                </ul>

                <div className="school-exam">
                  <span>🎓</span>
                  {cycle.exam}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERIES */}
      <section className="school-series school-section" id="series">
        <div className="school-container">
          <div className="school-section-label">
            <span /> ACCOMPAGNEMENT PAR SÉRIE
          </div>
          <h2 className="school-series-heading">
            Un coaching adapté aux
            <span> exigences de chaque série.</span>
          </h2>

          <p className="school-series-intro">
            Au second cycle, les cours et le coaching prennent en compte
            les programmes, les matières spécifiques et les objectifs
            propres à chaque série de l&apos;enseignement général.
          </p>

          <div className="school-series-grid">
            {series.map((item) => (
              <article className="school-series-card" key={item.name}>
                <span className="school-series-code">{item.name}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="school-series-note">
            <span>ℹ</span>
            L&apos;accompagnement est organisé selon la classe, la série
            et les matières effectivement suivies par l&apos;élève.
          </div>
        </div>
      </section>

      {/* MATIERES */}
      <section className="school-subjects school-section">
        <div className="school-container school-subjects-grid">
          <div className="school-subjects-intro">
            <div className="school-section-label">
              <span /> TOUTES LES DISCIPLINES
            </div>
            <h2>
              Un accompagnement dans
              <span> toutes les matières.</span>
            </h2>
            <p>
              Le centre propose un accompagnement pédagogique couvrant
              les disciplines de l&apos;enseignement général. Les contenus
              sont adaptés au programme officiel, à la classe et à la
              série de chaque apprenant.
            </p>
          </div>

          <div className="school-subjects-list">
            <div className="school-subject-group">
              <h3>Langues et lettres</h3>
              <div className="school-subject-tags">
                <span>Français</span>
                <span>Anglais</span>
                <span>Littérature</span>
                <span>Expression écrite</span>
              </div>
            </div>

            <div className="school-subject-group">
              <h3>Sciences et mathématiques</h3>
              <div className="school-subject-tags">
                <span>Mathématiques</span>
                <span>Physique-Chimie</span>
                <span>SVT</span>
                <span>Sciences selon la série</span>
              </div>
            </div>

            <div className="school-subject-group">
              <h3>Sciences humaines et sociales</h3>
              <div className="school-subject-tags">
                <span>Histoire-Géographie</span>
                <span>Philosophie</span>
                <span>Éducation civique et morale</span>
              </div>
            </div>

            <div className="school-subject-group">
              <h3>Autres disciplines</h3>
              <div className="school-subject-tags">
                <span>Technologie</span>
                <span>Informatique selon le programme</span>
                <span>EPS</span>
                <span>Autres matières scolaires</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLUBS */}
      <section className="school-clubs school-section" id="clubs">
        <div className="school-container">
          <div className="school-section-heading">
            <div>
              <div className="school-section-label">
                <span /> APPRENDRE AUTREMENT
              </div>
              <h2>
                Les clubs des
                <span> différentes disciplines.</span>
              </h2>
            </div>
            <p>
              Des espaces d&apos;échange, de pratique et d&apos;approfondissement
              pour développer la curiosité et les compétences.
            </p>
          </div>

          <div className="school-clubs-grid">
            {clubs.map((club, index) => (
              <article className="school-club-card" key={club.title}>
                <div className="school-club-top">
                  <span>{club.icon}</span>
                  <small>0{index + 1}</small>
                </div>
                <h3>{club.title}</h3>
                <p>{club.description}</p>
              </article>
            ))}
          </div>

          <p className="school-clubs-note">
            Les clubs sont organisés selon les besoins pédagogiques,
            les disciplines retenues et les disponibilités des encadreurs.
          </p>
        </div>
      </section>

      {/* COACHING */}
      <section className="school-coaching school-section">
        <div className="school-container school-coaching-grid">
          <div className="school-coaching-intro">
            <div className="school-section-label">
              <span /> NOTRE MÉTHODE DE COACHING
            </div>
            <h2>
              Accompagner l&apos;élève,
              <span> étape après étape.</span>
            </h2>
            <p>
              Le coaching scolaire ne consiste pas uniquement à expliquer
              les cours. Il aide également l&apos;apprenant à comprendre ses
              difficultés, à organiser son travail et à devenir plus autonome.
            </p>
          </div>

          <div className="school-coaching-steps">
            {coachingSteps.map((step) => (
              <article className="school-coaching-step" key={step.number}>
                <span className="school-step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <span className="school-step-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICES */}
      <section className="school-benefits school-section">
        <div className="school-container">
          <div className="school-section-heading">
            <div>
              <div className="school-section-label">
                <span /> LES OBJECTIFS
              </div>
              <h2>
                Construire les conditions
                <span> de la réussite.</span>
              </h2>
            </div>
          </div>

          <div className="school-benefits-grid">
            {benefits.map((benefit, index) => (
              <article className="school-benefit-card" key={benefit.title}>
                <span className="school-benefit-number">0{index + 1}</span>
                <div className="school-benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXAMENS */}
      <section className="school-exams school-section">
        <div className="school-container school-exams-inner">
          <div>
            <div className="school-section-label school-label-light">
              <span /> OBJECTIFS SCOLAIRES
            </div>
            <h2>
              Préparer les élèves aux grandes échéances de leur parcours.
            </h2>
            <p>
              Le centre accompagne les apprenants dans leur préparation
              aux évaluations scolaires et aux examens nationaux, notamment
              le BEPC et le Baccalauréat.
            </p>
          </div>

          <div className="school-exam-items">
            <article>
              <span>01</span>
              <strong>BEPC</strong>
              <small>Fin du premier cycle</small>
            </article>
            <article>
              <span>02</span>
              <strong>BAC</strong>
              <small>Fin du second cycle</small>
            </article>
          </div>
        </div>
      </section>

      {/* INSCRIPTION */}
      <section className="school-request school-section" id="inscription">
        <div className="school-container">
          <div className="school-request-panel">
            <div className="school-request-content">
              <div className="school-section-label school-label-light">
                <span /> COMMENÇONS ENSEMBLE
              </div>

              <h2>
                Donnons à chaque élève les moyens de progresser.
              </h2>

              <p>
                Vous souhaitez inscrire un élève aux cours du soir,
                aux cours de renforcement, à un club disciplinaire
                ou bénéficier d&apos;un coaching scolaire ?
                Contactez-nous pour présenter votre besoin.
              </p>

              <div className="school-request-actions">
                <a
                  href="mailto:templeofknowledge333@gmail.com?subject=Demande%20de%20renseignements%20-%20Soutien%20scolaire"
                  className="school-button school-button-gold"
                >
                  Demander des renseignements <span>→</span>
                </a>
                <Link href="/contact" className="school-button school-button-outline">
                  Nous contacter
                </Link>
              </div>
            </div>

            <div className="school-request-aside">
              <span className="school-request-symbol">✦</span>
              <small>TEMPLE OF KNOWLEDGE ACADEMY</small>
              <strong>
                Learn.
                <br />
                Practice.
                <br />
                Succeed.
              </strong>
              <p>Learn Today, Be better Tomorrow!</p>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="school-signature">
        <div className="school-container">
          <span>TEMPLE OF KNOWLEDGE ACADEMY</span>
          <p>Learn Today, Be better Tomorrow!</p>
        </div>
      </section>

    </main>
  );
}
