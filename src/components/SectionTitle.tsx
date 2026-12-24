// src/components/SectionTitle.tsx
import Reveal from "@/components/Reveal";

interface SectionTitleProps {
  title: string;
  accent?: string;
  intro?: string;
}

export default function SectionTitle({ title, accent, intro }: SectionTitleProps) {
  return (
    <Reveal
      className={`mb-14 md:mb-20 grid gap-6 md:gap-16 items-end ${
        intro ? "md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]" : ""
      }`}
    >
      <div>
        <h2 className="t-h2 max-w-3xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="accent-word">{accent}</span>
            </>
          )}
        </h2>
      </div>
      {intro && <p className="t-lead">{intro}</p>}
    </Reveal>
  );
}
