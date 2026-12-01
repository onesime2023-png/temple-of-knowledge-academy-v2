"use client";

import Link from "next/link";
import { useState } from "react";
import "./page.scss";

const programmes = [
  {
    icon: "01",
    title: "Informatique fondamentale",
    en: "Computer Fundamentals",
    description: "Acquérir les bases essentielles de l'informatique, comprendre le fonctionnement d'un ordinateur et maîtriser son environnement numérique.",
    descriptionEn: "Acquire essential IT knowledge, understand how computers work and master the digital environment.",
    modules: ["Architecture et composants informatiques", "Systèmes d'exploitation Windows et Linux", "Gestion des fichiers et données", "Internet et environnement numérique"],
    modulesEn: ["Computer architecture and components", "Windows and Linux operating systems", "File and data management", "Internet and digital environment"],
    level: "Débutant",
  },
  {
    icon: "02",
    title: "Bureautique et productivité",
    en: "Office and Productivity",
    description: "Développer une maîtrise professionnelle des outils bureautiques et collaboratifs utilisés dans les organisations.",
    descriptionEn: "Develop professional mastery of office and collaborative tools used in organizations.",
    modules: ["Microsoft Word", "Microsoft Excel et analyse de données", "Microsoft PowerPoint", "Microsoft Access", "Microsoft 365 et outils collaboratifs"],
    modulesEn: ["Microsoft Word", "Microsoft Excel and data analysis", "Microsoft PowerPoint", "Microsoft Access", "Microsoft 365 and collaboration tools"],
    level: "Débutant à avancé",
  },
  {
    icon: "03",
    title: "Programmation et algorithmique",
    en: "Programming and Algorithms",
    description: "Apprendre à raisonner comme un programmeur, concevoir des algorithmes et développer des applications.",
    descriptionEn: "Learn computational thinking, design algorithms and develop applications.",
    modules: ["Logique et algorithmique", "Variables, conditions et boucles", "Programmation Python", "JavaScript et programmation moderne", "Structures de données"],
    modulesEn: ["Logic and algorithms", "Variables, conditions and loops", "Python programming", "JavaScript and modern programming", "Data structures"],
    level: "Débutant à avancé",
  },
  {
    icon: "04",
    title: "Développement web",
    en: "Web Development",
    description: "Concevoir, développer et déployer des sites web et applications web modernes, performants et accessibles.",
    descriptionEn: "Design, develop and deploy modern, efficient and accessible websites and web applications.",
    modules: ["HTML5 et CSS3", "JavaScript", "Responsive Web Design", "React et Next.js", "Développement backend et API", "Déploiement et maintenance"],
    modulesEn: ["HTML5 and CSS3", "JavaScript", "Responsive Web Design", "React and Next.js", "Backend development and APIs", "Deployment and maintenance"],
    level: "Débutant à avancé",
  },
  {
    icon: "05",
    title: "Développement logiciel",
    en: "Software Development",
    description: "Maîtriser les méthodes et les outils nécessaires à la conception, au développement et à la maintenance des logiciels.",
    descriptionEn: "Master the methods and tools needed to design, develop and maintain software.",
    modules: ["Méthodes de conception logicielle", "Programmation orientée objet", "Java et C", "Architecture logicielle", "Tests et débogage", "Gestion de versions avec Git"],
    modulesEn: ["Software design methods", "Object-oriented programming", "Java and C", "Software architecture", "Testing and debugging", "Version control with Git"],
    level: "Intermédiaire à avancé",
  },
  {
    icon: "06",
    title: "Bases de données et data",
    en: "Databases and Data",
    description: "Organiser, administrer, interroger et exploiter les données pour répondre aux besoins des entreprises.",
    descriptionEn: "Organize, administer, query and use data to meet business needs.",
    modules: ["Modélisation des données", "SQL et bases relationnelles", "MySQL et PostgreSQL", "Administration des bases de données", "Analyse et visualisation des données"],
    modulesEn: ["Data modelling", "SQL and relational databases", "MySQL and PostgreSQL", "Database administration", "Data analysis and visualization"],
    level: "Débutant à avancé",
  },
  {
    icon: "07",
    title: "Réseaux et administration systèmes",
    en: "Networking and Systems Administration",
    description: "Installer, configurer, administrer et sécuriser les infrastructures informatiques et réseaux.",
    descriptionEn: "Install, configure, administer and secure IT infrastructure and networks.",
    modules: ["Fondamentaux des réseaux", "Adressage IP et sous-réseaux", "Routage et commutation", "Configuration des équipements réseau", "Administration Windows et Linux", "Virtualisation"],
    modulesEn: ["Network fundamentals", "IP addressing and subnetting", "Routing and switching", "Network device configuration", "Windows and Linux administration", "Virtualization"],
    level: "Débutant à avancé",
  },
  {
    icon: "08",
    title: "Cybersécurité",
    en: "Cybersecurity",
    description: "Comprendre les menaces numériques et apprendre à protéger les systèmes, les réseaux et les informations.",
    descriptionEn: "Understand digital threats and learn to protect systems, networks and information.",
    modules: ["Fondamentaux de la cybersécurité", "Sécurité des systèmes et réseaux", "Gestion des risques", "Protection des données", "Sécurité des applications", "Sensibilisation aux cybermenaces"],
    modulesEn: ["Cybersecurity fundamentals", "System and network security", "Risk management", "Data protection", "Application security", "Cyber threat awareness"],
    level: "Débutant à avancé",
  },
  {
    icon: "09",
    title: "Cloud computing",
    en: "Cloud Computing",
    description: "Découvrir les infrastructures cloud, les services en ligne et les technologies de déploiement modernes.",
    descriptionEn: "Explore cloud infrastructure, online services and modern deployment technologies.",
    modules: ["Principes du cloud computing", "Infrastructure et services cloud", "Stockage et calcul", "Déploiement d'applications", "Sécurité et gestion des ressources cloud"],
    modulesEn: ["Cloud computing principles", "Cloud infrastructure and services", "Storage and computing", "Application deployment", "Cloud security and resource management"],
    level: "Intermédiaire à avancé",
  },
  {
    icon: "10",
    title: "Intelligence artificielle",
    en: "Artificial Intelligence",
    description: "Comprendre les technologies d'intelligence artificielle et développer des compétences pour les utiliser et les intégrer dans des projets.",
    descriptionEn: "Understand artificial intelligence technologies and develop skills to use and integrate them into projects.",
    modules: ["Introduction à l'intelligence artificielle", "Principes du machine learning", "Données et modèles", "IA générative et ingénierie des prompts", "Automatisation intelligente", "Éthique et usages responsables"],
    modulesEn: ["Introduction to artificial intelligence", "Machine learning principles", "Data and models", "Generative AI and prompt engineering", "Intelligent automation", "Ethics and responsible use"],
    level: "Initiation à avancé",
  },
  {
    icon: "11",
    title: "Maintenance informatique",
    en: "Computer Maintenance",
    description: "Diagnostiquer les pannes, entretenir les équipements et assurer le bon fonctionnement des installations informatiques.",
    descriptionEn: "Diagnose faults, maintain equipment and ensure the proper operation of IT installations.",
    modules: ["Architecture matérielle", "Assemblage et installation", "Diagnostic et dépannage", "Maintenance préventive et corrective", "Installation des logiciels", "Assistance technique"],
    modulesEn: ["Hardware architecture", "Assembly and installation", "Diagnostics and troubleshooting", "Preventive and corrective maintenance", "Software installation", "Technical support"],
    level: "Débutant à avancé",
  },
];

