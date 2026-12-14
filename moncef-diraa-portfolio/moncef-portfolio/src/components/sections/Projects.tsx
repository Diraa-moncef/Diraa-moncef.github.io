"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X, Target, Wrench, Lightbulb, Lock } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const cls = {
  RED: "border-crimson-500/50 text-crimson-300 bg-crimson-500/10",
  BLUE: "border-sky-400/40 text-sky-300 bg-sky-400/10",
  PURPLE: "border-fuchsia-400/40 text-fuchsia-300 bg-fuchsia-400/10",
};
const isDev = process.env.NODE_ENV === "development";

function Card({ p, onOpen, big }: { p: Project; onOpen: () => void; big?: boolean }) {
  return (
    <button
      onClick={onOpen}
      className={`panel panel-hover hud-corners group flex h-full w-full flex-col overflow-hidden p-6 text-left ${big ? "md:p-7" : ""}`}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-crimson-500/0 blur-3xl transition duration-500 group-hover:bg-crimson-500/20" />
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className="text-bone-600">{p.codename}</span>
        <div className="flex items-center gap-2">
          {isDev && p.draft && <span className="rounded border border-amber-400/40 px-1.5 py-0.5 text-amber-300">brief à valider</span>}
          <span className={`rounded border px-1.5 py-0.5 ${cls[p.classification]}`}>{p.classification} TEAM</span>
        </div>
      </div>
      <h3 className={`mt-6 font-display font-semibold tracking-tight ${big ? "text-2xl md:text-3xl" : "text-xl"}`}>{p.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-bone-400">{p.summary}</p>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {p.stack.slice(0, big ? 5 : 3).map((s) => <span key={s} className="chip">{s}</span>)}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[11px]">
        <span className="flex items-center gap-2 text-bone-400">
          <span className={`h-1.5 w-1.5 rounded-full ${p.status === "ACTIVE" ? "bg-emerald-400" : p.status === "R&D" ? "bg-amber-300" : "bg-bone-400"}`} />
          {p.status}
        </span>
        <span className="flex items-center gap-1 text-crimson-400 transition group-hover:gap-2">ouvrir le dossier <ArrowUpRight className="h-3.5 w-3.5" /></span>
      </div>
    </button>
  );
}

function Dossier({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);

  const blocks = [
    { icon: Target, title: "Problématique", body: <p>{p.problem}</p> },
    { icon: Wrench, title: "Ce qui a été réalisé", body: <ul className="space-y-2">{p.built.map((b) => <li key={b} className="flex gap-2.5"><span className="mt-[7px] h-1 w-2 shrink-0 bg-crimson-500" />{b}</li>)}</ul> },
    { icon: Lightbulb, title: "Ce que ça démontre", body: <p>{p.demonstrates}</p> },
  ];

  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-void/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog" aria-modal="true" aria-label={p.title}
        initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="panel hud-corners max-h-[88vh] w-full max-w-3xl overflow-y-auto !bg-carbon-900/95 p-6 sm:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-crimson-400">
              <Lock className="h-3 w-3" /> dossier {p.codename} · {p.classification} team · {p.status}
            </div>
            <h3 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{p.title}</h3>
          </div>
          <button onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 hover:border-crimson-500/60" aria-label="Fermer"><X className="h-5 w-5" /></button>
        </div>
        <p className="mt-4 text-bone-200">{p.summary}</p>
        <div className="mt-8 grid gap-5">
          {blocks.map((b) => (
            <div key={b.title} className="rounded-xl border border-white/[0.06] bg-void/40 p-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone-400"><b.icon className="h-4 w-4 text-crimson-400" />{b.title}</div>
              <div className="text-sm leading-relaxed text-bone-200">{b.body}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        {p.link && (
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            Voir le repository <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section id="projects">
      <SectionHeader
        index="04"
        eyebrow="Operations board"
        title={<>Opérations & projets <span className="text-bone-400">déclassifiés.</span></>}
        description="Labs offensifs, plateformes de détection et environnements d'entreprise simulés. Cliquez sur un dossier pour le briefing complet."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}><Card p={p} big onOpen={() => setOpen(p)} /></Reveal>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}><Card p={p} onOpen={() => setOpen(p)} /></Reveal>
        ))}
      </div>

      <p className="mt-8 font-mono text-xs text-bone-600">
        // Tous les projets sont réalisés dans des environnements isolés et autorisés, à des fins de formation et de recherche.
      </p>

      <AnimatePresence>{open && <Dossier p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  );
}
