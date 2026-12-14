// Préfixe les chemins de /public avec le basePath (nécessaire sur GitHub Pages
// quand le site est servi depuis /<nom-du-repo>/).
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => (p.startsWith("http") ? p : `${base}${p.startsWith("/") ? p : `/${p}`}`);
