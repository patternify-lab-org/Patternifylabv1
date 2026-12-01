"use client";

import { useState } from "react";
import traces from "./original-traces.json";

type Trace = {
  code: string[];
  steps: { title: string; values: number[]; active: number | null; explanation: string; lines: number[] }[];
};

export default function OriginalTrace({ scene }: { scene: keyof typeof traces }) {
  const trace: Trace = traces[scene];
  const [index, setIndex] = useState(0);
  const step = trace.steps[index];

  return <section className="animationViewer" aria-label="Worked trace">
    <div className="lessonStageLayout">
      <section className="lessonDetail">
        <h2>Step explanation</h2>
        <div className="lessonNarration" aria-live="polite">
          <span>Step {index + 1} of {trace.steps.length}</span>
          <h3>{step.title}</h3><p>{step.explanation}</p>
        </div>
      </section>
      <div className="lessonAnimation">
        <ol className="traceCells" aria-label="Array values">
          {step.values.map((value, i) => <li key={i} data-active={i === step.active}>
            <strong>{value}</strong><span>Index {i}</span>
          </li>)}
        </ol>
        <div className="animationSteps" role="group" aria-label="Trace steps">
          {trace.steps.map((frame, i) => <button type="button" key={frame.title}
            aria-label={`Step ${i + 1}, ${frame.title}`} aria-pressed={i === index}
            onClick={() => setIndex(i)}>{i + 1}</button>)}
        </div>
      </div>
    </div>
    <section className="lessonDetail">
      <h2>Pseudocode</h2>
      <pre tabIndex={0}><code>{trace.code.map((line, i) =>
        <span key={i} className={step.lines.includes(i + 1) ? "activeCodeLine" : undefined}>{line}</span>)}</code></pre>
    </section>
  </section>;
}
