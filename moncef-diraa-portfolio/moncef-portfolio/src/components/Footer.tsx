import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 font-mono text-xs text-bone-600 sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name} · Built with Next.js & Three.js</span>
        <span>Tous les tests sont réalisés en environnements autorisés et isolés.</span>
        <a href="#top" className="hover:text-crimson-400">↑ retour en haut</a>
      </div>
    </footer>
  );
}
