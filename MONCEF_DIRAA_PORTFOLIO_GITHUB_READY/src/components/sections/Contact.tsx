"use client";

import { useState } from "react";
import { Mail, Phone, Linkedin, Gitlab, Github, Download, Copy, Check, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import StatusDot from "@/components/ui/StatusDot";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Téléphone", value: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: Linkedin, label: "LinkedIn", value: "moncef-diraa", href: profile.linkedin },
    { icon: Gitlab, label: "GitLab", value: "Diraa-moncef", href: profile.gitlab },
    ...(profile.github ? [{ icon: Github, label: "GitHub", value: profile.github.replace("https://github.com/", ""), href: profile.github }] : []),
  ];

  return (
    <Section id="contact" className="overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-[500px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,42,61,.14),transparent_65%)]" />
      <Reveal className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.25em] text-crimson-300">
          <StatusDot /> 09 · Open channel
        </div>
        <h2 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Prêt pour la <span className="text-gradient">prochaine mission.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-bone-400">
          Disponible pour un stage PFE, des opportunités en cybersécurité, des collaborations techniques et des projets innovants.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}?subject=Opportunit%C3%A9%20-%20Portfolio`} className="btn-primary">
            <Mail className="h-4 w-4" /> Me contacter
          </a>
          <a href={asset(profile.cvUrl)} download className="btn-ghost"><Download className="h-4 w-4" /> Télécharger le CV</a>
          <button onClick={copy} className="btn-ghost">
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copié !" : "Copier l'email"}
          </button>
        </div>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.05}>
            <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="panel panel-hover group flex items-center gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-void/50"><c.icon className="h-4 w-4 text-crimson-400" /></span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-bone-600">{c.label}</span>
                <span className="block truncate text-sm text-bone-50">{c.value}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-bone-600 transition group-hover:text-crimson-400" />
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
