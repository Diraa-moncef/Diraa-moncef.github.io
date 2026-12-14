// ─────────────────────────────────────────────────────────────
//  CERTIFICATIONS
//  verifyUrl : collez le lien de vérification exact (Credly, INE, Cisco…).
//  Si verifyUrl est vide, le bouton "Vérifier" est masqué.
//  N'ajoutez dans `obtained` QUE des certifications réellement obtenues.
// ─────────────────────────────────────────────────────────────
export type Cert = {
  name: string;
  short: string;
  issuer: string;
  date?: string;
  verifyUrl?: string;
  badge?: string; // ex. "/images/badges/ejpt.png"
  highlight?: boolean;
  domain: "offense" | "defense" | "network";
};

export const obtained: Cert[] = [
  {
    name: "eLearnSecurity Junior Penetration Tester",
    short: "eJPT",
    issuer: "INE Security",
    date: "", // TODO
    verifyUrl: "", // TODO: lien de vérification INE / Credly
    highlight: true,
    domain: "offense",
  },
  {
    name: "CompTIA Security+",
    short: "Sec+",
    issuer: "CompTIA",
    date: "", // TODO
    verifyUrl: "", // TODO: lien Credly / CompTIA
    domain: "defense",
  },
  { name: "Cisco CyberOps Associate", short: "CyberOps", issuer: "Cisco Networking Academy", verifyUrl: "", domain: "defense" },
  { name: "CCNA 1, 2 & 3", short: "CCNA", issuer: "Cisco Networking Academy", verifyUrl: "", domain: "network" },
  { name: "Network Security Essentials", short: "NSE", issuer: "Cisco Networking Academy", verifyUrl: "", domain: "network" },
  { name: "Junior Penetration Tester", short: "JR PT", issuer: "TryHackMe", verifyUrl: "", domain: "offense" },
  { name: "Cyber Threat Intelligence 101", short: "CTI 101", issuer: "arcX", verifyUrl: "", domain: "defense" },
];

// Objectifs : affichés séparément, jamais comme "obtenues".
export const targets: { name: string; issuer: string; eta?: string }[] = [
  // TODO: ajoutez vos objectifs réels. Liste vide = bloc masqué. Exemples :
  // { name: "CRTP — Certified Red Team Professional", issuer: "Altered Security", eta: "2027" },
  // { name: "OSCP", issuer: "OffSec", eta: "En préparation" },
];
