// Ordre : du plus récent au plus ancien.
// TODO : compléter les périodes, missions et outils marqués [À compléter].
export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  type: "SOC" | "AUDIT" | "PENTEST" | "GRC";
  missions: string[];
  tools: string[];
  impact: string;
};

export const experiences: Experience[] = [
  {
    company: "HPS",
    role: "Stagiaire SOC Analyst",
    period: "[Période à compléter]",
    location: "Maroc",
    type: "SOC",
    missions: [
      "Surveillance et triage des alertes de sécurité",
      "Analyse d'événements et qualification des incidents",
      "Contribution à l'amélioration des règles de détection",
    ],
    tools: ["SIEM", "Wazuh", "MITRE ATT&CK"],
    impact: "[À compléter : résultat concret, ex. nombre d'alertes triées, règles créées, faux positifs réduits]",
  },
  {
    company: "BZBLINK",
    role: "Stagiaire en audit de sécurité Web",
    period: "[Période à compléter]",
    location: "Maroc",
    type: "AUDIT",
    missions: [
      "Audit de sécurité d'applications web",
      "Identification et classification des vulnérabilités",
      "Rédaction de recommandations de remédiation",
    ],
    tools: ["Burp Suite", "OWASP WSTG"],
    impact: "[À compléter : périmètre audité, criticité des failles trouvées]",
  },
  {
    company: "E-Solution",
    role: "Stagiaire Web Pentester",
    period: "07/2025 — 09/2025",
    location: "Maroc",
    type: "PENTEST",
    missions: [
      "Évaluation des applications selon l'OWASP Top 10",
      "Tests de sécurité et rédaction de rapports",
      "Analyse et classification des risques",
      "Recommandations pour renforcer la sécurité web",
    ],
    tools: ["Burp Suite", "OWASP Top 10", "Nmap"],
    impact: "Rapports de pentest exploitables par les équipes de développement, avec priorisation des correctifs par niveau de risque.",
  },
  {
    company: "Groupe OCP",
    role: "Stagiaire en cybersécurité",
    period: "03/2024",
    location: "Maroc",
    type: "GRC",
    missions: [
      "Monitoring de sécurité",
      "Analyse des risques",
      "Évaluation de vulnérabilités",
      "Sensibilisation à la sécurité",
      "Participation à des projets cybersécurité",
    ],
    tools: ["Analyse de risques", "Vulnerability Assessment"],
    impact: "Première immersion dans la cybersécurité d'un grand groupe industriel : gouvernance, risques et opérations.",
  },
];