const certifications = [
  {
    name: "Cisco",
    initials: "CISCO",
    title: "Réseaux et infrastructures",
    en: "Networking and Infrastructure",
    description: "Préparation aux parcours de réseautique, à l'administration des réseaux et à la certification CCNA.",
    descriptionEn: "Preparation for networking, network administration and CCNA certification pathways.",
    exams: "CCNA et parcours réseau",
    color: "cisco",
  },
  {
    name: "Microsoft",
    initials: "MS",
    title: "Technologies Microsoft et Azure",
    en: "Microsoft Technologies and Azure",
    description: "Préparation aux compétences Microsoft 365, Azure, administration, sécurité et services cloud.",
    descriptionEn: "Preparation for Microsoft 365, Azure, administration, security and cloud services.",
    exams: "Parcours Microsoft et Azure",
    color: "microsoft",
  },
  {
    name: "Amazon Web Services",
    initials: "AWS",
    title: "Cloud computing",
    en: "Cloud Computing",
    description: "Préparation aux fondamentaux du cloud, à l'architecture, au développement et aux services AWS.",
    descriptionEn: "Preparation for cloud fundamentals, architecture, development and AWS services.",
    exams: "AWS Certification pathways",
    color: "aws",
  },
  {
    name: "CompTIA",
    initials: "CT",
    title: "Compétences informatiques professionnelles",
    en: "Professional IT Skills",
    description: "Préparation aux parcours de support informatique, réseaux et sécurité.",
    descriptionEn: "Preparation for IT support, networking and security pathways.",
    exams: "A+, Network+, Security+",
    color: "comptia",
  },
];

