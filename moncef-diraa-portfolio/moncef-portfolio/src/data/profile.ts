// ─────────────────────────────────────────────────────────────
//  PROFIL — Modifier ici les infos personnelles.
//  Tout ce qui est marqué TODO est à compléter.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Moncef DIRAA",
  firstName: "Moncef",
  lastName: "DIRAA",
  handle: "hackoncef",
  title: "Élève ingénieur en Cybersécurité & Infrastructure Réseaux",
  positioning: ["Red Teaming", "Pentesting", "SOC", "Active Directory"],
  tagline: "Cybersecurity Engineer · Red Teaming · Pentesting · SOC",
  intro:
    "Je pense comme un attaquant pour mieux défendre. Élève ingénieur à l'EMSI, je construis des labs offensifs et défensifs réalistes, je compétitionne en CTF et je cherche à développer une expertise hybride red team / blue team.",
  bio: [
    "Je suis élève ingénieur en cybersécurité, passionné par le red teaming, le pentesting, la sécurité des applications, la détection d'intrusions et la sécurité des environnements Active Directory et Cloud.",
    "Mon parcours a commencé à l'OFPPT comme technicien spécialisé en cybersécurité, avant de rejoindre le cycle ingénieur de l'EMSI. Entre les deux : des stages en SOC, en audit web et en pentest, et beaucoup de nuits passées sur des CTF.",
    "Je préside EMSIxploit, le club cybersécurité de l'EMSI, et je suis Cyber Security Lead au GDG EMSI : j'organise des workshops et des CTF pour faire grandir la communauté.",
    "Mon objectif : construire des projets concrets à forte valeur technique et devenir un ingénieur capable d'attaquer, de détecter et de corriger.",
  ],
  location: "Maroc",
  email: "moncefdiraa5@gmail.com",
  phone: "+212 767 775 675",
  phoneHref: "+212767775675",
  linkedin: "https://www.linkedin.com/in/moncef-diraa-5137562a0",
  gitlab: "https://gitlab.com/Diraa-moncef/my-security-project",
  github: "", // TODO: ajouter https://github.com/<pseudo> (laisser vide pour masquer)
  ctftime: "", // TODO: lien direct vers la page de l'équipe EMSIxploit sur ctftime.org
  // Déposez votre CV dans public/cv/ avec ce nom exact (ou modifiez le chemin).
  cvUrl: "/cv/Moncef-DIRAA-CV.pdf",
  availability: {
    status: "Disponible",
    detail: "Stage PFE · Opportunités cybersécurité · Collaborations techniques",
    since: "2027", // TODO: préciser la période (ex. « Février 2027, 4 à 6 mois »)
  },
  languages: [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Français", level: "Courant" },
    { name: "Anglais", level: "Technique / Intermédiaire" },
  ],
  currentFocus: [
    "Attaques Active Directory (Kerberos, ADCS, délégations)",
    "Détection engineering : règles Sigma & corrélation Wazuh",
    "Sécurité des applications LLM",
    "Threat hunting sur signaux faibles",
  ],
  education: [
    {
      school: "EMSI — École Marocaine des Sciences de l'Ingénieur",
      degree: "Cycle ingénieur · Cybersécurité & Infrastructure Réseaux",
      period: "2024 — présent",
    },
    { school: "OFPPT", degree: "Technicien spécialisé en Cybersécurité", period: "2022 — 2024" },
    { school: "Lycée Ibn Abdoune", degree: "Baccalauréat Sciences Physiques", period: "2021 — 2022" },
  ],
  leadership: [
    { role: "Président", org: "EMSIxploit — Club cybersécurité" },
    { role: "Cyber Security Lead", org: "GDG EMSI" },
    { role: "Organisateur", org: "Workshops & CTF cybersécurité" },
  ],
  highlights: [
    { value: "Top 2", label: "Maroc sur CTFtime", sub: "avec EMSIxploit" },
    { value: "4", label: "Stages cyber", sub: "SOC · Audit · Pentest" },
    { value: "eJPT", label: "Certifié", sub: "INE Security" },
  ],
};

export const navLinks = [
  { href: "#about", label: "Profil" },
  { href: "#skills", label: "Arsenal" },
  { href: "#experience", label: "Missions" },
  { href: "#projects", label: "Opérations" },
  { href: "#certifications", label: "Certifs" },
  { href: "#labs", label: "Labs" },
  { href: "#contact", label: "Contact" },
];
