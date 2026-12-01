"use client";

import Link from "next/link";
import { useLanguage } from "@/components/public/language-provider";
import "./page.scss";

const centres = [
  {
    number: "01",
    slug: "formation-linguistique",
    icon: "A–Z",
    title: { fr: "Formation linguistique", en: "Language Training" },
    description: {
      fr: "Développer les compétences linguistiques, communiquer avec assurance et maîtriser l'anglais dans les situations quotidiennes, académiques et professionnelles.",
      en: "Develop language skills, communicate with confidence and master English in everyday, academic and professional situations.",
    },
    details: {
      fr: ["Anglais général A0 à C2", "Business English", "Communication orale et écrite"],
      en: ["General English A0 to C2", "Business English", "Oral and written communication"],
    },
  },
  {
    number: "02",
    slug: "sciences-informatiques",
    icon: "IT",
    title: { fr: "Sciences de l'informatique", en: "Computer Science" },
    description: {
      fr: "Acquérir des connaissances informatiques et technologiques, comprendre les systèmes numériques et développer des compétences adaptées aux évolutions du secteur.",
      en: "Acquire computing and technological knowledge, understand digital systems and develop skills suited to the changing technology sector.",
    },
    details: {
      fr: ["Fondamentaux de l'informatique", "Programmation et algorithmique", "Technologies et systèmes informatiques"],
      en: ["Computing fundamentals", "Programming and algorithms", "Computer technologies and systems"],
    },
  },
  {
    number: "03",
    slug: "soutien-scolaire",
    icon: "EDU",
    title: { fr: "Soutien scolaire et coaching", en: "Academic Support and Coaching" },
    description: {
      fr: "Accompagner les élèves dans leur réussite scolaire grâce au renforcement des connaissances, à la méthodologie et à un suivi pédagogique adapté.",
      en: "Support learners' academic success through knowledge reinforcement, study methods and tailored educational guidance.",
    },
    details: {
      fr: ["Classes de 6e à la Terminale", "Séries A1, A2, C et D", "Coaching et préparation aux examens"],
      en: ["From Grade 6 to final year", "A1, A2, C and D streams", "Coaching and examination preparation"],
    },
  },
  {
    number: "04",
    slug: "formation-continue",
    icon: "FC",
    title: { fr: "Formation continue", en: "Continuing Education" },
    description: {
      fr: "Offrir à chacun la possibilité de poursuivre ses apprentissages, d'actualiser ses connaissances et de construire un nouveau projet personnel ou professionnel.",
      en: "Give everyone the opportunity to continue learning, update their knowledge and build a new personal or professional project.",
    },
    details: {
      fr: ["Formation continue et perfectionnement", "Cours du soir", "École de la seconde chance"],
      en: ["Continuing education and professional development", "Evening classes", "Second-chance education"],
    },
  },
  {
    number: "05",
    slug: "services-numeriques",
    icon: "WEB",
    title: { fr: "Services informatiques et numériques", en: "IT and Digital Services" },
    description: {
      fr: "Proposer des solutions informatiques et numériques aux particuliers, entreprises, établissements scolaires et organisations.",
      en: "Provide IT and digital solutions for individuals, businesses, educational institutions and organisations.",
    },
    details: {
      fr: ["Maintenance et assistance informatique", "Création de sites web et design", "Réseaux, bureautique et solutions numériques"],
      en: ["Computer maintenance and support", "Website development and design", "Networking, office tools and digital solutions"],
    },
  },
  {
    number: "06",
    slug: "arts-musique-culture",
    icon: "ART",
    title: { fr: "Arts, musique et culture", en: "Arts, Music and Culture" },
    description: {
      fr: "Favoriser la créativité, l'expression artistique et la découverte culturelle à travers des activités pratiques et des expériences d'apprentissage.",
      en: "Encourage creativity, artistic expression and cultural discovery through practical activities and learning experiences.",
    },
    details: {
      fr: ["Arts visuels et plastiques", "Musique, chant et danse", "Théâtre et patrimoine culturel"],
      en: ["Visual and fine arts", "Music, singing and dance", "Theatre and cultural heritage"],
    },
  },
  {
    number: "07",
    slug: "etudes-bibliques-theologiques",
    icon: "✦",
    title: { fr: "Études bibliques et théologiques", en: "Biblical and Theological Studies" },
    description: {
      fr: "Approfondir la connaissance des Écritures, étudier les fondements de la foi chrétienne et développer une réflexion théologique structurée.",
      en: "Deepen knowledge of Scripture, study the foundations of Christian faith and develop structured theological reflection.",
    },
    details: {
      fr: ["Introduction et étude de la Bible", "Théologie et histoire de l'Église", "Enseignement biblique et ministère"],
      en: ["Introduction to and study of the Bible", "Theology and Church history", "Biblical teaching and ministry"],
    },
  },
];

