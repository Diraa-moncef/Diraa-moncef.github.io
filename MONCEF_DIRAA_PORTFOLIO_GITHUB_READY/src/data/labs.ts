export type Platform = {
  name: string;
  focus: string;
  url: string; // TODO: remplacer par l'URL de VOTRE profil sur chaque plateforme
  stat?: string; // ex. "Top 3%", "Rang Hacker", "120 challenges"
};

export const platforms: Platform[] = [
  { name: "TryHackMe", focus: "Parcours offensifs & défensifs guidés", url: "https://tryhackme.com", stat: "Junior Pentester ✓" },
  { name: "Hack The Box", focus: "Machines réalistes, AD, Pro Labs", url: "https://app.hackthebox.com" },
  { name: "PortSwigger Academy", focus: "Web Security Academy — vulnérabilités web", url: "https://portswigger.net/web-security" },
  { name: "Root-Me", focus: "Challenges web, réseau, crypto, forensic", url: "https://www.root-me.org" },
  { name: "CTFtime", focus: "Compétitions nationales & internationales", url: "https://ctftime.org", stat: "Top 2 Maroc · EMSIxploit" },
  { name: "OverTheWire", focus: "Fondamentaux Linux & exploitation", url: "https://overthewire.org" },
];

export const ctfCategories = [
  "Web Exploitation", "OSINT", "Binary Exploitation", "Reverse Engineering",
  "Network Security", "Forensics", "Threat Hunting",
];

export const events = [
  { name: "Simulation de crise cyber « Kasbah »", detail: "Participation", year: "" }, // TODO: année
  { name: "MACC 2026", detail: "Participation", year: "2026" },
  { name: "Carrefour National des Informaticiens 3.0", detail: "CTF · AIAC", year: "2026" }, // TODO: préciser le classement
  { name: "CTF EMSIxploit", detail: "Organisation", year: "" },
];
