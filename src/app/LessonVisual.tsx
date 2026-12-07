"use client";

import AnimationViewer from "./AnimationViewer";
import OriginalTrace from "./OriginalTrace";
import traces from "./original-traces.json";

export function LessonVisual({ scene, title, step }: { scene: string; title: string; step?: string }) {
  return (
    <div>
      {Object.hasOwn(traces, scene)
        ? <OriginalTrace key={scene} scene={scene as keyof typeof traces} />
        : <AnimationViewer key={scene} lesson={scene} title={title} initialStep={step ? Number(step) : undefined} />}
    </div>
  );
}
