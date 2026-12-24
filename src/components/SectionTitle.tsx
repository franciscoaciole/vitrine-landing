// src/components/SectionTitle.tsx
import AnimatedTitle from "@/components/AnimatedTitle";
import Reveal from "@/components/Reveal";

interface SectionTitleProps {
  title: string;
  accent?: string;
  intro?: string;
}

export default function SectionTitle({ title, accent, intro }: SectionTitleProps) {
  return (
    <div
      className={`mb-14 md:mb-20 grid gap-6 md:gap-16 items-end ${
        intro ? "md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]" : ""
      }`}
    >
      <AnimatedTitle
        className="t-h2 max-w-3xl"
        parts={[{ text: title }, ...(accent ? [{ text: accent, accent: true }] : [])]}
      />
      {intro && (
        <Reveal delay={200}>
          <p className="t-lead">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
