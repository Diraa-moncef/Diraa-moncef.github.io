import Image from "next/image";
import { MapPin, GraduationCap, Crosshair, CalendarCheck, Languages, BadgeCheck, Radar } from "lucide-react";
import { profile } from "@/data/profile";
import { obtained } from "@/data/certifications";
import { asset } from "@/lib/asset";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import StatusDot from "@/components/ui/StatusDot";

export default function About() {
  const facts = [
    { icon: MapPin, label: "Localisation", value: profile.location },
    { icon: GraduationCap, label: "Formation", value: "Cycle ingénieur · EMSI" },
    { icon: Crosshair, label: "Spécialisation", value: "Red Team · Pentest · SOC" },
    { icon: CalendarCheck, label: "Disponibilité", value: `Stage PFE · ${profile.availability.since}` },
    { icon: Languages, label: "Langues", value: profile.languages.map((l) => l.name).join(" · ") },
    { icon: BadgeCheck, label: "Certifications", value: `eJPT + ${obtained.length - 1} autres` },
  ];

  return (
    <Section id="about">
      <SectionHeader
        index="01"
        eyebrow="Operator profile"
        title={<>Attaquer pour comprendre. <span className="text-bone-400">Comprendre pour défendre.</span></>}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* photo */}
        <Reveal className="lg:col-span-5">
          <div className="hud-corners panel relative overflow-hidden p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <Image
                src={asset("/images/operator-red.webp")}
                alt="Moncef DIRAA"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-[50%_30%] grayscale-[35%] transition duration-700 hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/10 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 animate-scan bg-gradient-to-b from-transparent via-crimson-500/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-crimson-400">operator</div>
                  <div className="font-display text-2xl font-semibold">{profile.name}</div>
                  <div className="text-sm text-bone-400">{profile.title}</div>
                </div>
                <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-void/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-bone-200 backdrop-blur sm:flex">
                  <StatusDot color="bg-emerald-400" /> online
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* bio + facts */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <Reveal delay={0.1} className="panel p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/10 bg-bone-50">
                <Image src={asset("/images/portrait-pro.webp")} alt="Portrait professionnel de Moncef DIRAA" fill sizes="56px" className="object-cover object-top" />
              </div>
              <div>
                <div className="font-display text-lg font-semibold">Qui suis-je ?</div>
                <div className="font-mono text-xs text-bone-600">/etc/passwd → {profile.handle}</div>
              </div>
            </div>
            <div className="space-y-4 text-[15px] leading-relaxed text-bone-200">
              {profile.bio.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={0.05 * i} className="panel panel-hover p-4">
                <f.icon className="h-4 w-4 text-crimson-400" />
                <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-600">{f.label}</div>
                <div className="mt-1 text-sm font-medium text-bone-50">{f.value}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Current focus + Mission status + leadership */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Reveal className="panel p-6 lg:col-span-1">
          <div className="flex items-center gap-2">
            <Radar className="h-4 w-4 text-crimson-400" />
            <span className="eyebrow">Mission status</span>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <StatusDot color="bg-emerald-400" />
            <span className="font-display text-xl font-semibold">{profile.availability.status}</span>
          </div>
          <p className="mt-2 text-sm text-bone-400">{profile.availability.detail}</p>
          <div className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 font-mono text-xs">
            {profile.languages.map((l) => (
              <div key={l.name} className="flex justify-between">
                <span className="text-bone-200">{l.name}</span>
                <span className="text-bone-600">{l.level}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="panel p-6">
          <span className="eyebrow">Current focus</span>
          <ul className="mt-5 space-y-3">
            {profile.currentFocus.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-bone-200">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-crimson-500" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="panel p-6">
          <span className="eyebrow">Leadership & communauté</span>
          <ul className="mt-5 space-y-4">
            {profile.leadership.map((l) => (
              <li key={l.org}>
                <div className="text-sm font-medium text-bone-50">{l.role}</div>
                <div className="text-sm text-bone-400">{l.org}</div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Education */}
      <Reveal className="mt-6">
        <div className="panel grid divide-y divide-white/[0.06] md:grid-cols-3 md:divide-x md:divide-y-0">
          {profile.education.map((e) => (
            <div key={e.school} className="p-6">
              <div className="font-mono text-[11px] text-crimson-400">{e.period}</div>
              <div className="mt-2 font-display font-semibold">{e.school}</div>
              <div className="mt-1 text-sm text-bone-400">{e.degree}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
