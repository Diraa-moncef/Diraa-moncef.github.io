"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { obtained } from "@/data/certifications";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { asset } from "@/lib/asset";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

type Line = { kind: "in" | "out" | "err" | "img"; text: string };

const PROMPT = `${profile.handle}@redops:~$`;

function run(cmd: string): Line[] | "clear" {
  const c = cmd.trim().toLowerCase();
  const out = (t: string): Line => ({ kind: "out", text: t });
  switch (c) {
    case "": return [];
    case "help":
      return [out("commandes disponibles :"), out("  whoami     profil"), out("  skills     arsenal technique"), out("  projects   opérations"), out("  certs      certifications"), out("  contact    canaux de communication"), out("  cv         télécharger le CV"), out("  goto <section>  about | skills | experience | projects | labs | contact"), out("  clear      nettoyer la console")];
    case "whoami":
      return [out(`${profile.name} — ${profile.title}`), out(profile.tagline), out(`📍 ${profile.location} · ${profile.availability.status} : ${profile.availability.detail}`)];
    case "skills":
      return skillCategories.map((s) => out(`[${s.code}] ${s.title.padEnd(28)} ${s.skills.slice(0, 4).map((x) => x.name).join(", ")}`));
    case "projects": case "ls projects":
      return projects.map((p) => out(`${p.codename}  ${p.classification.padEnd(6)} ${p.title}`));
    case "certs":
      return obtained.map((c) => out(`✔ ${c.short.padEnd(9)} ${c.name} — ${c.issuer}`));
    case "contact":
      return [out(`email    ${profile.email}`), out(`phone    ${profile.phone}`), out(`linkedin ${profile.linkedin}`), out(`gitlab   ${profile.gitlab}`)];
    case "cv":
      if (typeof window !== "undefined") window.open(asset(profile.cvUrl), "_blank");
      return [out("ouverture du CV…")];
    case "ls":
      return [out("about.txt  projects/  certs/  flag.txt  .wanted")];
    case "cat flag.txt":
      return [out("FLAG{y0u_f0und_m3_n0w_h1r3_m3}")];
    case "cat .wanted": case "wanted":
      return [{ kind: "img", text: "/images/wanted-hackoncef.webp" }, out("alias: HACKONCEF — prime : 1 500 000 000")];
    case "sudo su": case "sudo -i": case "sudo":
      return [{ kind: "err", text: `${profile.handle} is not in the sudoers file. This incident will be reported. 😉` }];
    case "clear": return "clear";
    case "exit": return [out("Il n'y a pas d'échappatoire. Essayez plutôt « contact ».")];
  }
  if (c.startsWith("goto ")) {
    const id = c.slice(5).trim();
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: "smooth" }); return [out(`→ ${id}`)]; }
    return [{ kind: "err", text: `section introuvable : ${id}` }];
  }
  return [{ kind: "err", text: `${c.split(" ")[0]}: command not found — tapez « help »` }];
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "RedOps console — session chiffrée établie." },
    { kind: "out", text: "Tapez « help » pour la liste des commandes." },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight }); }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = run(value);
    if (r === "clear") setLines([]);
    else setLines((l) => [...l, { kind: "in", text: value }, ...r]);
    if (value.trim()) setHistory((h) => [value, ...h]);
    setHIdx(-1);
    setValue("");
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp" && history.length) { e.preventDefault(); const i = Math.min(hIdx + 1, history.length - 1); setHIdx(i); setValue(history[i]); }
    if (e.key === "ArrowDown") { e.preventDefault(); const i = hIdx - 1; setHIdx(i); setValue(i >= 0 ? history[i] : ""); }
  };

  const quick = ["whoami", "skills", "projects", "certs", "contact"];

  return (
    <Section id="console" className="!py-16">
      <SectionHeader index="08" eyebrow="Interactive console" title={<>Préférez la ligne de commande ?</>} />
      <Reveal>
        <div className="panel overflow-hidden !bg-carbon-900/90 shadow-glow" onClick={() => input.current?.focus()}>
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-crimson-500/80" /><span className="h-3 w-3 rounded-full bg-white/15" /><span className="h-3 w-3 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[11px] text-bone-600">ssh {profile.handle}@redops — zsh</span>
            <span className="w-12" />
          </div>
          <div ref={body} className="h-80 overflow-y-auto p-5 font-mono text-[13px] leading-relaxed" aria-live="polite">
            {lines.map((l, i) =>
              l.kind === "img" ? (
                <div key={i} className="my-3 w-40 overflow-hidden rounded-md border border-white/10">
                  <Image src={asset(l.text)} alt="Affiche WANTED — Hackoncef" width={160} height={213} />
                </div>
              ) : (
                <div key={i} className={`whitespace-pre-wrap ${l.kind === "in" ? "text-bone-50" : l.kind === "err" ? "text-crimson-400" : "text-bone-400"}`}>
                  {l.kind === "in" && <span className="text-crimson-400">{PROMPT} </span>}{l.text}
                </div>
              ),
            )}
            <form onSubmit={submit} className="flex items-center">
              <label htmlFor="term" className="mr-2 shrink-0 text-crimson-400">{PROMPT}</label>
              <input
                id="term" ref={input} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKey}
                autoComplete="off" spellCheck={false} aria-label="Commande"
                className="w-full bg-transparent text-bone-50 caret-crimson-500 outline-none"
              />
            </form>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-white/[0.06] px-4 py-3">
            {quick.map((q) => (
              <button key={q} onClick={() => { const r = run(q); if (r !== "clear") setLines((l) => [...l, { kind: "in", text: q }, ...r]); }} className="chip hover:border-crimson-500/50 hover:text-white">
                {q}
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
