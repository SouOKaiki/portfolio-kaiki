import { Reveal } from "@/components/ui/Reveal";

interface SectionHeaderProps {
  tag: string;
  title: string;
  description?: string;
}

export function SectionHeader({ tag, title, description }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="mb-[14px] flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-pink">
        <span className="h-0.5 w-[30px] bg-pink" />
        {tag}
      </div>
      <h2
        className={`${description ? "mb-[18px]" : "mb-12"} max-w-[760px] font-display text-[clamp(2.1rem,4.5vw,3rem)] font-semibold uppercase leading-[1.05] tracking-[-0.01em]`}
      >
        {title}
      </h2>
      {description && (
        <p className="mb-12 max-w-[540px] text-[15px] leading-relaxed text-dim">
          {description}
        </p>
      )}
    </Reveal>
  );
}
