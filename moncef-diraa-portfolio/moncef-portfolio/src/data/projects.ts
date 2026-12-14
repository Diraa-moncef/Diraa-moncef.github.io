// ─────────────────────────────────────────────────────────────
//  OPÉRATIONS / PROJETS
//  ⚠ CyberNest, Operation Silk Vault et LLM Security Lab : les textes
//  ci-dessous sont des BROUILLONS déduits du nom du projet. Remplacez-les
//  par la vraie description avant de publier (champ `draft: true` = badge
//  "brief à valider" visible uniquement en développement).
// ─────────────────────────────────────────────────────────────
export type Project = {
  id: string;
  codename: string;
  title: string;
  classification: "RED" | "BLUE" | "PURPLE";
  status: "ACTIVE" | "COMPLETED" | "R&D";
  summary: string;
  problem: string;
  built: string[];
  demonstrates: string;
  stack: string[];
  link?: string;
  featured?: boolean;
  draft?: boolean;
};

export const projects: Project[] = [
  {
    id: "cybernest",
    codename: "OP-01",
    title: "CyberNest",
    classification: "PURPLE",
    status: "ACTIVE",
    featured: true,
    draft: true,
    summary: "Plateforme de lab cybersécurité réunissant scénarios d'attaque et chaîne de détection dans un même environnement.",
    problem: "Les labs d'entraînement séparent souvent l'attaque et la défense : on exploite sans voir ce que le SOC détecte, et inversement.",
    built: [
      "Infrastructure de lab conteneurisée et reproductible",
      "Scénarios d'attaque mappés sur MITRE ATT&CK",
      "Remontée des événements vers une stack de détection",
    ],
    demonstrates: "Vision purple team : comprendre l'impact d'une attaque et sa trace côté défense.",
    stack: ["Docker", "Wazuh", "Linux", "MITRE ATT&CK", "Python"],
  },
  {
    id: "silk-vault",
    codename: "OP-02",
    title: "Operation Silk Vault",
    classification: "RED",
    status: "COMPLETED",
    featured: true,
    draft: true,
    summary: "Opération red team simulée contre un environnement d'entreprise, de l'accès initial jusqu'aux données sensibles.",
    problem: "Évaluer la résistance d'un SI d'entreprise face à une chaîne d'attaque complète, pas seulement face à des vulnérabilités isolées.",
    built: [
      "Reconnaissance et accès initial",
      "Compromission Active Directory et mouvements latéraux",
      "Rapport d'opération avec recommandations de remédiation",
    ],
    demonstrates: "Capacité à mener une kill chain complète et à la restituer de façon exploitable.",
    stack: ["Active Directory", "BloodHound", "Kali Linux", "Windows Server"],
  },
  {
    id: "llm-lab",
    codename: "OP-03",
    title: "LLM Security Lab",
    classification: "RED",
    status: "R&D",
    featured: true,
    draft: true,
    summary: "Laboratoire d'évaluation de la sécurité des applications basées sur des LLM.",
    problem: "Les applications intégrant des LLM introduisent de nouvelles surfaces d'attaque encore peu couvertes par les audits classiques.",
    built: [
      "Application vulnérable de test intégrant un LLM",
      "Scénarios basés sur l'OWASP Top 10 for LLM Applications (prompt injection, fuite de données…)",
      "Pistes de mitigation documentées",
    ],
    demonstrates: "Veille active sur les menaces émergentes et capacité à les tester méthodiquement.",
    stack: ["Python", "OWASP LLM Top 10", "Docker"],
  },
  {
    id: "threat-hunting",
    codename: "OP-04",
    title: "Advanced Threat Hunting Platform",
    classification: "BLUE",
    status: "COMPLETED",
    summary: "Plateforme de threat hunting qui corrèle les événements pour faire ressortir les signaux faibles.",
    problem: "Les alertes isolées noient les analystes ; les attaques discrètes ne se voient qu'en corrélant plusieurs sources.",
    built: [
      "Détection et corrélation des menaces",
      "Règles Sigma mappées MITRE ATT&CK",
      "Dashboards de sécurité et monitoring d'IOC",
      "Détection de signaux faibles",
    ],
    demonstrates: "Detection engineering et compréhension fine des TTP adverses.",
    stack: ["ELK Stack", "Wazuh", "Sigma", "MITRE ATT&CK"],
    link: "https://gitlab.com/Diraa-moncef/my-security-project",
  },
  {
    id: "enterprise-sim",
    codename: "OP-05",
    title: "Enterprise Security Simulation Platform",
    classification: "PURPLE",
    status: "COMPLETED",
    summary: "Simulation d'une infrastructure d'entreprise complète pour s'entraîner à l'attaque, à la détection et à la réponse.",
    problem: "Reproduire les conditions réelles d'un SOC de niveau 3 face à des attaques avancées.",
    built: [
      "Active Directory, DMZ et segmentation réseau",
      "Lab d'analyse de malware et environnement de threat hunting",
      "Volet GRC basé sur ISO 27005 et plateforme d'analyse de CVE",
      "Exercices de réponse à incident de bout en bout",
    ],
    demonstrates: "Vision globale : architecture, offensive, détection et gouvernance.",
    stack: ["Active Directory", "Wazuh", "pfSense / DMZ", "ISO 27005"],
    link: "https://gitlab.com/Diraa-moncef/my-security-project",
  },
  {
    id: "android",
    codename: "OP-06",
    title: "Android Pentesting Environment",
    classification: "RED",
    status: "COMPLETED",
    summary: "Environnement de test de sécurité d'applications mobiles Android.",
    problem: "Les applications mobiles exposent des secrets et des API souvent moins testés que le web.",
    built: [
      "Analyse statique d'APK",
      "Analyse dynamique et instrumentation",
      "Tests de vulnérabilités Android",
    ],
    demonstrates: "Extension de la méthodologie pentest au mobile.",
    stack: ["MobSF", "Frida", "ADB", "Android"],
  },
  // TODO: ajouter vos projets de pentest Web/API et Active Directory ici.
];
