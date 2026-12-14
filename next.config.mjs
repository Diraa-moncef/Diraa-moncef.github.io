/** @type {import('next').NextConfig} */
//
// Export statique pour GitHub Pages.
//
// Dépôt utilisateur "Diraa-moncef.github.io" -> site servi à la racine
// (https://diraa-moncef.github.io), donc basePath vide (comportement par défaut).
// Si un jour le site est déplacé dans un dépôt "portfolio", le workflow
// définit automatiquement NEXT_PUBLIC_BASE_PATH=/portfolio.
//
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").startsWith("/")
  ? process.env.NEXT_PUBLIC_BASE_PATH
  : "";

const nextConfig = {
  output: "export", // génère le dossier "out"
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true, // /cv/ -> /cv/index.html : compatible GitHub Pages
  images: { unoptimized: true }, // pas d'optimisation serveur sur GitHub Pages
  reactStrictMode: true,
};

export default nextConfig;
