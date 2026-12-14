# Moncef DIRAA — Portfolio 3D · Red Team Operations Center

Portfolio personnel 3D, statique, prêt pour **GitHub Pages**.
Stack : **Next.js 14 (export statique) · TypeScript · Tailwind CSS · Framer Motion · React Three Fiber · Three.js · drei · Lucide**.

---

## 1. Concept

**« Red Team Operations Center »** — le visiteur entre dans la console d'un opérateur offensif.

| Choix | Pourquoi |
|---|---|
| Noir profond + rouge crimson, gris anthracite, blanc cassé | Identité red team sans le cliché « vert Matrix » ; contraste AA pour la lecture |
| Globe réseau 3D avec **arcs d'attaque** animés, cibles qui pulsent, radar, anneaux orbitaux | La 3D raconte le métier : cartographier une surface d'attaque, relier des nœuds |
| Vocabulaire d'opération : *Operator profile, Arsenal, Mission log, Operations board, Field records* | Storytelling cohérent, mais chaque section garde un titre clair en français pour les RH |
| Projets en **dossiers déclassifiés** (modale de briefing : problématique → réalisé → ce que ça démontre) | Format orienté impact, lisible en 20 secondes par un recruteur |
| Console interactive (`help`, `whoami`, `certs`, `goto contact`…) + easter eggs | Effet « wow » optionnel, ne bloque jamais l'accès au contenu |

**Parcours UX** : Hero (qui / quoi / 3 CTA) → Profil & quick facts → Compétences filtrables → Timeline d'expériences → Projets → Certifications (obtenues vs objectifs) → Labs/CTF → Galerie → Console → Contact.

**Performance** : scène 3D chargée en différé (`dynamic(..., { ssr:false })`), boucle de rendu **stoppée** quand le hero sort de l'écran, DPR et nombre de particules réduits sur mobile, `prefers-reduced-motion` respecté, photos en WebP (≈ 60–110 Ko).

---

## 2. Arborescence

```
.
├── .github/workflows/deploy.yml   # déploiement auto GitHub Pages
├── public/
│   ├── images/                    # photos optimisées (WebP)
│   ├── cv/                        # ← déposez Moncef-DIRAA-CV.pdf ici
│   ├── favicon.svg · og.jpg · .nojekyll
├── src/
│   ├── app/            layout.tsx (SEO/metadata) · page.tsx · globals.css
│   ├── components/
│   │   ├── three/      HeroScene · NetworkGlobe · OrbitRings
│   │   ├── sections/   Hero · About · Skills · Experience · Projects
│   │   │               Certifications · Labs · Gallery · Terminal · Contact
│   │   ├── ui/         Reveal · Section · SectionHeader · StatusDot
│   │   └── Navbar.tsx · Footer.tsx
│   ├── data/           ★ TOUT LE CONTENU EST ICI ★
│   │   profile.ts · skills.ts · experience.ts · projects.ts
│   │   certifications.ts · labs.ts · gallery.ts
│   └── lib/            asset.ts (basePath) · todo.ts (placeholders)
├── next.config.mjs · tailwind.config.ts · tsconfig.json
```

---

## 3. Lancer en local

Prérequis : **Node.js 18.17+** (20 recommandé).

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # génère le site statique dans /out
npm start            # sert /out en local pour tester la version finale
```

> En `npm run dev`, les champs à compléter (`[À compléter]`) et les projets en brouillon (badge **brief à valider**) sont **visibles**. Sur le site publié, ils sont **masqués automatiquement**.

---

## 4. ✅ Checklist à personnaliser

| Fichier | Champ | À faire |
|---|---|---|
| `public/cv/` | `Moncef-DIRAA-CV.pdf` | **Déposer le CV** (sinon les boutons CV donnent une 404) |
| `src/data/profile.ts` | `github` | Lien GitHub (vide = masqué) |
| | `ctftime` | Lien direct vers l'équipe EMSIxploit |
| | `availability.since` | Période du stage PFE (ex. « Février 2027 ») |
| `src/data/experience.ts` | HPS, BZBLINK | **Périodes, missions réelles, impact** (les missions actuelles sont génériques) |
| `src/data/projects.ts` | CyberNest, Silk Vault, LLM Security Lab | **Remplacer les brouillons** par les vraies descriptions, puis retirer `draft: true` |
| | — | Ajouter vos projets Web/API et AD, et `link` vers les repos |
| `src/data/certifications.ts` | `verifyUrl`, `date`, `badge` | Liens de vérification exacts (Credly / INE / Cisco). Sans lien, le bouton est masqué |
| | `targets` | Vos objectifs de certification (liste vide = bloc masqué) |
| `src/data/labs.ts` | `url`, `stat` | URLs de **vos profils** THM / HTB / Root-Me + stats (rang, %) |
| | `events` | Classement exact au Carrefour National des Informaticiens 3.0 |
| `src/data/skills.ts` | `level` | Ajuster les niveaux (core / solid / growing) |
| `src/app/layout.tsx` | `siteUrl` | URL finale (ou variable `NEXT_PUBLIC_SITE_URL`) |

**Badges de certification** : placez les images dans `public/images/badges/` puis renseignez `badge: "/images/badges/ejpt.png"`.

**Photos** : remplacez/ajoutez dans `public/images/` puis modifiez `src/data/gallery.ts` (`span`: `tall`, `wide`, `normal`, `mobile`).

**Couleurs** : `tailwind.config.ts` → `crimson`, `carbon`, `bone`.

---

## 5. Déploiement sur GitHub Pages

### Option A — `https://<pseudo>.github.io` (recommandé)
1. Créez un repo nommé exactement **`<pseudo>.github.io`**.
2. Poussez le projet :
   ```bash
   git init && git add . && git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/<pseudo>/<pseudo>.github.io.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
4. Le workflow `.github/workflows/deploy.yml` build et publie à chaque `push`. (~2 min)

### Option B — `https://<pseudo>.github.io/portfolio`
Même procédure avec un repo nommé `portfolio` : le workflow détecte le nom du repo et règle le `basePath` tout seul.
Pour tester ce mode en local : `NEXT_PUBLIC_BASE_PATH=/portfolio npm run build`.

### Recommandations
- Ajoutez un **nom de domaine** (ex. `moncefdiraa.com`) : Settings → Pages → Custom domain, puis fichier `public/CNAME`.
- Vérifiez le score Lighthouse après déploiement (Chrome DevTools → Lighthouse).
- Alternative sans configuration : **Vercel** ou **Netlify** (import du repo, build `npm run build`, dossier `out`).

---

## 6. Easter eggs de la console
`help` · `whoami` · `skills` · `projects` · `certs` · `contact` · `cv` · `goto <section>` · `ls` · `cat flag.txt` · `wanted` · `sudo su` · `clear` · ↑/↓ pour l'historique.

---

> Tous les projets, labs et tests présentés sont réalisés dans des environnements autorisés et isolés, à des fins de formation et de recherche.
