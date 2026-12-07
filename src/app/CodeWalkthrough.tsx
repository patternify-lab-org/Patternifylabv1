import Link from "next/link";

export type Walkthrough = {
  title: string;
  example: string;
  steps: readonly (readonly [string, string])[];
  lines: readonly (readonly [number, string])[];
};

export function CodeWalkthrough({ lesson, selected, stepHref, id }: {
  lesson: Walkthrough;
  selected?: string;
  stepHref: string;
  id: string;
}) {
  const { title: problem, example, steps, lines } = lesson;
  const index = steps.findIndex((_, i) => String(i + 1) === selected);
  const step = index < 0 ? 0 : index;
  const [title, explanation] = steps[step];
  const newLineCount = lines.filter(([added, line]) => added === step + 1 && line.trim()).length;
  let nextLine = 0;

  return <section className="studioCard" id={id}>
    <style>{`
      .walkthroughReveal { animation: walkthrough-line-in 240ms ease-out both; }
      @keyframes walkthrough-line-in {
        from { opacity: 0; transform: translateX(-5px); filter: blur(2px); }
        to { opacity: 1; transform: translateX(0); filter: blur(0); }
      }
      @media (prefers-reduced-motion: reduce) {
        .walkthroughReveal { animation: none; }
      }
    `}</style>
    <div className="studioBar"><h2>Build {problem} in Java</h2></div>
    <div className="lessonDetail">
      <div className="lessonNarration">
        <p>{example}</p>
        <p role="status"><strong>Step {step + 1}. {title}</strong><br />{explanation}</p>
      </div>
      <pre tabIndex={0} aria-label="Java code for this step"><code>
        {lines.map(([added, line], i) => {
          if (added > step + 1) return null;
          const isNew = added === step + 1 && Boolean(line.trim());
          const delay = isNew ? 760 * nextLine++ / Math.max(1, newLineCount - 1) : 0;
          return <span key={isNew ? "reveal-" + i : i}
            className={isNew ? "activeCodeLine walkthroughReveal" : undefined}
            style={isNew ? { animationDelay: delay + "ms" } : undefined}>
            {line || "\u00A0"}
          </span>;
        })}
      </code></pre>
      <nav className="sceneTabs" aria-label={problem + " code steps"}>
        {steps.map(([name], i) => <Link key={name} scroll={false}
          href={stepHref + (i + 1)}
          aria-current={i === step ? "step" : undefined} aria-label={`Step ${i + 1}. ${name}`}>
          {i + 1}
        </Link>)}
      </nav>
    </div>
  </section>;
}