const faqs = [
  {
    q: "Faut-il avoir des connaissances informatiques pour s'inscrire ?",
    a: "Non. Certains parcours sont accessibles aux débutants complets. Un positionnement initial permet d'orienter chaque apprenant vers le niveau adapté.",
    qe: "Do I need prior computer knowledge to enroll?",
    ae: "No. Some programmes are open to complete beginners. An initial assessment helps place each learner at the appropriate level.",
  },
  {
    q: "Les formations sont-elles pratiques ?",
    a: "Oui. Les apprentissages associent les explications théoriques, les démonstrations, les exercices, les ateliers et les projets pratiques selon le programme.",
    qe: "Are the courses practical?",
    ae: "Yes. Learning combines theory, demonstrations, exercises, workshops and practical projects according to the programme.",
  },
  {
    q: "Peut-on suivre les formations à distance ?",
    a: "Des modalités en présentiel, à distance ou hybrides peuvent être proposées selon la formation, les équipements et l'organisation pédagogique.",
    qe: "Can I study remotely?",
    ae: "On-site, remote or hybrid options may be offered depending on the course, equipment and educational arrangements.",
  },
  {
    q: "Temple of Knowledge Academy délivre-t-elle les certifications Cisco, Microsoft, AWS et CompTIA ?",
    a: "Le centre peut proposer des formations et une préparation aux examens de ces organismes. La certification officielle est délivrée par l'organisme concerné ou son dispositif autorisé. Les examens et accréditations disponibles seront communiqués selon les partenariats effectivement établis.",
    qe: "Does Temple of Knowledge Academy issue Cisco, Microsoft, AWS and CompTIA certifications?",
    ae: "The centre can provide training and exam preparation for these organizations. Official certification is issued by the relevant organization or its authorized system. Available examinations and accreditations will be communicated according to partnerships actually established.",
  },
  {
    q: "Les formations donnent-elles lieu à une attestation ?",
    a: "Une attestation de formation de Temple of Knowledge Academy peut être prévue selon le programme et les conditions de validation. Elle doit être distinguée d'une certification professionnelle externe.",
    qe: "Do courses lead to a certificate?",
    ae: "A Temple of Knowledge Academy training certificate may be provided according to the programme and completion requirements. It is distinct from an external professional certification.",
  },
  {
    q: "Comment choisir une formation ?",
    a: "Vous pouvez consulter les programmes et adresser une demande d'information. L'équipe pourra vous orienter selon votre niveau, vos objectifs et votre disponibilité.",
    qe: "How do I choose a course?",
    ae: "You can explore the programmes and submit an enquiry. The team can guide you according to your level, goals and availability.",
  },
];

