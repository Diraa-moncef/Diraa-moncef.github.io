import { Briefcase } from "lucide-react";
import { experiences } from "@/data/experience";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { shown } from "@/lib/todo";

const typeColor: Record<string, string> = {
  SOC: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  AUDIT: "text-amber-300 border-amber-300/30 bg-amber-300/10",
  PENTEST: "text-crimson-300 border-crimson-500/40 bg-crimson-500/10",
  GRC: "text-bone-200 border-white/15 bg-white/5",
};

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        index="03"
        eyebrow="Mission log"
        title={<>Expériences terrain, <span className="text-bone-400">du SOC au pentest.</span></>}
      />

      <ol className="relative ml-3 border-l border-white/[0.08] md:ml-0 md:border-none">
        {/* rail central (desktop) */}
        <div className="absolute bottom-0 left-[calc(25%-1px)] top-0 hidden w-px bg-gradient-to-b from-crimson-500/60 via-white/10 to-transparent md:block" />
        {experiences.map((x) => (
          <li key={x.company} className="relative mb-10 pl-8 md:grid md:grid-cols-4 md:gap-10 md:pl-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rotate-45 border border-crimson-500 bg-void md:left-[calc(25%-5px)]" />
            <Reveal className="md:pr-10 md:text-right">
              <div className="font-mono text-xs text-crimson-400">{shown(x.period) || "Stage"}</div>
              <div className="mt-1 font-display text-2xl font-semibold">{x.company}</div>
              <div className="mt-1 text-sm text-bone-400">{x.location}</div>
            </Reveal>
            <Reveal delay={0.1} className="panel panel-hover mt-4 p-6 md:col-span-3 md:mt-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold">
                  <Briefcase className="h-4 w-4 text-crimson-400" />{x.role}
                </h3>
                <span className={`rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] ${typeColor[x.type]}`}>{x.type}</span>
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {x.missions.map((m) => (
                  <li key={m} className="flex gap-2.5 text-sm text-bone-200">
                    <span className="mt-[7px] h-1 w-2 shrink-0 bg-crimson-500/80" />{m}
                  </li>
                ))}
              </ul>
              {shown(x.impact) && (
                <div className="mt-5 rounded-lg border border-white/[0.06] bg-void/40 p-3 text-sm text-bone-400">
                  <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-400">impact</span>{shown(x.impact)}
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {x.tools.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
