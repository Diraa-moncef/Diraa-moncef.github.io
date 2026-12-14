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
    period: "08/2026 — 11/2026",
    location: "Maroc",
    type: "SOC",
    missions: [
      "Analyse des événements et des logs de sécurité dans Wazuh et Microsoft Sentinel",
      "Triage des alertes et investigation d'activités suspectes",
      "Analyse d'indicateurs et de chronologies d'incidents, documentation des actions de remédiation",
    ],
    tools: ["Wazuh", "Microsoft Sentinel", "MITRE ATT&CK"],
    impact: "[À compléter : résultat concret, ex. nombre d'alertes triées, règles créées, faux positifs réduits]",
  },
  {
    company: "BZBLINK",
    role: "Stagiaire en audit de sécurité Web",
    period: "07/2026 — 08/2026",
    location: "Maroc",
    type: "AUDIT",
    missions: [
      "Audits black-box d'applications web et d'API REST selon l'OWASP WSTG",
      "Tests des flux d'authentification et du contrôle d'accès",
      "Documentation des vulnérabilités, de leur impact et des correctifs",
    ],
    tools: ["Burp Suite", "OWASP WSTG", "REST API"],
    impact: "[À compléter : périmètre audité, criticité des failles trouvées]",
  },
  {
    company: "E-Solution",
    role: "Stagiaire Web Pentester",
    period: "07/2025 — 10/2025",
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