const content = {
  fr: {
    eyebrow: "NOTRE INSTITUTION",
    heroTitle: "Le savoir ouvre",
    heroAccent: "de nouvelles perspectives.",
    heroText: "Temple of Knowledge Academy est un établissement de formation pluridisciplinaire qui place l'apprentissage, le développement des compétences et l'épanouissement de chaque apprenant au cœur de son engagement.",
    heroButton: "Découvrir nos sept centres",
    contactButton: "Nous contacter",
    motto: "Learn Today, Be better Tomorrow!",
    identityLabel: "QUI SOMMES-NOUS ?",
    identityTitle: "Une académie, plusieurs domaines de connaissance.",
    identityText1: "Temple of Knowledge Academy est une structure de formation qui rassemble plusieurs domaines d'apprentissage au sein d'une même institution. Notre ambition est de rendre le savoir accessible, de développer les compétences et de favoriser la progression personnelle, académique et professionnelle.",
    identityText2: "À travers nos sept centres, nous proposons des parcours diversifiés qui répondent aux besoins des enfants, des élèves, des étudiants, des adultes, des professionnels et des organisations.",
    visionLabel: "NOTRE VISION",
    visionTitle: "Contribuer à une société où chacun peut apprendre et progresser.",
    visionText: "Nous aspirons à devenir une académie de référence dans la formation, l'accompagnement éducatif et le développement des compétences, en proposant des expériences d'apprentissage pertinentes, accessibles et tournées vers l'avenir.",
    missionLabel: "NOTRE MISSION",
    missionTitle: "Former, accompagner et révéler les potentiels.",
    missionText: "Concevoir et proposer des formations de qualité, accompagner chaque apprenant selon ses besoins et lui donner les moyens de développer ses connaissances, ses aptitudes et son autonomie.",
    valuesLabel: "NOS VALEURS",
    valuesTitle: "Les principes qui guident notre action.",
    values: [
      ["Excellence", "Rechercher la qualité dans les enseignements, les services et l'accompagnement."],
      ["Intégrité", "Agir avec honnêteté, responsabilité et respect des engagements."],
      ["Discipline", "Encourager la rigueur, la régularité et le sens de l'effort."],
      ["Accessibilité", "Favoriser l'accès au savoir et les possibilités d'apprentissage pour tous."],
      ["Innovation", "Encourager les méthodes et les outils adaptés aux réalités actuelles."],
      ["Respect", "Valoriser chaque personne, son parcours et son potentiel."],
    ],
    centresLabel: "NOS SEPT CENTRES",
    centresTitle: "Sept domaines pour apprendre, créer et évoluer.",
    centresText: "Chaque centre possède son domaine d'intervention et contribue à la mission globale de Temple of Knowledge Academy.",
    discover: "Découvrir ce centre",
    pedagogyLabel: "NOTRE APPROCHE PÉDAGOGIQUE",
    pedagogyTitle: "L'apprenant au cœur de notre démarche.",
    pedagogyText: "Nous privilégions une approche structurée et progressive qui associe acquisition des connaissances, mise en pratique, accompagnement et évaluation.",
    methods: [
      ["Écouter et orienter", "Comprendre les besoins, le niveau et les objectifs de chaque apprenant."],
      ["Apprendre progressivement", "Organiser les contenus selon une progression pédagogique cohérente."],
      ["Pratiquer et appliquer", "Favoriser les exercices, les mises en situation et les projets pratiques."],
      ["Évaluer et accompagner", "Mesurer les progrès et adapter le suivi aux besoins identifiés."],
    ],
    audiencesLabel: "NOS PUBLICS",
    audiencesTitle: "La formation à chaque étape de la vie.",
    audiences: ["Enfants et élèves", "Étudiants et jeunes diplômés", "Adultes et personnes en reprise d'études", "Travailleurs et professionnels", "Entreprises et organisations"],
    commitmentsLabel: "NOS ENGAGEMENTS",
    commitmentsTitle: "Une expérience de formation fondée sur la qualité.",
    commitments: ["Des parcours adaptés aux besoins", "Un accompagnement pédagogique", "Des objectifs d'apprentissage clairs", "Une attention portée à la progression", "Des possibilités de formation flexibles"],
    joinLabel: "REJOIGNEZ NOTRE ACADÉMIE",
    joinTitle: "Votre prochaine étape commence par une décision d'apprendre.",
    joinText: "Découvrez nos formations et échangez avec notre équipe pour identifier le parcours correspondant à vos objectifs.",
    joinButton: "Explorer les formations",
    contact: "Nous contacter",
    location: "Abobo PK 18, Abidjan, Côte d'Ivoire",
  },
  en: {
    eyebrow: "OUR INSTITUTION",
    heroTitle: "Knowledge opens",
    heroAccent: "new possibilities.",
    heroText: "Temple of Knowledge Academy is a multidisciplinary training institution committed to learning, skills development and the growth of every learner.",
    heroButton: "Explore our seven centres",
    contactButton: "Contact us",
    motto: "Learn Today, Be better Tomorrow!",
    identityLabel: "WHO WE ARE",
    identityTitle: "One academy, many fields of knowledge.",
    identityText1: "Temple of Knowledge Academy brings together several fields of learning within one institution. Our ambition is to make knowledge accessible, develop skills and support personal, academic and professional growth.",
    identityText2: "Through our seven centres, we offer diverse learning pathways designed for children, school pupils, students, adults, professionals and organisations.",
    visionLabel: "OUR VISION",
    visionTitle: "Contributing to a society where everyone can learn and grow.",
    visionText: "We aspire to become a leading academy in training, educational support and skills development by providing relevant, accessible and forward-looking learning experiences.",
    missionLabel: "OUR MISSION",
    missionTitle: "Educate, support and unlock potential.",
    missionText: "Design and deliver quality training, support each learner according to their needs and empower them to develop their knowledge, abilities and independence.",
    valuesLabel: "OUR VALUES",
    valuesTitle: "The principles that guide our work.",
    values: [
      ["Excellence", "Pursue quality in teaching, services and learner support."],
      ["Integrity", "Act with honesty, responsibility and respect for our commitments."],
      ["Discipline", "Encourage rigour, consistency and a strong work ethic."],
      ["Accessibility", "Promote access to knowledge and learning opportunities for everyone."],
      ["Innovation", "Encourage methods and tools suited to today's needs."],
      ["Respect", "Value every individual, their background and their potential."],
    ],
    centresLabel: "OUR SEVEN CENTRES",
    centresTitle: "Seven fields to learn, create and grow.",
    centresText: "Each centre has its own area of focus and contributes to the overall mission of Temple of Knowledge Academy.",
    discover: "Explore this centre",
    pedagogyLabel: "OUR TEACHING APPROACH",
    pedagogyTitle: "Learners at the heart of our approach.",
    pedagogyText: "We promote a structured and progressive approach combining knowledge acquisition, practical application, guidance and assessment.",
    methods: [
      ["Listen and guide", "Understand each learner's needs, level and goals."],
      ["Learn progressively", "Organise content according to a coherent learning progression."],
      ["Practise and apply", "Encourage exercises, practical situations and projects."],
      ["Assess and support", "Measure progress and adapt guidance to identified needs."],
    ],
    audiencesLabel: "WHO WE SERVE",
    audiencesTitle: "Learning at every stage of life.",
    audiences: ["Children and school pupils", "Students and recent graduates", "Adults and returning learners", "Workers and professionals", "Businesses and organisations"],
    commitmentsLabel: "OUR COMMITMENTS",
    commitmentsTitle: "A learning experience built on quality.",
    commitments: ["Programmes adapted to learners' needs", "Educational guidance and support", "Clear learning objectives", "A strong focus on progress", "Flexible learning opportunities"],
    joinLabel: "JOIN OUR ACADEMY",
    joinTitle: "Your next step begins with the decision to learn.",
    joinText: "Explore our programmes and talk to our team to identify the learning pathway that matches your goals.",
    joinButton: "Explore our courses",
    contact: "Contact us",
    location: "Abobo PK 18, Abidjan, Côte d'Ivoire",
  },
};

