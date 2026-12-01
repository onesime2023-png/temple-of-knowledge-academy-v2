"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import EarthScene from "@/components/earth/earth-scene";
import "./home-bilingual.scss";

type Language = "fr" | "en";

const content = {
  fr: {
    top: "Bienvenue à Temple of Knowledge Academy",
    home: "Accueil",
    about: "L'Académie",
    courses: "Nos formations",
    coaching: "Coaching",
    team: "Notre équipe",
    contact: "Contact",
    login: "Connexion",
    register: "S'inscrire",
    heroTitle: "",
    heroAccent: "",
    heroText: "Des formations de qualité en langues, en éducation et en compétences professionnelles pour construire un avenir meilleur.",
    explore: "Explorer nos formations",
    video: "Découvrir l'académie",
    excellence: "Excellence éducative",
    multilingual: "Formation multilingue",
    tutors: "Formateurs experts",
    flexible: "Apprentissage flexible",
    certified: "Programmes certifiants",
    offerings: "Nos offres de formation",
    offeringsSub: "Une gamme variée de formations pour tous les niveaux et tous les besoins",
    english: "Formation en anglais",
    englishSub: "Anglais général A0 à C2",
    business: "Business English",
    businessSub: "Communication professionnelle",
    academic: "Soutien scolaire",
    academicSub: "De la 6e à la Terminale",
    computer: "Sciences informatiques",
    computerSub: "Les compétences numériques de demain",
    arts: "Arts, musique et culture",
    artsSub: "Musique, arts visuels et créativité",
    allCentres: "Découvrir nos sept centres",
    pedagogy: "Notre pédagogie",
    pedagogyText: "Une approche centrée sur l'apprenant, alliant innovation, pratique et accompagnement personnalisé.",
    interactive: "Apprentissage interactif",
    progressive: "Méthodologie progressive",
    personalized: "Coaching personnalisé",
    recognized: "Certifications reconnues",
    discover: "Découvrir notre approche",
    steps: "Votre inscription en 3 étapes simples",
    step1: "Choisissez votre formation",
    step1Sub: "Ou demandez une formation personnalisée",
    step2: "Remplissez le formulaire",
    step2Sub: "Ou demandez un devis",
    step3: "Commencez votre apprentissage !",
    registerNow: "S'inscrire maintenant",
    question: "Une question ou besoin d'un accompagnement personnalisé ?",
    questionSub: "Contactez-nous. Nous sommes là pour vous aider à réussir !",
    contactUs: "Nous contacter",
    quick: "Liens rapides",
    follow: "Suivez-nous",
    rights: "Tous droits réservés.",
    address: "Abobo PK 18, Abidjan, Côte d'Ivoire",
    centres: [
      ["Formation linguistique", "Anglais général A0–C2, Business English et communication."],
      ["Sciences de l'informatique", "Informatique, programmation et compétences technologiques."],
      ["Soutien scolaire et coaching", "Accompagnement scolaire de la 6e à la Terminale."],
      ["Formation continue", "Cours du soir, perfectionnement et seconde chance."],
      ["Services informatiques et numériques", "Solutions informatiques et prestations numériques."],
      ["Arts, musique et culture", "Expression artistique, musique et culture."],
      ["Études bibliques et théologiques", "Formation biblique et approfondissement théologique."],
    ],
  },
  en: {
    top: "Welcome to Temple of Knowledge Academy",
    home: "Home",
    about: "About",
    courses: "Our Courses",
    coaching: "Coaching",
    team: "Our Team",
    contact: "Contact",
    login: "Login",
    register: "Register",
    heroTitle: "",
    heroAccent: "",
    heroText: "Quality training in languages, education and professional skills for a brighter future.",
    explore: "Explore Our Courses",
    video: "Discover the Academy",
    excellence: "Excellence in Education",
    multilingual: "Multilingual Training",
    tutors: "Expert Tutors",
    flexible: "Flexible Learning",
    certified: "Certified Programs",
    offerings: "Our Training Offerings",
    offeringsSub: "A wide range of courses for all levels and needs",
    english: "English Language",
    englishSub: "General English A0 to C2",
    business: "Business English",
    businessSub: "Professional Communication",
    academic: "Academic Support",
    academicSub: "From 6th grade to final year",
    computer: "Computer Science",
    computerSub: "Digital Skills for the Future",
    arts: "Arts & Culture",
    artsSub: "Music, visual arts and creativity",
    allCentres: "Discover our seven centres",
    pedagogy: "Our Pedagogy",
    pedagogyText: "A learner-centred approach, combining innovation, practice and personalized support.",
    interactive: "Interactive Learning",
    progressive: "Progressive Methodology",
    personalized: "Personalized Coaching",
    recognized: "Recognized Certification",
    discover: "Discover Our Approach",
    steps: "Your Registration in 3 Simple Steps",
    step1: "Choose Your Course",
    step1Sub: "Or request a customized training",
    step2: "Complete the Registration Form",
    step2Sub: "Or request a quotation",
    step3: "Start Learning!",
    registerNow: "Register Now",
    question: "Have a question or need personalized support?",
    questionSub: "Contact us today. We are here to help you succeed!",
    contactUs: "Contact Us",
    quick: "Quick Links",
    follow: "Follow Us",
    rights: "All rights reserved.",
    address: "Abobo PK 18, Abidjan, Côte d'Ivoire",
    centres: [
      ["Language Training Centre", "General English A0–C2, Business English and communication."],
      ["Computer Science Centre", "Computing, programming and technology skills."],
      ["Academic Support & Coaching", "School support from 6th grade to final year."],
      ["Continuing Education Centre", "Evening classes, professional development and second chance education."],
      ["Digital Services Centre", "IT solutions and digital services."],
      ["Arts, Music & Culture Centre", "Artistic expression, music and culture."],
      ["Biblical & Theological Studies", "Biblical training and theological studies."],
    ],
  },
};

