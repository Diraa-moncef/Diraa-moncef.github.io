"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Network, ShieldCheck, Server, Cloud, Code2, Smartphone } from "lucide-react";
import { skillCategories, toolbelt, type SkillLevel } from "@/data/skills";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

const icons = { web: Globe, ad: Network, soc: ShieldCheck, net: Server, cloud: Cloud, code: Code2, mobile: Smartphone };
const filters = [
  { id: "all", label: "Tout" },
  { id: "offense", label: "Offensive" },
  { id: "defense", label: "Défensive" },
  { id: "infra", label: "Infra & Dev" },
] as const;
const levelBars: Record<SkillLevel, number> = { core: 3, solid: 2, growing: 1 };
const levelLabel: Record<SkillLevel, string> = { core: "Maîtrisé", solid: "Pratiqué", growing: "En progression" };

function Level({ level }: { level: SkillLevel }) {
  return (
    <span className="flex gap-0.5" title={levelLabel[level]} aria-label={levelLabel[level]}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-2.5 w-1 rounded-sm ${n <= levelBars[level] ? "bg-crimson-500" : "bg-white/10"}`} />
      ))}
    </span>
  );
}

export default function Skills() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const list = skillCategories.filter((c) => filter === "all" || c.side === filter);

  return (
    <Section id="skills">
      <SectionHeader
        index="02"
        eyebrow="Arsenal"
        title={<>Une boîte à outils <span className="text-bone-400">offensive, défensive et infra.</span></>}
        description="Les compétences que j'utilise en mission, en lab et en compétition — avec un niveau honnête pour chacune."
      />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl border border-white/[0.07] bg-carbon-800/60 p-1" role="tablist">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`relative rounded-lg px-4 py-2 text-sm transition ${filter === f.id ? "text-white" : "text-bone-400 hover:text-white"}`}
            >
              {filter === f.id && <motion.span layoutId="skill-tab" className="absolute inset-0 -z-10 rounded-lg bg-crimson-600/80" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-bone-600">
          {(["core", "solid", "growing"] as SkillLevel[]).map((l) => (
            <span key={l} className="flex items-center gap-2"><Level level={l} />{levelLabel[l]}</span>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c) => {
            const Icon = icons[c.icon];
            return (
              <motion.article
                layout
                key={c.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="panel panel-hover group p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-crimson-500/30 bg-crimson-500/10 transition group-hover:shadow-glow-sm">
                    <Icon className="h-5 w-5 text-crimson-400" />
                  </div>
                  <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${c.side === "offense" ? "text-crimson-400" : c.side === "defense" ? "text-sky-400" : "text-bone-400"}`}>
                    {c.code}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone-400">{c.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                  {c.skills.map((s) => (
                    <li key={s.name} className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-bone-200">{s.name}</span>
                      <Level level={s.level} />
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* toolbelt marquee */}
      <div className="relative mt-14 overflow-hidden border-y border-white/[0.06] py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 font-mono text-sm text-bone-400">
          {[...toolbelt, ...toolbelt].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}<span className="text-crimson-500/60">◆</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
