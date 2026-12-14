import Image from "next/image";
import { gallery } from "@/data/gallery";
import { asset } from "@/lib/asset";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const spanCls = {
  tall: "row-span-2",
  wide: "sm:col-span-2",
  normal: "",
  mobile: "lg:hidden",
};

export default function Gallery() {
  return (
    <Section id="gallery">
      <SectionHeader index="07" eyebrow="Field records" title={<>Derrière l&apos;écran.</>} />
      <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] grid-flow-row-dense lg:grid-cols-3">
        {gallery.map((g, i) => (
          <Reveal key={g.src} delay={i * 0.05} className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] ${spanCls[g.span]}`}>
            <Image
              src={asset(g.src)}
              alt={g.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 33vw"
              className="object-cover grayscale-[30%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-transparent" />
            <div className="absolute inset-0 bg-crimson-900/15 mix-blend-multiply transition duration-500 group-hover:opacity-0" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-crimson-400">{g.tag}</div>
              <div className="mt-1 text-sm font-medium text-bone-50">{g.caption}</div>
            </div>
            <span className="absolute right-3 top-3 font-mono text-[10px] text-bone-200/60">REC_{String(i + 1).padStart(2, "0")}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