const centreLinks = [
  "formation-linguistique",
  "sciences-informatiques",
  "soutien-scolaire",
  "formation-continue",
  "services-numeriques",
  "arts-musique-culture",
  "etudes-bibliques-theologiques",
];

const advantages = [
  { icon: "🏆", key: "excellence" as const },
  { icon: "🌐", key: "multilingual" as const },
  { icon: "👥", key: "tutors" as const },
  { icon: "💻", key: "flexible" as const },
  { icon: "🎖️", key: "certified" as const },
];

export default function PublicHomePage() {
  const [language, setLanguage] = useState<Language>("fr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const t = content[language];

  return (
    <main className="tk-home" lang={language}>

      <header className="tk-header">
        <Link href="/" className="tk-brand">
          <img
            src="/images/branding/temple-logo-square.jpg"
            alt="Temple of Knowledge Academy"
            width="76"
            height="76"
          />

          <span className="tk-brand-text">
            <strong>Temple of Knowledge Academy</strong>
            <small>Learn Today, Be Better Tomorrow!</small>
          </span>
        </Link>

        <button
          type="button"
          className="tk-menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="tk-mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <nav id="tk-mobile-navigation" className={`tk-nav ${menuOpen ? "tk-nav-open" : ""}`}>
          <Link href="/" onClick={() => setMenuOpen(false)}>{t.home}</Link>
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.about}</a>
          <a href="#courses" onClick={() => setMenuOpen(false)}>{t.courses}</a>
          <a href="#coaching" onClick={() => setMenuOpen(false)}>{t.coaching}</a>
          <a href="#team" onClick={() => setMenuOpen(false)}>{t.team}</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>{t.contact}</a>
        </nav>

        <div className="tk-header-actions">
          <button
            type="button"
            className="tk-icon-button tk-language-toggle"
            aria-label={language === "fr" ? "Switch to English" : "Passer en français"}
            title={language === "fr" ? "English" : "Français"}
            onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5" />
              <path d="M2.8 12h18.4M12 2.5c2.4 2.6 3.6 5.8 3.6 9.5s-1.2 6.9-3.6 9.5c-2.4-2.6-3.6-5.8-3.6-9.5S9.6 5.1 12 2.5Z" />
            </svg>
            <span className="tk-current-flag">{language === "fr" ? "🇫🇷" : "🇬🇧"}</span>
          </button>

          <div className="tk-action-dropdown">
            <button
              type="button"
              className="tk-icon-button"
              aria-label={language === "fr" ? "Espace utilisateur" : "User account"}
              aria-expanded={accountOpen}
              onClick={() => {
                setAccountOpen(!accountOpen);
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
              </svg>
            </button>

            {accountOpen && (
              <div className="tk-dropdown-menu tk-account-menu">
                <Link href="/login" onClick={() => {
                  setAccountOpen(false);
                  setMenuOpen(false);
                }}>
                  {t.login}
                </Link>
                <Link href="/register" onClick={() => {
                  setAccountOpen(false);
                  setMenuOpen(false);
                }}>
                  {t.register}
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="tk-hero">
        <div className="tk-hero-content">
          <span className="tk-eyebrow">{t.top}</span>
          <h1>
            {t.heroTitle}
            <span>{t.heroAccent}</span>
          </h1>
          <p>{t.heroText}</p>
          <div className="tk-hero-actions">
            <a href="#courses" className="tk-button tk-button-gold">{t.explore} <span>→</span></a>
            <a href="#about" className="tk-button tk-button-outline">{t.video}</a>
          </div>
        </div>
        <div className="tk-hero-visual" aria-hidden="true">
          <EarthScene />
          <div className="tk-hero-visual-text">
            <span>EDUCATION</span>
            <strong>KNOWLEDGE</strong>
            <span>OPPORTUNITY · EXCELLENCE · SUCCESS</span>
          </div>
        </div>
      </section>

      <section className="tk-advantages" aria-label="Our advantages">
        {advantages.map((item) => (
          <div className="tk-advantage" key={item.key}>
            <span>{item.icon}</span>
            <strong>{t[item.key]}</strong>
          </div>
        ))}
      </section>

      <section className="tk-section tk-courses" id="courses">
        <div className="tk-section-heading">
          <span />
          <div>
            <h2>{t.offerings}</h2>
            <p>{t.offeringsSub}</p>
          </div>
          <span />
        </div>

        <div className="tk-course-grid">
          <Link href="/services/formation-linguistique" className="tk-course-card course-english">
            <img className="tk-course-image" src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80" alt="Apprentissage de l’anglais" loading="lazy" />
            <span className="tk-course-symbol">🇬🇧</span>
            <strong>{t.english}</strong>
            <small>{t.englishSub}</small>
            <span className="tk-course-arrow">↗</span>
          </Link>
          <Link href="/services/formation-linguistique" className="tk-course-card course-business">
            <img className="tk-course-image" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80" alt="Réunion professionnelle" loading="lazy" />
            <span className="tk-course-symbol">💼</span>
            <strong>{t.business}</strong>
            <small>{t.businessSub}</small>
            <span className="tk-course-arrow">↗</span>
          </Link>
          <Link href="/services/soutien-scolaire" className="tk-course-card course-academic">
            <img className="tk-course-image" src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80" alt="Soutien scolaire" loading="lazy" />
            <span className="tk-course-symbol">🎓</span>
            <strong>{t.academic}</strong>
            <small>{t.academicSub}</small>
            <span className="tk-course-arrow">↗</span>
          </Link>
          <Link href="/services/sciences-informatiques" className="tk-course-card course-computer">
            <img className="tk-course-image" src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80" alt="Formation informatique" loading="lazy" />
            <span className="tk-course-symbol">💻</span>
            <strong>{t.computer}</strong>
            <small>{t.computerSub}</small>
            <span className="tk-course-arrow">↗</span>
          </Link>
          <Link href="/services/etudes-bibliques-theologiques" className="tk-course-card course-theology">
            <img className="tk-course-image" src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80" alt="Études bibliques et théologiques" loading="lazy" />
            <span className="tk-course-symbol">📖</span>
            <strong>{language === "fr" ? "Études bibliques et théologiques" : "Biblical & Theological Studies"}</strong>
            <small>{language === "fr" ? "Bible, théologie, herméneutique, histoire de l’Église et leadership chrétien." : "Biblical studies, theology, hermeneutics, church history and Christian leadership."}</small>
            <span className="tk-course-arrow">↗</span>
          </Link>

          <Link href="/services/arts-musique-culture" className="tk-course-card course-arts">
            <img className="tk-course-image" src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80" alt="Arts et création artistique" loading="lazy" />
            <span className="tk-course-symbol">🎨</span>
            <strong>{t.arts}</strong>
            <small>{t.artsSub}</small>
            <span className="tk-course-arrow">↗</span>
          </Link>
        </div>

        <div className="tk-centres-link">
          <Link href="/#centres">{t.allCentres} →</Link>
        </div>
      </section>

      <section className="tk-pedagogy" id="about">
        <div className="tk-pedagogy-intro">
          <span className="tk-kicker">TEMPLE OF KNOWLEDGE ACADEMY</span>
          <h2>{t.pedagogy}</h2>
          <p>{t.pedagogyText}</p>
          <a href="#centres" className="tk-button tk-button-gold">{t.discover} →</a>
        </div>
        <div className="tk-pedagogy-points">
          <div><span>🚀</span><strong>{t.interactive}</strong></div>
          <div><span>📊</span><strong>{t.progressive}</strong></div>
          <div><span>🤝</span><strong>{t.personalized}</strong></div>
          <div><span>🏅</span><strong>{t.recognized}</strong></div>
        </div>
      </section>

      <section className="tk-section tk-centres" id="centres">
        <div className="tk-section-heading">
          <span />
          <div>
            <h2>{t.allCentres}</h2>
            <p>Seven centres, one ambition: excellence.</p>
          </div>
          <span />
        </div>
        <div className="tk-centres-grid">
          {t.centres.map(([name, description], index) => (
            <Link
              href={`/services/${centreLinks[index]}`}
              className={`tk-centre-card centre-${index + 1}`}
              key={centreLinks[index]}
            >
              <span className="tk-centre-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{name}</h3>
              <p>{description}</p>
              <span className="tk-centre-more">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="tk-registration">
        <h2>{t.steps}</h2>
        <div className="tk-steps">
          <div><span>1</span><p><strong>{t.step1}</strong><small>{t.step1Sub}</small></p></div>
          <b>››</b>
          <div><span>2</span><p><strong>{t.step2}</strong><small>{t.step2Sub}</small></p></div>
          <b>››</b>
          <div><span>3</span><p><strong>{t.step3}</strong></p></div>
          <Link href="/register" className="tk-button tk-button-gold">{t.registerNow} →</Link>
        </div>
      </section>

      <section className="tk-contact-banner" id="contact">
        <div>
          <h2>{t.question}</h2>
          <p>{t.questionSub}</p>
        </div>
        <a href="mailto:templeofknowledge333@gmail.com" className="tk-button tk-button-gold">{t.contactUs} →</a>
      </section>

      <footer className="tk-footer">
        <div className="tk-footer-main">
          <div className="tk-footer-brand">
            <Image
              src="/images/branding/temple-logo-square.jpg"
              alt="Temple of Knowledge Academy"
              width={68}
              height={68}
            />
            <div>
              <strong>Temple of Knowledge Academy</strong>
            </div>
          </div>
          <div className="tk-footer-contact">
            <strong>{t.contact}</strong>
            <span>✉ templeofknowledge333@gmail.com</span>
            <span>⌖ {t.address}</span>
            <span>☎ +225 07 07 07 07 07</span>
          </div>
          <div className="tk-footer-links">
            <strong>{t.quick}</strong>
            <Link href="/">{t.home}</Link>
            <a href="#about">{t.about}</a>
            <a href="#courses">{t.courses}</a>
            <Link href="/register">{t.register}</Link>
          </div>
          <div className="tk-footer-social">
            <strong>{t.follow}</strong>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
        <div className="tk-footer-bottom">
          <span>© 2026 Temple of Knowledge Academy. {t.rights}</span>
        </div>
      </footer>
    </main>
  );
}
