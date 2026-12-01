"use client";

import Link from "next/link";
import type { Language } from "./language-provider";

type NavigationProps = {
  language: Language;
  onNavigate: () => void;
};

export default function Navigation({ language, onNavigate }: NavigationProps) {
  const links =
    language === "fr"
      ? [
          { href: "/", label: "Accueil" },
          { href: "/academie", label: "L'Académie" },
          { href: "/#courses", label: "Nos formations" },
          { href: "/#coaching", label: "Coaching" },
          { href: "/#team", label: "Notre équipe" },
          { href: "/#contact", label: "Contact" },
        ]
      : [
          { href: "/", label: "Home" },
          { href: "/academie", label: "The Academy" },
          { href: "/#courses", label: "Our courses" },
          { href: "/#coaching", label: "Coaching" },
          { href: "/#team", label: "Our team" },
          { href: "/#contact", label: "Contact" },
        ];

  return (
    <nav className="tk-centres-nav" aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}>
      {links.map((link) => (
        <Link key={link.href + link.label} href={link.href} onClick={onNavigate}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
