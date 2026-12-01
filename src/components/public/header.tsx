"use client";

import { useState } from "react";
import Link from "next/link";
import Navigation from "./navigation";
import { useLanguage } from "./language-provider";
import "./header.scss";

export default function Header() {
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  return (
    <header className={`tk-centres-header ${menuOpen ? "tk-centres-header--open" : ""}`}>
      <Link href="/" className="tk-centres-brand" onClick={closeMenus}>
        <img
          src="/images/branding/temple-logo-square.jpg"
          alt="Temple of Knowledge Academy"
          width="76"
          height="76"
        />
        <span className="tk-centres-brand-text">
          <strong>Temple of Knowledge Academy</strong>
          <small>Learn Today, Be Better Tomorrow!</small>
        </span>
      </Link>

      <button
        type="button"
        className="tk-centres-menu-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="tk-centres-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "×" : "☰"}
      </button>

      <div id="tk-centres-navigation" className="tk-centres-navigation">
        <Navigation language={language} onNavigate={closeMenus} />
      </div>

      <div className="tk-centres-actions">
        <button
          type="button"
          className="tk-centres-icon-button tk-centres-language-button"
          aria-label={language === "fr" ? "Switch to English" : "Passer en français"}
          title={language === "fr" ? "English" : "Français"}
          onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M2.8 12h18.4M12 2.5c2.4 2.6 3.6 5.8 3.6 9.5s-1.2 6.9-3.6 9.5c-2.4-2.6-3.6-5.8-3.6-9.5S9.6 5.1 12 2.5Z" />
          </svg>
          <span>{language.toUpperCase()}</span>
        </button>

        <div className="tk-centres-account">
          <button
            type="button"
            className="tk-centres-icon-button"
            aria-label={language === "fr" ? "Espace utilisateur" : "User account"}
            aria-expanded={accountOpen}
            onClick={() => setAccountOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
            </svg>
          </button>

          {accountOpen && (
            <div className="tk-centres-account-menu">
              <Link href="/login" onClick={closeMenus}>
                {language === "fr" ? "Connexion" : "Login"}
              </Link>
              <Link href="/register" onClick={closeMenus}>
                {language === "fr" ? "Inscription" : "Register"}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
