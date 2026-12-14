import { ArrowUpRight, Trophy } from "lucide-react";
import { platforms, ctfCategories, events } from "@/data/labs";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

export default function Labs() {
  return (
    <Section id="labs">
      <SectionHeader
        index="06"
        eyebrow="Training grounds"
        title={<>Labs, CTF & <span className="text-bone-400">apprentissage continu.</span></>}
        description="La sécurité offensive se pratique. Plateformes, compétitions et communauté : là où je m'entraîne chaque semaine."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="panel hud-corners relative overflow-hidden p-8 lg:row-span-2">
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-crimson-600/20 blur-3xl" />
          <Trophy className="relative h-6 w-6 text-crimson-400" />
          <div className="relative mt-8 font-display text-6xl font-bold tracking-tight text-gradient">Top 2</div>
          <div className="relative mt-2 text-lg text-bone-200">Maroc sur CTFtime</div>
          <div className="relative font-mono text-xs text-bone-600">équipe EMSIxploit</div>
          <div className="relative mt-8 space-y-3 border-t border-white/[0.06] pt-6">
            {events.map((e) => (
              <div key={e.name} className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-bone-200">{e.name}</span>
                <span className="shrink-0 font-mono text-[11px] text-bone-600">{e.detail}{e.year ? ` · ${e.year}` : ""}</span>
              </div>
            ))}
          </div>
          <div className="relative mt-8 flex flex-wrap gap-1.5">
            {ctfCategories.map((c) => <span key={c} className="chip">{c}</span>)}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:row-span-2">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="panel panel-hover group flex h-full flex-col p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-semibold">{p.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-bone-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson-400" />
                </div>
                <p className="mt-2 flex-1 text-sm text-bone-400">{p.focus}</p>
                {p.stat && <div className="mt-4 font-mono text-[11px] text-crimson-300">{p.stat}</div>}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
