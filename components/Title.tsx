import Reveal from "./Reveal";

type Props = {
  overline: string;
  /** Two short lines, each ending in a full stop. The second line renders lighter / in sakura. */
  lines: [string, string];
  as?: "h1" | "h2";
  size?: "sec" | "display";
  tone?: "soft" | "accent";
  delay?: number;
  className?: string;
};

/**
 * Editorial heading: letter-spaced overline + huge two-line headline.
 * Each line slides up from a mask when scrolled into view; line two follows 120ms later.
 */
export default function Title({ overline, lines, as: Tag = "h2", size = "sec", tone = "accent", delay = 0, className = "" }: Props) {
  return (
    <Reveal className={`title ${className}`.trim()} delay={delay}>
      <p className="eyebrow">{overline}</p>
      <Tag className={`${size === "display" ? "display display--sm" : "h-sec"} lines`}>
        {lines.map((l, i) => (
          <span className="line" key={i}>
            <span className={i === 1 ? `line--${tone}` : undefined} style={{ transitionDelay: `${delay + 80 + i * 120}ms` }}>
              {l}
            </span>
          </span>
        ))}
      </Tag>
    </Reveal>
  );
}