const translations = {
  fr: {
    eyebrow: "TEMPLE OF KNOWLEDGE ACADEMY • FORMATION & INNOVATION",
    title: "CENTRE DE FORMATION EN",
    titleAccent: "SCIENCES DE L'INFORMATIQUE",
    subtitle: "Comprendre la technologie. Maîtriser les outils. Construire les solutions de demain.",
    intro: "Un centre dédié à l'acquisition de compétences informatiques, au développement des capacités techniques et à la préparation aux métiers du numérique.",
    discover: "Découvrir nos formations",
    apply: "Demander une admission",
    stats: ["Domaines de formation", "Parcours certifiants", "Apprentissage pratique"],
    aboutLabel: "NOTRE CENTRE",
    aboutTitle: "La connaissance informatique au service de votre avenir",
    aboutText: "Le Centre de formation en sciences de l'informatique de Temple of Knowledge Academy accompagne les apprenants dans la découverte, la maîtrise et l'approfondissement des technologies informatiques. Il propose des parcours progressifs permettant de développer des compétences fondamentales, techniques et professionnelles.",
    aboutText2: "Notre ambition est de rendre les savoirs informatiques accessibles, structurés et directement mobilisables dans les études, l'emploi, l'entrepreneuriat et les projets personnels.",
    mission: "Notre mission",
    missionText: "Former des apprenants capables de comprendre, utiliser, concevoir, administrer et sécuriser les technologies informatiques.",
    vision: "Notre vision",
    visionText: "Contribuer à l'émergence d'une génération compétente, autonome et responsable face aux transformations numériques.",
    values: "Nos engagements",
    valuesText: "Qualité pédagogique, pratique, progression, accompagnement et responsabilité numérique.",
    programmesLabel: "NOTRE OFFRE DE FORMATION",
    programmesTitle: "Explorez nos domaines de spécialisation",
    programmesIntro: "Des formations organisées par domaine, avec des contenus progressifs et des objectifs de compétences clairement définis.",
    modules: "Principaux modules",
    level: "Niveau indicatif",
    certificationLabel: "CERTIFICATIONS INTERNATIONALES",
    certificationTitle: "Préparez-vous aux standards internationaux",
    certificationIntro: "Des parcours de formation et de préparation aux certifications reconnues dans l'industrie informatique.",
    preparation: "Préparation aux parcours",
    certificationNotice: "Important : la préparation proposée par le centre ne vaut pas accréditation officielle. Les examens de certification sont soumis aux règles et aux conditions des organismes certificateurs et de leurs centres autorisés.",
    methodologyLabel: "NOTRE APPROCHE",
    methodologyTitle: "Apprendre en comprenant et en pratiquant",
    methodologyIntro: "Une pédagogie progressive qui relie les connaissances aux situations concrètes.",
    methods: [
      ["01", "Cours structurés", "Des notions expliquées progressivement, avec des objectifs d'apprentissage précis."],
      ["02", "Démonstrations", "Présentation des outils, environnements et méthodes utilisés dans les métiers informatiques."],
      ["03", "Travaux pratiques", "Exercices, manipulations, configurations et mises en situation."],
      ["04", "Projets", "Réalisation de projets permettant de mobiliser les compétences acquises."],
      ["05", "Évaluation", "Évaluation des connaissances et des compétences techniques."],
      ["06", "Accompagnement", "Orientation et suivi pédagogique en fonction de la progression."],
    ],
    pathwayLabel: "VOTRE PARCOURS",
    pathwayTitle: "Une progression adaptée à votre niveau",
    steps: [
      ["01", "Découverte", "Acquérir les bases et se familiariser avec l'environnement informatique."],
      ["02", "Consolidation", "Renforcer les connaissances et développer les premières compétences techniques."],
      ["03", "Spécialisation", "Choisir un domaine et approfondir les technologies correspondantes."],
      ["04", "Professionnalisation", "Réaliser des projets et préparer son insertion ou son évolution professionnelle."],
    ],
    audienceLabel: "À QUI S'ADRESSE LE CENTRE ?",
    audienceTitle: "Des parcours pour différents profils",
    audiences: [
      "Élèves et étudiants souhaitant acquérir des compétences informatiques.",
      "Débutants désirant découvrir les métiers et les outils numériques.",
      "Professionnels souhaitant actualiser ou renforcer leurs compétences.",
      "Entrepreneurs et porteurs de projets numériques.",
      "Personnes en reconversion ou en recherche de nouvelles perspectives professionnelles.",
    ],
    careersLabel: "PERSPECTIVES",
    careersTitle: "Des compétences pour de nombreux métiers",
    careers: ["Technicien informatique", "Développeur web", "Développeur logiciel", "Technicien réseaux", "Administrateur systèmes", "Technicien support", "Analyste de données junior", "Assistant cybersécurité", "Technicien de maintenance", "Assistant cloud"],
    careersNote: "Les débouchés dépendent du niveau atteint, de l'expérience, des compétences démontrées et des exigences des employeurs. Une formation ne garantit pas automatiquement un emploi.",
    modalitiesLabel: "ORGANISATION DES FORMATIONS",
    modalitiesTitle: "Des modalités adaptées aux besoins",
    modalities: [
      ["Présentiel", "Apprentissage accompagné dans un environnement de formation."],
      ["À distance", "Apprentissage utilisant des ressources et outils numériques, lorsque disponible."],
      ["Hybride", "Combinaison de séances en présentiel et d'activités à distance."],
      ["Individuel ou collectif", "Organisation selon le programme et les besoins pédagogiques."],
    ],
    faqLabel: "FOIRE AUX QUESTIONS",
    faqTitle: "Questions fréquentes",
    ctaTitle: "Votre avenir numérique commence ici.",
    ctaText: "Identifiez votre objectif, découvrez les parcours adaptés et faites le premier pas vers le développement de vos compétences informatiques.",
    ctaButton: "Commencer mon inscription",
    contactButton: "Nous contacter",
    footerNote: "Learn Today, Be Better Tomorrow!",
    home: "Accueil",
    centres: "Nos centres",
    allProgrammes: "Demander le programme complet",
    showMore: "Voir les détails",
    showLess: "Réduire",
    language: "FR",
  },
  en: {
    eyebrow: "TEMPLE OF KNOWLEDGE ACADEMY • TRAINING & INNOVATION",
    title: "COMPUTER SCIENCE",
    titleAccent: "TRAINING CENTRE",
    subtitle: "Understand technology. Master the tools. Build tomorrow's solutions.",
    intro: "A centre dedicated to IT skills, technical development and preparation for careers in the digital industry.",
    discover: "Explore our courses",
    apply: "Apply for admission",
    stats: ["Training areas", "Certification pathways", "Practical learning"],
    aboutLabel: "OUR CENTRE",
    aboutTitle: "Computer knowledge for your future",
    aboutText: "The Computer Science Training Centre at Temple of Knowledge Academy supports learners in discovering, mastering and deepening their knowledge of information technologies. It offers progressive learning pathways that develop fundamental, technical and professional skills.",
    aboutText2: "Our ambition is to make computer knowledge accessible, structured and directly useful for education, employment, entrepreneurship and personal projects.",
    mission: "Our mission",
    missionText: "Train learners to understand, use, design, administer and secure information technologies.",
    vision: "Our vision",
    visionText: "Contribute to a generation that is skilled, independent and responsible in the face of digital transformation.",
    values: "Our commitments",
    valuesText: "Educational quality, practical learning, progression, support and digital responsibility.",
    programmesLabel: "OUR TRAINING OFFER",
    programmesTitle: "Explore our areas of specialization",
    programmesIntro: "Training programmes organized by subject, with progressive content and clearly defined learning objectives.",
    modules: "Main modules",
    level: "Indicative level",
    certificationLabel: "INTERNATIONAL CERTIFICATIONS",
    certificationTitle: "Prepare for international standards",
    certificationIntro: "Training and exam-preparation pathways for certifications recognized in the IT industry.",
    preparation: "Preparation pathways",
    certificationNotice: "Important: training and exam preparation do not constitute official accreditation. Certification exams are subject to the rules and requirements of the certifying organizations and their authorized testing centres.",
    methodologyLabel: "OUR APPROACH",
    methodologyTitle: "Learn through understanding and practice",
    methodologyIntro: "A progressive teaching approach connecting knowledge with real-world situations.",
    methods: [
      ["01", "Structured lessons", "Concepts explained progressively with clear learning objectives."],
      ["02", "Demonstrations", "Introduction to tools, environments and methods used in IT professions."],
      ["03", "Practical work", "Exercises, hands-on activities, configurations and simulations."],
      ["04", "Projects", "Projects designed to apply the skills acquired."],
      ["05", "Assessment", "Assessment of knowledge and technical skills."],
      ["06", "Support", "Guidance and educational follow-up based on individual progress."],
    ],
    pathwayLabel: "YOUR LEARNING PATH",
    pathwayTitle: "Progress at your own level",
    steps: [
      ["01", "Discovery", "Learn the basics and become familiar with the IT environment."],
      ["02", "Development", "Strengthen knowledge and develop initial technical skills."],
      ["03", "Specialization", "Choose a field and deepen your knowledge of relevant technologies."],
      ["04", "Professional development", "Complete projects and prepare for employment or career advancement."],
    ],
    audienceLabel: "WHO IS THIS CENTRE FOR?",
    audienceTitle: "Programmes for different profiles",
    audiences: [
      "Pupils and students seeking IT skills.",
      "Beginners interested in digital tools and careers.",
      "Professionals wishing to update or strengthen their skills.",
      "Entrepreneurs and digital project founders.",
      "People changing careers or seeking new professional opportunities.",
    ],
    careersLabel: "CAREER OPPORTUNITIES",
    careersTitle: "Skills for a wide range of careers",
    careers: ["IT technician", "Web developer", "Software developer", "Network technician", "Systems administrator", "IT support technician", "Junior data analyst", "Cybersecurity assistant", "Maintenance technician", "Cloud assistant"],
    careersNote: "Career opportunities depend on the level achieved, experience, demonstrated skills and employer requirements. Training does not automatically guarantee employment.",
    modalitiesLabel: "TRAINING ORGANIZATION",
    modalitiesTitle: "Flexible learning arrangements",
    modalities: [
      ["On-site", "Guided learning in a training environment."],
      ["Online", "Learning using digital resources and tools, where available."],
      ["Hybrid", "Combination of on-site sessions and remote activities."],
      ["Individual or group", "Organization according to the programme and educational needs."],
    ],
    faqLabel: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Your digital future starts here.",
    ctaText: "Identify your goal, explore suitable programmes and take the first step towards developing your IT skills.",
    ctaButton: "Start my application",
    contactButton: "Contact us",
    footerNote: "Learn Today, Be Better Tomorrow!",
    home: "Home",
    centres: "Our centres",
    allProgrammes: "Request the full programme",
    showMore: "View details",
    showLess: "Show less",
    language: "EN",
  },
};

