"use client";

import Link from "next/link";
import { useLanguage } from "@/components/public/language-provider";
import "./page.scss";

const translations = {
  fr: {
    breadcrumbHome: "Accueil",
    breadcrumbCentres: "Nos centres",
    breadcrumbCurrent: "Formation continue",
    heroTitle: "Apprendre à tout âge.",
    heroAccent: "Se former pour aller plus loin.",
    heroDescription:
      "La formation ne s'arrête pas à l'école. Nous accompagnons les adultes, les travailleurs, les personnes en reconversion et tous ceux qui souhaitent reprendre leurs études ou développer de nouvelles compétences.",
    discover: "Découvrir nos programmes",
    contact: "Nous contacter",
    introLabel: "NOTRE CENTRE",
    introTitle: "Une nouvelle opportunité",
    introAccent: "à chaque étape de la vie.",
    introParagraphs: [
      "Le Centre de formation continue, des cours du soir et de la seconde chance de Temple of Knowledge Academy est destiné à toutes les personnes qui souhaitent poursuivre leur apprentissage, renforcer leurs capacités ou construire un nouveau projet personnel et professionnel.",
      "Nous proposons des parcours adaptés aux réalités et aux disponibilités de nos apprenants, avec une attention particulière portée à l'accompagnement, à la progression et à la qualité des apprentissages.",
    ],
    programsLabel: "NOS PROGRAMMES",
    programsTitle: "Des parcours pour chaque ambition",
    programsDescription:
      "Quel que soit votre parcours, trouvez une formation qui correspond à vos besoins et à vos objectifs.",
    programs: [
      {
        title: "Formation continue",
        description:
          "Développez vos compétences, actualisez vos connaissances et renforcez votre efficacité dans votre domaine d'activité.",
        items: [
          "Perfectionnement professionnel",
          "Développement des compétences",
          "Actualisation des connaissances",
          "Apprentissage tout au long de la vie",
        ],
      },
      {
        title: "Cours du soir",
        description:
          "Profitez de formations organisées en dehors des horaires habituels de travail pour apprendre à votre rythme.",
        items: [
          "Cours après les heures de travail",
          "Programmes adaptés aux adultes",
          "Séances individuelles ou collectives",
          "Progression selon votre disponibilité",
        ],
      },
      {
        title: "École de la seconde chance",
        description:
          "Reprenez votre parcours d'apprentissage, consolidez vos acquis et donnez une nouvelle direction à votre avenir.",
        items: [
          "Remise à niveau",
          "Reprise des apprentissages fondamentaux",
          "Accompagnement personnalisé",
          "Préparation à de nouveaux projets d'études",
        ],
      },
      {
        title: "Reconversion professionnelle",
        description:
          "Préparez-vous à exercer une nouvelle activité grâce à l'acquisition de connaissances et de compétences adaptées.",
        items: [
          "Identification des besoins",
          "Acquisition de nouvelles compétences",
          "Développement de l'autonomie",
          "Préparation aux opportunités professionnelles",
        ],
      },
    ],
    domainsLabel: "NOS DOMAINES",
    domainsTitle: "Des compétences pour évoluer",
    domainsDescription:
      "Des domaines de formation variés pour répondre aux besoins personnels, académiques et professionnels.",
    domains: [
      {
        title: "Langues et communication",
        description:
          "Anglais général, anglais professionnel, expression orale, communication écrite et compétences linguistiques.",
      },
      {
        title: "Informatique et numérique",
        description:
          "Informatique générale, bureautique, outils numériques, utilisation des logiciels et compétences digitales.",
      },
      {
        title: "Gestion et administration",
        description:
          "Organisation administrative, gestion, méthodes de travail et compétences utiles au fonctionnement des organisations.",
      },
      {
        title: "Développement personnel",
        description:
          "Communication interpersonnelle, prise de parole, confiance en soi, organisation et efficacité personnelle.",
      },
      {
        title: "Compétences professionnelles",
        description:
          "Renforcement des capacités, adaptation aux exigences professionnelles et préparation à de nouvelles responsabilités.",
      },
      {
        title: "Remise à niveau générale",
        description:
          "Consolidation des connaissances fondamentales et accompagnement dans la reprise des apprentissages.",
      },
    ],
    audienceLabel: "À QUI S'ADRESSE CE CENTRE ?",
    audienceTitle: "Votre parcours mérite",
    audienceAccent: "une nouvelle chance.",
    audienceDescription:
      "Nos formations sont pensées pour accueillir des profils différents. Chaque personne peut avoir un objectif d'apprentissage particulier et un rythme qui lui est propre.",
    audiences: [
      "Les adultes souhaitant reprendre leurs études",
      "Les travailleurs recherchant un perfectionnement",
      "Les personnes ayant interrompu leur scolarité",
      "Les demandeurs d'emploi souhaitant développer leurs compétences",
      "Les personnes en reconversion professionnelle",
      "Toute personne désireuse d'apprendre et de progresser",
    ],
    formatsLabel: "NOS FORMULES",
    formatsTitle: "Apprenez selon vos disponibilités",
    formatsDescription:
      "Plusieurs modalités peuvent être proposées selon la nature de la formation et les besoins des apprenants.",
    formats: [
      {
        title: "Formation individuelle",
        description:
          "Un accompagnement personnalisé, avec un programme adapté aux objectifs de l'apprenant.",
      },
      {
        title: "Formation en groupe",
        description:
          "Des apprentissages collectifs favorisant les échanges, la collaboration et la pratique.",
      },
      {
        title: "Formation présentielle",
        description:
          "Des séances organisées dans un cadre d'apprentissage encadré par un formateur.",
      },
      {
        title: "Formation à distance",
        description:
          "Des activités d'apprentissage accessibles en ligne selon les modalités du programme.",
      },
      {
        title: "Formation hybride",
        description:
          "Une combinaison de séances en présentiel et d'activités d'apprentissage à distance.",
      },
    ],
    methodLabel: "NOTRE APPROCHE PÉDAGOGIQUE",
    methodTitle: "Un accompagnement structuré",
    methodDescription:
      "Chaque parcours de formation repose sur une démarche progressive, organisée autour des objectifs de l'apprenant.",
    steps: [
      {
        title: "Écoute et orientation",
        description:
          "Nous échangeons avec chaque apprenant afin de comprendre son parcours, ses besoins et ses objectifs.",
      },
      {
        title: "Évaluation du niveau",
        description:
          "Une évaluation permet d'identifier les acquis, les difficultés et les compétences à développer.",
      },
      {
        title: "Parcours de formation",
        description:
          "Un programme adapté est proposé selon les objectifs, le niveau et les disponibilités de l'apprenant.",
      },
      {
        title: "Suivi et évaluation",
        description:
          "Les progrès sont suivis à travers des activités, des exercices et des évaluations pédagogiques.",
      },
    ],
    valuesLabel: "NOTRE ENGAGEMENT",
    valuesTitle: "Votre expérience compte.",
    valuesAccent: "Votre avenir aussi.",
    valuesDescription:
      "Nous croyons que chacun doit pouvoir accéder à l'apprentissage, développer son potentiel et construire de nouvelles perspectives, quel que soit son âge ou son parcours antérieur.",
    valuesPoints: ["Accessibilité", "Accompagnement", "Progression", "Engagement"],
    contactLabel: "COMMENCEZ VOTRE PARCOURS",
    contactTitle: "Et si votre prochaine étape commençait ici ?",
    contactDescription:
      "Contactez Temple of Knowledge Academy pour présenter votre projet, obtenir des informations sur les formations et découvrir les possibilités d'accompagnement.",
    contactButton: "Demander des informations",
    emailSubject: "Demande de formation continue",
  },
  en: {
    breadcrumbHome: "Home",
    breadcrumbCentres: "Our centres",
    breadcrumbCurrent: "Continuing Education",
    heroTitle: "Learning at every age.",
    heroAccent: "Keep learning. Go further.",
    heroDescription:
      "Learning does not end at school. We support adults, working professionals, people changing careers and anyone wishing to resume their studies or develop new skills.",
    discover: "Explore our programmes",
    contact: "Contact us",
    introLabel: "OUR CENTRE",
    introTitle: "A new opportunity",
    introAccent: "at every stage of life.",
    introParagraphs: [
      "The Continuing Education, Evening Classes and Second-Chance Centre at Temple of Knowledge Academy is designed for anyone wishing to continue learning, strengthen their abilities or build a new personal and professional project.",
      "We offer learning pathways adapted to our learners' circumstances and availability, with particular attention to guidance, progress and the quality of learning.",
    ],
    programsLabel: "OUR PROGRAMMES",
    programsTitle: "Learning pathways for every ambition",
    programsDescription:
      "Whatever your background, find a programme that matches your needs and goals.",
    programs: [
      {
        title: "Continuing Education",
        description:
          "Develop your skills, update your knowledge and improve your effectiveness in your field of activity.",
        items: [
          "Professional development",
          "Skills development",
          "Knowledge updating",
          "Lifelong learning",
        ],
      },
      {
        title: "Evening Classes",
        description:
          "Take advantage of training sessions scheduled outside regular working hours and learn at your own pace.",
        items: [
          "Classes after working hours",
          "Programmes designed for adults",
          "Individual or group sessions",
          "Progress according to your availability",
        ],
      },
      {
        title: "Second-Chance Education",
        description:
          "Resume your learning journey, consolidate what you have learned and give your future a new direction.",
        items: [
          "Refresher courses",
          "Rebuilding foundational knowledge",
          "Personalised guidance",
          "Preparation for new study plans",
        ],
      },
      {
        title: "Career Change",
        description:
          "Prepare for a new occupation by acquiring relevant knowledge and practical skills.",
        items: [
          "Identifying learning needs",
          "Acquiring new skills",
          "Developing independence",
          "Preparing for professional opportunities",
        ],
      },
    ],
    domainsLabel: "OUR FIELDS",
    domainsTitle: "Skills that help you move forward",
    domainsDescription:
      "A range of learning fields designed to meet personal, academic and professional needs.",
    domains: [
      {
        title: "Languages and Communication",
        description:
          "General English, professional English, speaking skills, written communication and language skills.",
      },
      {
        title: "IT and Digital Skills",
        description:
          "General computing, office applications, digital tools, software use and digital competencies.",
      },
      {
        title: "Management and Administration",
        description:
          "Administrative organisation, management, working methods and skills that support organisational operations.",
      },
      {
        title: "Personal Development",
        description:
          "Interpersonal communication, public speaking, self-confidence, organisation and personal effectiveness.",
      },
      {
        title: "Professional Skills",
        description:
          "Strengthening abilities, adapting to professional requirements and preparing for new responsibilities.",
      },
      {
        title: "General Refresher Learning",
        description:
          "Consolidating foundational knowledge and receiving support when returning to learning.",
      },
    ],
    audienceLabel: "WHO IS THIS CENTRE FOR?",
    audienceTitle: "Your learning journey deserves",
    audienceAccent: "a second chance.",
    audienceDescription:
      "Our programmes welcome learners from different backgrounds. Everyone has their own learning goals and preferred pace.",
    audiences: [
      "Adults wishing to resume their studies",
      "Working professionals seeking further development",
      "People who have interrupted their education",
      "Job seekers wishing to develop their skills",
      "People planning a career change",
      "Anyone willing to learn and make progress",
    ],
    formatsLabel: "OUR LEARNING OPTIONS",
    formatsTitle: "Learn around your schedule",
    formatsDescription:
      "Different learning arrangements may be offered depending on the programme and learners' needs.",
    formats: [
      {
        title: "Individual Training",
        description:
          "Personalised guidance with a programme tailored to the learner's goals.",
      },
      {
        title: "Group Training",
        description:
          "Collaborative learning that encourages discussion, teamwork and practice.",
      },
      {
        title: "In-Person Training",
        description:
          "Sessions delivered in a structured learning environment under a trainer's guidance.",
      },
      {
        title: "Distance Learning",
        description:
          "Online learning activities available according to the programme's arrangements.",
      },
      {
        title: "Blended Learning",
        description:
          "A combination of in-person sessions and distance-learning activities.",
      },
    ],
    methodLabel: "OUR TEACHING APPROACH",
    methodTitle: "Structured learning support",
    methodDescription:
      "Each learning pathway follows a progressive approach built around the learner's goals.",
    steps: [
      {
        title: "Listening and Guidance",
        description:
          "We speak with each learner to understand their background, needs and goals.",
      },
      {
        title: "Level Assessment",
        description:
          "An assessment helps identify existing knowledge, difficulties and skills to develop.",
      },
      {
        title: "Learning Pathway",
        description:
          "A suitable programme is proposed according to the learner's goals, level and availability.",
      },
      {
        title: "Monitoring and Assessment",
        description:
          "Progress is monitored through learning activities, exercises and educational assessments.",
      },
    ],
    valuesLabel: "OUR COMMITMENT",
    valuesTitle: "Your experience matters.",
    valuesAccent: "So does your future.",
    valuesDescription:
      "We believe everyone should have access to learning, be able to develop their potential and build new opportunities, regardless of age or previous educational background.",
    valuesPoints: ["Accessibility", "Guidance", "Progress", "Commitment"],
    contactLabel: "START YOUR LEARNING JOURNEY",
    contactTitle: "What if your next step started here?",
    contactDescription:
      "Contact Temple of Knowledge Academy to tell us about your plans, get information about our programmes and explore the support available.",
    contactButton: "Request information",
    emailSubject: "Continuing education enquiry",
  },
};

