"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import StatusDot from "@/components/ui/StatusDot";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

function RotatingRole() {
  const roles = profile.positioning;
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  useEffect(() => {
    const full = roles[i];
    if (text.length < full.length) {
      const t = setTimeout(() => setText(full.slice(0, text.length + 1)), 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setText(""); setI((i + 1) % roles.length); }, 1900);
    return () => clearTimeout(t);
  }, [text, i, roles]);
  return (
    <span className="font-mono text-crimson-400">
      {text}
      <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[3px] animate-blink bg-crimson-500" />
    </span>
  );
}

const fade = (d: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* fond */}
      <div className="absolute inset-0 bg-grid mask-fade opacity-60" />
      <div className="absolute -right-40 top-1/4 h-[600px] w-[600px] rounded-full bg-crimson-600/10 blur-[140px]" />
      <HeroScene />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/70 to-transparent md:via-void/40" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />

      {/* HUD */}
      <div className="pointer-events-none absolute inset-0 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-bone-600 md:block">
        <div className="absolute right-8 top-24 space-y-1 text-right">
          <div>ops-console // v2026.12</div>
          <div className="text-crimson-400/80">attack surface: mapped</div>
        </div>
        <div className="absolute bottom-10 right-8 space-y-1 text-right">
          <div>node: MA-01 · {profile.location}</div>
          <div>link: encrypted · tls 1.3</div>
        </div>
        <div className="absolute left-1/2 top-24 h-px w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-crimson-500/50 to-transparent" />
      </div>

      <div className="container-x relative z-10 pb-20 pt-56 md:py-32">
        <div className="max-w-2xl">
          <motion.div {...fade(0.1)} className="inline-flex items-center gap-2.5 rounded-full border border-crimson-500/30 bg-crimson-500/[0.08] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-crimson-300 backdrop-blur">
            <StatusDot /> {profile.availability.status} · Stage PFE
          </motion.div>

          <motion.p {...fade(0.2)} className="mt-8 font-mono text-sm text-bone-400">
            <span className="text-crimson-400">$</span> whoami
          </motion.p>
          <motion.h1 {...fade(0.3)} className="mt-2 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            <span className="text-gradient">{profile.firstName}</span>
            <br />
            <span className="text-bone-50">{profile.lastName}</span>
          </motion.h1>

          <motion.div {...fade(0.45)} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg sm:text-xl">
            <span className="text-bone-200">Cybersecurity Engineer</span>
            <span className="text-bone-600">/</span>
            <RotatingRole />
          </motion.div>

          <motion.p {...fade(0.55)} className="mt-6 max-w-xl text-base leading-relaxed text-bone-400 sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.65)} className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Voir mes opérations <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={asset(profile.cvUrl)} download className="btn-ghost">
              <Download className="h-4 w-4" /> Télécharger mon CV
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail className="h-4 w-4" /> Me contacter
            </a>
          </motion.div>

          <motion.dl {...fade(0.8)} className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.07] pt-6">
            {profile.highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-display text-2xl font-semibold text-white sm:text-3xl">{h.value}</dd>
                <dd className="mt-1 text-xs text-bone-400 sm:text-sm">{h.label}</dd>
                <dd className="font-mono text-[10px] uppercase tracking-wider text-bone-600">{h.sub}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-bone-600 transition hover:text-crimson-400 md:flex">
        scroll
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
