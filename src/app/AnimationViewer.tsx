"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import lessonCards from "./lesson-cards.json";

type LessonStep = {
  title: string;
  body: string[];
  lines: number[];
  noteTitle?: string;
  noteText?: string;
};

const cards: Record<string, { steps: LessonStep[]; code: string[] }> = lessonCards;
// Coordinates of the diagram inside the source lesson's fixed desktop layout.
const stage = { left: 306, top: 164, width: 510, height: 540 };

export default function AnimationViewer({ lesson, title, initialStep }: { lesson: string; title: string; initialStep?: number }) {
  const [step, setStep] = useState(initialStep ?? 1);
  const sourceLesson = lesson === "fast-slow-pointers" ? "fast-slow" : lesson;
  const content = cards[sourceLesson];
  const current = content.steps[step - 1];
  const viewport = useRef<HTMLDivElement>(null);
  const [playerDocument, setPlayerDocument] = useState<Document | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (initialStep && Number.isInteger(initialStep) && initialStep >= 1 && initialStep <= content.steps.length) {
      setStep(initialStep);
    }
  }, [content.steps.length, initialStep]);

  // A locally served player can finish loading before React hydrates the page.
  const connectPlayer = useCallback((frame: HTMLIFrameElement | null) => {
    const doc = frame?.contentDocument;
    if (doc?.body && doc.location.pathname === "/atlas-lessons/player.html") {
      setPlayerDocument(doc);
    }
  }, []);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const resize = () => setScale(element.clientWidth / stage.width);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playerDocument) return;

    // The source player rebuilds its scene on hash changes. Its step buttons
    // update the existing scene and preserve the animation between states.
    const selectStep = () => {
      const button = playerDocument.querySelector<HTMLButtonElement>(
        `button[data-step="${step - 1}"]`
      );
      if (!button) return false;

      const targetHash = `#/${sourceLesson}/${step}`;
      if (playerDocument.location.hash !== targetHash) button.click();
      return true;
    };

    if (selectStep()) return;
    const observer = new MutationObserver(() => {
      if (selectStep()) observer.disconnect();
    });
    observer.observe(playerDocument.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [playerDocument, sourceLesson, step]);

  return (
    <section className="animationViewer" aria-label={title + " animation"}>
      <div className="lessonStageLayout">
        <section className="lessonDetail" aria-labelledby="step-heading">
          <h2 id="step-heading">Step explanation</h2>
          <div className="lessonNarration" aria-live="polite">
            <span>Step {step} of {content.steps.length}</span>
            <h3>{current.title}</h3>
            {current.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {current.noteText && <p className="lessonNote"><strong>{current.noteTitle}</strong> {current.noteText}</p>}
          </div>
        </section>
        <div className="lessonAnimation">
          <div className="animationViewport" data-pattern={lesson} ref={viewport}>
            <iframe
              title={title + " animation, step " + step}
              src={`/atlas-lessons/player.html#/${sourceLesson}/1`}
              ref={connectPlayer}
              onLoad={(event) => connectPlayer(event.currentTarget)}
              tabIndex={-1}
              scrolling="no"
              style={{ transform: `scale(${scale}) translate(-${stage.left}px, -${stage.top}px)` }}
            />
          </div>
          <div className="animationSteps" role="group" aria-label="Animation steps">
            {content.steps.map((item, index) => {
              const number = index + 1;
              return (
                <button key={number} type="button" aria-label={`Step ${number}, ${item.title}`}
                  disabled={!playerDocument} aria-pressed={step === number} onClick={() => setStep(number)}>
                  {number}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <section className="lessonDetail" aria-labelledby="code-heading">
        <h2 id="code-heading">Pseudocode</h2>
        <pre tabIndex={0}><code>{content.code.map((line, index) => (
          <span className={current.lines.includes(index + 1) ? "activeCodeLine" : undefined} key={index}>
            {line || "\u00A0"}
          </span>
        ))}</code></pre>
      </section>
    </section>
  );
}
