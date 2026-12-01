"use client";

import { useEffect, useRef, useState } from "react";

const steps = [1, 2, 3, 4, 5, 6];
// Coordinates of the diagram inside the source lesson's fixed desktop layout.
const stage = { left: 306, top: 164, width: 510, height: 540 };

export default function AnimationViewer({ lesson, title }: { lesson: string; title: string }) {
  const [step, setStep] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const resize = () => setScale(element.clientWidth / stage.width);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="animationViewer" aria-label={title + " animation"}>
      <div className="animationViewport" ref={viewport}>
        <iframe
          title={title + " animation, step " + step}
          src={`https://byte-sized-algorithms.vercel.app/#/${lesson}/${step}`}
          tabIndex={-1}
          scrolling="no"
          style={{ transform: `scale(${scale}) translate(-${stage.left}px, -${stage.top}px)` }}
        />
      </div>
      <div className="animationSteps" role="group" aria-label="Animation steps">
        {steps.map(number => (
          <button key={number} type="button" aria-label={"Step " + number}
            aria-pressed={step === number} onClick={() => setStep(number)}>
            {number}
          </button>
        ))}
      </div>
    </section>
  );
}
