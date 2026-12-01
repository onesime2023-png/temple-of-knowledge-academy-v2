export type CentreSlug =
  | "formation-linguistique"
  | "sciences-informatiques"
  | "soutien-scolaire-coaching"
  | "formation-continue"
  | "services-informatiques"
  | "arts-musique-culture"
  | "etudes-bibliques-theologiques";

export interface CentreDefinition {
  slug: CentreSlug;
  name: string;
  imageDirectory: `/images/centres/${CentreSlug}/`;
}