export default function FormationContinuePage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="continuing-centre" lang={language}>
      <section className="continuing-hero">
        <div className="continuing-hero-pattern" />

        <div className="continuing-container continuing-hero-content">
          <div className="continuing-breadcrumb">
            <Link href="/">{t.breadcrumbHome}</Link>
            <span>/</span>
            <Link href="/#services">{t.breadcrumbCentres}</Link>
            <span>/</span>
            <span>{t.breadcrumbCurrent}</span>
          </div>

          <div className="continuing-hero-label">
            TEMPLE OF KNOWLEDGE ACADEMY
          </div>

          <h1>
            {t.heroTitle}
            <span>{t.heroAccent}</span>
          </h1>

          <p className="continuing-hero-description">{t.heroDescription}</p>

          <div className="continuing-hero-actions">
            <a href="#programmes" className="continuing-button continuing-button-gold">
              {t.discover}
            </a>
            <a href="#inscription" className="continuing-button continuing-button-outline">
              {t.contact}
            </a>
          </div>

          <div className="continuing-hero-note">
            <span className="continuing-note-line" />
            <span>Learn Today, Be better Tomorrow!</span>
          </div>
        </div>

        <div className="continuing-hero-side">
          <span>{language === "fr" ? "FORMATION" : "CONTINUING"}</span>
          <strong>{language === "fr" ? "CONTINUE" : "EDUCATION"}</strong>
          <span>
            {language === "fr"
              ? "ÉVOLUTION · COMPÉTENCES · AVENIR"
              : "GROWTH · SKILLS · FUTURE"}
          </span>
        </div>
      </section>

      <section className="continuing-intro continuing-section">
        <div className="continuing-container continuing-intro-grid">
          <div className="continuing-intro-heading">
            <span className="continuing-eyebrow">{t.introLabel}</span>
            <h2>
              {t.introTitle}
              <span>{t.introAccent}</span>
            </h2>
          </div>

          <div className="continuing-intro-text">
            {t.introParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="continuing-programs continuing-section" id="programmes">
        <div className="continuing-container">
          <div className="continuing-section-heading">
            <span className="continuing-eyebrow">{t.programsLabel}</span>
            <h2>{t.programsTitle}</h2>
            <p>{t.programsDescription}</p>
          </div>

          <div className="continuing-program-grid">
            {t.programs.map((program, index) => (
              <article className="continuing-program-card" key={index}>
                <div className="continuing-program-top">
                  <span className="continuing-program-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="continuing-program-icon">
                    {["FC", "CS", "SC", "RP"][index]}
                  </span>
                </div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <ul>
                  {program.items.map((item) => (
                    <li key={item}>
                      <span className="continuing-check">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="continuing-domains continuing-section">
        <div className="continuing-container">
          <div className="continuing-section-heading">
            <span className="continuing-eyebrow">{t.domainsLabel}</span>
            <h2>{t.domainsTitle}</h2>
            <p>{t.domainsDescription}</p>
          </div>

          <div className="continuing-domain-grid">
            {t.domains.map((domain, index) => (
              <article className="continuing-domain-card" key={domain.title}>
                <span className="continuing-domain-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="continuing-audience continuing-section">
        <div className="continuing-container continuing-audience-grid">
          <div className="continuing-audience-content">
            <span className="continuing-eyebrow">{t.audienceLabel}</span>
            <h2>
              {t.audienceTitle}
              <span>{t.audienceAccent}</span>
            </h2>
            <p>{t.audienceDescription}</p>
          </div>

          <div className="continuing-audience-list">
            {t.audiences.map((item, index) => (
              <div className="continuing-audience-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="continuing-formats continuing-section">
        <div className="continuing-container">
          <div className="continuing-section-heading">
            <span className="continuing-eyebrow">{t.formatsLabel}</span>
            <h2>{t.formatsTitle}</h2>
            <p>{t.formatsDescription}</p>
          </div>

          <div className="continuing-format-grid">
            {t.formats.map((format, index) => (
              <article className="continuing-format-card" key={format.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{format.title}</h3>
                <p>{format.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="continuing-method continuing-section">
        <div className="continuing-container">
          <div className="continuing-section-heading">
            <span className="continuing-eyebrow">{t.methodLabel}</span>
            <h2>{t.methodTitle}</h2>
            <p>{t.methodDescription}</p>
          </div>

          <div className="continuing-method-grid">
            {t.steps.map((step, index) => (
              <article className="continuing-method-step" key={step.title}>
                <span className="continuing-method-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="continuing-values">
        <div className="continuing-container continuing-values-content">
          <span className="continuing-eyebrow">{t.valuesLabel}</span>
          <h2>
            {t.valuesTitle}
            <span>{t.valuesAccent}</span>
          </h2>
          <p>{t.valuesDescription}</p>
          <div className="continuing-values-points">
            {t.valuesPoints.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="continuing-contact continuing-section" id="inscription">
        <div className="continuing-container continuing-contact-inner">
          <div>
            <span className="continuing-eyebrow">{t.contactLabel}</span>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactDescription}</p>
          </div>

          <a
            className="continuing-button continuing-button-gold"
            href={`mailto:templeofknowledge333@gmail.com?subject=${encodeURIComponent(t.emailSubject)}`}
          >
            {t.contactButton}
            <span aria-hidden="true"> →</span>
          </a>
        </div>
      </section>
    </main>
  );
}
