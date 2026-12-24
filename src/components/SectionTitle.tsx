// src/components/SectionTitle.tsx
import Reveal from "@/components/Reveal";

interface SectionTitleProps {
  index: string;
  label: string;
  title: string;
  accent?: string;
}

export default function SectionTitle({ index, label, title, accent }: SectionTitleProps) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[0.95]">
        {title}
        {accent && (
          <>
            {" "}
            <em className="font-serif font-normal italic text-accent tracking-normal">{accent}</em>
          </>
        )}
      </h2>
    </Reveal>
  );
}
