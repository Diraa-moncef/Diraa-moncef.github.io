import Image from "next/image";
import { BadgeCheck, ExternalLink, Flag, ShieldHalf, Swords, Router } from "lucide-react";
import { obtained, targets } from "@/data/certifications";
import { asset } from "@/lib/asset";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const domainIcon = { offense: Swords, defense: ShieldHalf, network: Router };

export default function Certifications() {
  const hero = obtained.find((c) => c.highlight);
  const rest = obtained.filter((c) => !c.highlight);

  return (
    <Section id="certifications">
      <SectionHeader index="05" eyebrow="Credentials" title={<>Certifications <span className="text-bone-400">obtenues.</span></>} />

      <div className="grid gap-4 lg:grid-cols-3">
        {hero && (
          <Reveal className="lg:row-span-2">
            <div className="panel hud-corners relative flex h-full flex-col overflow-hidden p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,42,61,.22),transparent_60%)]" />
              <div className="relative flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-crimson-300">
                <BadgeCheck className="h-4 w-4" /> Certification phare
              </div>
              <div className="relative mt-10 grid h-28 w-28 place-items-center rounded-2xl border border-crimson-500/40 bg-void/60 shadow-glow">
                {hero.badge ? (
                  <Image src={asset(hero.badge)} alt={hero.short} width={96} height={96} />
                ) : (
                  <span className="font-display text-3xl font-bold text-crimson-400">{hero.short}</span>
                )}
              </div>
              <h3 className="relative mt-8 font-display text-2xl font-semibold">{hero.name}</h3>
              <p className="relative mt-1 text-bone-400">{hero.issuer}{hero.date ? ` · ${hero.date}` : ""}</p>
              <p className="relative mt-4 flex-1 text-sm leading-relaxed text-bone-400">
                Certification pratique de pentest : examen 100 % hands-on sur un réseau réel — reconnaissance, exploitation, pivot et post-exploitation.
              </p>
              <div className="relative mt-8 flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> OBTENUE
                </span>
                {hero.verifyUrl && (
                  <a href={hero.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2 text-xs">
                    Vérifier <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {rest.map((c, i) => {
            const Icon = domainIcon[c.domain];
            return (
              <Reveal key={c.name} delay={i * 0.05} className="panel panel-hover group flex flex-col p-5">
                <div className="flex items-start justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-void/50">
                    {c.badge ? <Image src={asset(c.badge)} alt="" width={28} height={28} /> : <Icon className="h-4 w-4 text-crimson-400" />}
                  </div>
                  <span className="font-mono text-[10px] text-emerald-300">● OBTENUE</span>
                </div>
                <h3 className="mt-4 font-display font-semibold">{c.name}</h3>
                <p className="mt-1 flex-1 text-sm text-bone-400">{c.issuer}{c.date ? ` · ${c.date}` : ""}</p>
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-crimson-400 hover:text-crimson-300">
                    vérifier <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>

      {targets.length > 0 && (
        <Reveal className="mt-10">
          <div className="mb-4 flex items-center gap-2"><Flag className="h-4 w-4 text-bone-400" /><span className="font-mono text-[11px] uppercase tracking-[0.25em] text-bone-400">Learning path · objectifs</span></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {targets.map((t) => (
              <div key={t.name} className="rounded-xl border border-dashed border-white/15 p-4">
                <div className="text-sm font-medium text-bone-200">{t.name}</div>
                <div className="mt-1 flex justify-between font-mono text-[11px] text-bone-600"><span>{t.issuer}</span><span>{t.eta}</span></div>
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </Section>
  );
}