export default function ComputerScienceCentrePage() {
  const [language, setLanguage] = useState<"fr" | "en">("fr");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = translations[language];

  return (
    <main className="cs-centre">
      <div className="cs-topbar">
        <span>TEMPLE OF KNOWLEDGE ACADEMY</span>
        <button className="cs-language" onClick={() => setLanguage(language === "fr" ? "en" : "fr")} aria-label="Change language">
          {language === "fr" ? "ENGLISH" : "FRANÇAIS"} <span>↗</span>
        </button>
      </div>

      <nav className="cs-breadcrumb">
        <Link href="/">{t.home}</Link><span>/</span>
        <Link href="/#centres">{t.centres}</Link><span>/</span>
        <span>Sciences informatiques</span>
      </nav>

      <section className="cs-hero">
        <div className="cs-hero-grid">
          <div className="cs-hero-copy">
            <div className="cs-eyebrow"><span></span>{t.eyebrow}</div>
            <h1>{t.title}<strong>{t.titleAccent}</strong></h1>
            <p className="cs-hero-subtitle">{t.subtitle}</p>
            <p className="cs-hero-description">{t.intro}</p>
            <div className="cs-hero-actions">
              <a href="#programmes" className="cs-btn cs-btn-gold">{t.discover} <span>→</span></a>
              <Link href="/register" className="cs-btn cs-btn-outline">{t.apply}</Link>
            </div>
            <p className="cs-motto">Learn Today, Be Better Tomorrow!</p>
          </div>

          <div className="cs-hero-visual" aria-label="Computer science and technology">
            <div className="cs-orbit cs-orbit-one"></div>
            <div className="cs-orbit cs-orbit-two"></div>
            <div className="cs-tech-card cs-tech-card-main">
              <div className="cs-window-bar"><i></i><i></i><i></i><span>technology.ts</span></div>
              <div className="cs-code">
                <p><span>01</span> <b>const</b> future = {`{`}</p>
                <p><span>02</span> &nbsp; skills: <em>&quot;knowledge&quot;</em>,</p>
                <p><span>03</span> &nbsp; learning: <em>&quot;continuous&quot;</em>,</p>
                <p><span>04</span> &nbsp; innovation: <em>true</em></p>
                <p><span>05</span> {`}`};</p>
                <p className="cs-code-comment">{"// Build your future."}</p>
              </div>
            </div>
            <div className="cs-floating-icon cs-float-code">&lt;/&gt;</div>
            <div className="cs-floating-icon cs-float-ai">AI</div>
            <div className="cs-floating-icon cs-float-network">⌘</div>
            <div className="cs-hero-caption"><span></span> LEARN · CREATE · INNOVATE</div>
          </div>
        </div>
        <div className="cs-hero-bottom">
          <span>01 / 07 CENTRES OF EXCELLENCE</span>
          <span>COMPUTER SCIENCE & DIGITAL TECHNOLOGY</span>
        </div>
      </section>

      <section className="cs-stats">
        <div><strong>11+</strong><span>{t.stats[0]}</span></div>
        <div><strong>04</strong><span>{t.stats[1]}</span></div>
        <div><strong>100%</strong><span>{t.stats[2]}</span></div>
      </section>

      <section className="cs-section cs-about" id="presentation">
        <div className="cs-section-heading">
          <span className="cs-kicker">{t.aboutLabel}</span>
          <h2>{t.aboutTitle}</h2>
        </div>
        <div className="cs-about-grid">
          <div className="cs-about-copy">
            <p>{t.aboutText}</p>
            <p>{t.aboutText2}</p>
            <div className="cs-about-highlight">
              <span>TK</span>
              <div><strong>Temple of Knowledge Academy</strong><small>{t.footerNote}</small></div>
            </div>
          </div>
          <div className="cs-principles">
            <article><span>01</span><div><h3>{t.mission}</h3><p>{t.missionText}</p></div></article>
            <article><span>02</span><div><h3>{t.vision}</h3><p>{t.visionText}</p></div></article>
            <article><span>03</span><div><h3>{t.values}</h3><p>{t.valuesText}</p></div></article>
          </div>
        </div>
      </section>

      <section className="cs-section cs-programmes" id="programmes">
        <div className="cs-section-heading cs-heading-center">
          <span className="cs-kicker">{t.programmesLabel}</span>
          <h2>{t.programmesTitle}</h2>
          <p>{t.programmesIntro}</p>
        </div>
        <div className="cs-programme-grid">
          {programmes.map((programme, index) => (
            <article className={`cs-programme-card ${expanded === index ? "is-expanded" : ""}`} key={programme.icon}>
              <div className="cs-card-top"><span className="cs-card-number">{programme.icon}</span><span className="cs-card-mark">TK / CS</span></div>
              <h3>{language === "fr" ? programme.title : programme.en}</h3>
              <p>{language === "fr" ? programme.description : programme.descriptionEn}</p>
              <div className="cs-level"><span>{t.level}</span><strong>{programme.level}</strong></div>
              {expanded === index && (
                <div className="cs-modules">
                  <strong>{t.modules}</strong>
                  <ul>{(language === "fr" ? programme.modules : programme.modulesEn).map((module) => <li key={module}>{module}</li>)}</ul>
                </div>
              )}
              <button className="cs-card-link" onClick={() => setExpanded(expanded === index ? null : index)}>
                {expanded === index ? t.showLess : t.showMore} <span>{expanded === index ? "−" : "+"}</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="cs-section cs-certifications" id="certifications">
        <div className="cs-section-heading">
          <span className="cs-kicker">{t.certificationLabel}</span>
          <h2>{t.certificationTitle}</h2>
          <p>{t.certificationIntro}</p>
        </div>
        <div className="cs-cert-grid">
          {certifications.map((cert) => (
            <article className={`cs-cert-card ${cert.color}`} key={cert.name}>
              <div className="cs-cert-logo">{cert.initials}</div>
              <div className="cs-cert-body">
                <span>{cert.name}</span>
                <h3>{language === "fr" ? cert.title : cert.en}</h3>
                <p>{language === "fr" ? cert.description : cert.descriptionEn}</p>
                <strong>{t.preparation} : {cert.exams}</strong>
              </div>
            </article>
          ))}
        </div>
        <div className="cs-cert-notice"><span>i</span><p>{t.certificationNotice}</p></div>
      </section>

      <section className="cs-section cs-methodology">
        <div className="cs-section-heading cs-heading-center">
          <span className="cs-kicker">{t.methodologyLabel}</span>
          <h2>{t.methodologyTitle}</h2>
          <p>{t.methodologyIntro}</p>
        </div>
        <div className="cs-method-grid">
          {t.methods.map((method) => (
            <article key={method[0]}><span>{method[0]}</span><h3>{method[1]}</h3><p>{method[2]}</p></article>
          ))}
        </div>
      </section>

      <section className="cs-section cs-pathway">
        <div className="cs-section-heading">
          <span className="cs-kicker">{t.pathwayLabel}</span>
          <h2>{t.pathwayTitle}</h2>
        </div>
        <div className="cs-pathway-grid">
          {t.steps.map((step) => (
            <article key={step[0]}><span>{step[0]}</span><div className="cs-path-line"></div><h3>{step[1]}</h3><p>{step[2]}</p></article>
          ))}
        </div>
      </section>

      <section className="cs-section cs-audience">
        <div className="cs-audience-grid">
          <div><span className="cs-kicker">{t.audienceLabel}</span><h2>{t.audienceTitle}</h2></div>
          <ul>{t.audiences.map((audience) => <li key={audience}><span>✓</span>{audience}</li>)}</ul>
        </div>
      </section>

      <section className="cs-section cs-careers">
        <div className="cs-section-heading cs-heading-center">
          <span className="cs-kicker">{t.careersLabel}</span>
          <h2>{t.careersTitle}</h2>
        </div>
        <div className="cs-career-list">
          {t.careers.map((career, index) => <span key={career}><i>{String(index + 1).padStart(2, "0")}</i>{career}</span>)}
        </div>
        <p className="cs-career-note">{t.careersNote}</p>
      </section>

      <section className="cs-section cs-modalities">
        <div className="cs-section-heading cs-heading-center">
          <span className="cs-kicker">{t.modalitiesLabel}</span>
          <h2>{t.modalitiesTitle}</h2>
        </div>
        <div className="cs-modality-grid">
          {t.modalities.map((modality, index) => <article key={modality[0]}><span>0{index + 1}</span><h3>{modality[0]}</h3><p>{modality[1]}</p></article>)}
        </div>
      </section>

      <section className="cs-section cs-faq">
        <div className="cs-section-heading">
          <span className="cs-kicker">{t.faqLabel}</span>
          <h2>{t.faqTitle}</h2>
        </div>
        <div className="cs-faq-list">
          {faqs.map((faq, index) => (
            <article className={openFaq === index ? "active" : ""} key={faq.q}>
              <button onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <span>{language === "fr" ? faq.q : faq.qe}</span><i>{openFaq === index ? "−" : "+"}</i>
              </button>
              {openFaq === index && <p>{language === "fr" ? faq.a : faq.ae}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="cs-final-cta">
        <div className="cs-cta-inner">
          <span className="cs-kicker">TEMPLE OF KNOWLEDGE ACADEMY</span>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <div className="cs-hero-actions">
            <Link href="/register" className="cs-btn cs-btn-gold">{t.ctaButton} <span>→</span></Link>
            <Link href="/contact" className="cs-btn cs-btn-outline">{t.contactButton}</Link>
          </div>
          <span className="cs-cta-motto">{t.footerNote}</span>
        </div>
      </section>

      <div className="cs-bottom-nav">
        <Link href="/">← {t.home}</Link>
        <Link href="/register">{t.apply} →</Link>
      </div>
    </main>
  );
}
