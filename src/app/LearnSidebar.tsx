"use client";

import Link from "next/link";
import { useState } from "react";
import stages from "./curriculum.json";

export function LearnSidebar({ stageId, topicId }: { stageId: string; topicId?: string }) {
  const [expanded, setExpanded] = useState<string | null>(topicId ? stageId : null);

  return (
    <nav className="learnNav" aria-label="Learning stages">
      {stages.map(stage => {
        const open = expanded === stage.id;
        const panelId = `learn-topics-${stage.id}`;

        return (
          <div key={stage.id} className="learnStage">
            <button
              type="button"
              className="learnStageToggle"
              data-current={stage.id === stageId}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setExpanded(open ? null : stage.id)}
            >
              {stage.title}
              <span className="learnChevron" aria-hidden="true" />
            </button>
            <div id={panelId} className="learnTopics" data-open={open} inert={!open}>
              <ul>
                <li>
                  <Link href={`/?stage=${stage.id}`} aria-current={!topicId && stageId === stage.id ? "page" : undefined}>
                    Stage overview
                  </Link>
                </li>
                {stage.topics.map(topic => (
                  <li key={topic.id}>
                    <Link href={`/?pattern=${topic.id}`} aria-current={topicId === topic.id ? "page" : undefined}>
                      {topic.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