export default function AcademiePage() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <main className="academy-page" lang={language}>
      <section className="academy-hero">
        <div className="academy-hero-overlay" />
        <div className="academy-container academy-hero-content">
          <span className="academy-eyebrow">{t.eyebrow}</span>
          <h1>{t.heroTitle}<span>{t.heroAccent}</span></h1>
          <p>{t.heroText}</p>
          <div className="academy-hero-actions">
            <a href="#centres" className="academy-button academy-button-gold">{t.heroButton}</a>
            <a href="#contact-academie" className="academy-button academy-button-outline">{t.contactButton}</a>
          </div>
          <div className="academy-motto">{t.motto}</div>
        </div>
        <div className="academy-hero-number">TK<span>ACADEMY</span></div>
      </section>

      <section className="academy-identity academy-section">
        <div className="academy-container academy-identity-grid">
          <div className="academy-section-heading">
            <span className="academy-eyebrow">{t.identityLabel}</span>
            <h2>{t.identityTitle}</h2>
          </div>
          <div className="academy-body-copy">
            <p>{t.identityText1}</p>
            <p>{t.identityText2}</p>
          </div>
        </div>
      </section>

      <section className="academy-purpose academy-section">
        <div className="academy-container academy-purpose-grid">
          <article className="academy-purpose-card academy-vision">
            <span className="academy-eyebrow">{t.visionLabel}</span>
            <h2>{t.visionTitle}</h2>
            <p>{t.visionText}</p>
          </article>
          <article className="academy-purpose-card academy-mission">
            <span className="academy-eyebrow">{t.missionLabel}</span>
            <h2>{t.missionTitle}</h2>
            <p>{t.missionText}</p>
          </article>
        </div>
      </section>

      <section className="academy-values academy-section">
        <div className="academy-container">
          <div className="academy-section-heading academy-centered">
            <span className="academy-eyebrow">{t.valuesLabel}</span>
            <h2>{t.valuesTitle}</h2>
          </div>
          <div className="academy-values-grid">
            {t.values.map(([title, description], index) => (
              <article className="academy-value-card" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="academy-centres academy-section" id="centres">
        <div className="academy-container">
          <div className="academy-section-heading academy-centered">
            <span className="academy-eyebrow">{t.centresLabel}</span>
            <h2>{t.centresTitle}</h2>
            <p>{t.centresText}</p>
          </div>
          <div className="academy-centres-grid">
            {centres.map((centre) => (
              <article className="academy-centre-card" key={centre.number}>
                <div className="academy-centre-top">
                  <span className="academy-centre-number">{centre.number}</span>
                  <span className="academy-centre-icon">{centre.icon}</span>
                </div>
                <h3>{centre.title[language]}</h3>
                <p>{centre.description[language]}</p>
                <ul>
                  {centre.details[language].map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <Link href={`/services/${centre.slug}`} className="academy-centre-link">
                  {t.discover} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="academy-pedagogy academy-section">
        <div className="academy-container">
          <div className="academy-section-heading academy-centered">
            <span className="academy-eyebrow">{t.pedagogyLabel}</span>
            <h2>{t.pedagogyTitle}</h2>
            <p>{t.pedagogyText}</p>
          </div>
          <div className="academy-method-grid">
            {t.methods.map(([title, description], index) => (
              <article className="academy-method-card" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="academy-audiences academy-section">
        <div className="academy-container academy-audiences-grid">
          <div>
            <span className="academy-eyebrow">{t.audiencesLabel}</span>
            <h2>{t.audiencesTitle}</h2>
          </div>
          <ul>
            {t.audiences.map((audience) => <li key={audience}>{audience}</li>)}
          </ul>
        </div>
      </section>

      <section className="academy-commitments academy-section">
        <div className="academy-container">
          <div className="academy-section-heading academy-centered">
            <span className="academy-eyebrow">{t.commitmentsLabel}</span>
            <h2>{t.commitmentsTitle}</h2>
          </div>
          <div className="academy-commitments-list">
            {t.commitments.map((item, index) => (
              <div key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="academy-cta" id="contact-academie">
        <div className="academy-container academy-cta-inner">
          <div>
            <span className="academy-eyebrow">{t.joinLabel}</span>
            <h2>{t.joinTitle}</h2>
            <p>{t.joinText}</p>
            <small>{t.location}</small>
          </div>
          <div className="academy-cta-actions">
            <Link href="/register" className="academy-button academy-button-gold">{t.joinButton}</Link>
            <a href="mailto:templeofknowledge333@gmail.com" className="academy-button academy-button-outline">{t.contact}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
