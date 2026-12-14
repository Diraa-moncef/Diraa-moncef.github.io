// Niveaux : "core" (maîtrisé, utilisé en mission) · "solid" (pratiqué régulièrement) · "growing" (en montée en compétence)
// Ajustez librement — c'est votre auto-évaluation.
export type SkillLevel = "core" | "solid" | "growing";

export type SkillCategory = {
  id: string;
  title: string;
  code: string;
  icon: "web" | "ad" | "soc" | "net" | "cloud" | "code" | "mobile";
  side: "offense" | "defense" | "infra";
  summary: string;
  skills: { name: string; level: SkillLevel }[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "web",
    title: "Pentest Web / API",
    code: "OFF-01",
    icon: "web",
    side: "offense",
    summary: "Audit d'applications web selon l'OWASP Top 10 et la méthodologie WSTG, du recon au rapport.",
    skills: [
      { name: "OWASP Top 10", level: "core" },
      { name: "OWASP WSTG", level: "core" },
      { name: "Burp Suite", level: "core" },
      { name: "API Security", level: "solid" },
      { name: "Rapport & classification des risques", level: "core" },
      { name: "PortSwigger Academy", level: "solid" },
    ],
  },
  {
    id: "ad",
    title: "Red Team / Active Directory",
    code: "OFF-02",
    icon: "ad",
    side: "offense",
    summary: "Enumération, mouvements latéraux et escalade de privilèges dans des environnements Windows.",
    skills: [
      { name: "Active Directory Attacks", level: "solid" },
      { name: "Privilege Escalation", level: "solid" },
      { name: "Network Enumeration", level: "core" },
      { name: "Red Team Labs", level: "solid" },
      { name: "Vulnerability Assessment", level: "core" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Security",
    code: "OFF-03",
    icon: "mobile",
    side: "offense",
    summary: "Analyse statique et dynamique d'APK Android, instrumentation à l'exécution.",
    skills: [
      { name: "MobSF", level: "solid" },
      { name: "Frida", level: "growing" },
      { name: "APK Static Analysis", level: "solid" },
      { name: "Dynamic Analysis", level: "growing" },
    ],
  },
  {
    id: "soc",
    title: "SOC / DFIR / Detection",
    code: "DEF-01",
    icon: "soc",
    side: "defense",
    summary: "Monitoring, threat hunting et réponse à incident, alignés sur MITRE ATT&CK.",
    skills: [
      { name: "Wazuh", level: "core" },
      { name: "Microsoft Sentinel", level: "solid" },
      { name: "Suricata", level: "solid" },
      { name: "ELK Stack", level: "solid" },
      { name: "Sigma Rules", level: "solid" },
      { name: "Sysmon", level: "solid" },
      { name: "MITRE ATT&CK", level: "core" },
      { name: "Incident Response", level: "solid" },
      { name: "Gestion de crise cyber", level: "growing" },
      { name: "Digital Forensics", level: "growing" },
      { name: "Malware Analysis", level: "growing" },
    ],
  },
  {
    id: "net",
    title: "Systèmes & Réseaux",
    code: "INF-01",
    icon: "net",
    side: "infra",
    summary: "Conception et sécurisation d'infrastructures : segmentation, DMZ, VPN, annuaires.",
    skills: [
      { name: "Linux", level: "core" },
      { name: "Windows Server", level: "solid" },
      { name: "Active Directory", level: "solid" },
      { name: "TCP/IP · VLANs · Routing", level: "core" },
      { name: "Firewall · DMZ", level: "solid" },
      { name: "VPN", level: "solid" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & IAM",
    code: "INF-02",
    icon: "cloud",
    side: "infra",
    summary: "Sécurité des identités et des accès sur les principaux clouds publics.",
    skills: [
      { name: "Azure", level: "growing" },
      { name: "AWS", level: "growing" },
      { name: "IAM / RBAC", level: "solid" },
      { name: "Docker", level: "solid" },
    ],
  },
  {
    id: "code",
    title: "Scripting & Automation",
    code: "DEV-01",
    icon: "code",
    side: "infra",
    summary: "Outillage maison pour automatiser la recon, le parsing de logs et les tâches répétitives.",
    skills: [
      { name: "Python", level: "core" },
      { name: "Bash", level: "core" },
      { name: "SQL / MySQL", level: "solid" },
      { name: "Git / GitLab", level: "solid" },
    ],
  },
];

export const toolbelt = [
  "Burp Suite", "Nmap", "Metasploit", "Wireshark", "Wazuh", "Microsoft Sentinel", "Suricata",
  "ELK", "Sysmon", "Sigma", "BloodHound", "Docker", "MobSF", "Frida", "Python", "Bash", "Kali Linux",
];
