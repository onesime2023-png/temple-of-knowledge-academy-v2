import type { CentreDefinition } from "../types/centre";

/**
 * Catalogue éditorial des sept centres défini par l'établissement.
 * Ce fichier ne représente ni des enregistrements Supabase ni des données
 * d'inscription : il ne présume d'aucune table ou colonne distante.
 */
export const CENTRES = [
  {
    slug: "formation-linguistique",
    name: "Formation linguistique",
    imageDirectory: "/images/centres/formation-linguistique/",
  },
  {
    slug: "sciences-informatiques",
    name: "Sciences informatiques",
    imageDirectory: "/images/centres/sciences-informatiques/",
  },
  {
    slug: "soutien-scolaire-coaching",
    name: "Soutien scolaire et coaching",
    imageDirectory: "/images/centres/soutien-scolaire-coaching/",
  },
  {
    slug: "formation-continue",
    name: "Formation continue",
    imageDirectory: "/images/centres/formation-continue/",
  },
  {
    slug: "services-informatiques",
    name: "Services informatiques",
    imageDirectory: "/images/centres/services-informatiques/",
  },
  {
    slug: "arts-musique-culture",
    name: "Arts, musique et culture",
    imageDirectory: "/images/centres/arts-musique-culture/",
  },
  {
    slug: "etudes-bibliques-theologiques",
    name: "Études bibliques et théologiques",
    imageDirectory: "/images/centres/etudes-bibliques-theologiques/",
  },
] as const satisfies readonly CentreDefinition[];

export type { CentreDefinition } from "../types/centre";
