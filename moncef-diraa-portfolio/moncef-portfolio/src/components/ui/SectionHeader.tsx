import Reveal from "./Reveal";

export default function SectionHeader({
  index, eyebrow, title, description,
}: { index: string; eyebrow: string; title: React.ReactNode; description?: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-bone-600">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-crimson-500 to-transparent" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone-400">{description}</p>}
    </Reveal>
  );
}
