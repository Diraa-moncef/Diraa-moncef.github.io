// Photos : fichiers dans public/images/. `span` règle la taille dans la grille.
export const gallery = [
  { src: "/images/lab-1337-screen.webp", alt: "Moncef DIRAA en session au campus 1337", caption: "Session de lab", tag: "1337 · CODING SCHOOL", span: "tall" },
  { src: "/images/briefing-suit.webp", alt: "Moncef DIRAA relisant un rapport", caption: "Briefing avant mission", tag: "PROFESSIONAL", span: "tall" },
  { src: "/images/ctf-carrefour-prize.webp", alt: "Remise de prix CTF au Carrefour National des Informaticiens", caption: "CTF · Carrefour National des Informaticiens 3.0", tag: "COMPETITION", span: "tall" },
  { src: "/images/emsi-presentation.webp", alt: "Présentation à l'EMSI", caption: "Présentation de projet — EMSI", tag: "EMSI", span: "wide" },
  { src: "/images/lab-1337-smile.webp", alt: "Moncef DIRAA au campus 1337", caption: "Always learning", tag: "1337", span: "normal" },
  // visible seulement sur mobile/tablette pour compléter la grille à 2 colonnes
  { src: "/images/lab-1337-focus.webp", alt: "Moncef DIRAA concentré sur son écran", caption: "Deep work", tag: "1337", span: "mobile" },
] as const;
