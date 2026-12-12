"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import stages from "../curriculum.json";
import { useRoadmapProgress } from "../StageProgress";
import { LibraryPreview } from "./LibraryPreview";
import styles from "./progress.module.css";

const stageLabels: Record<string, { name: string; tags: string[] }> = {
  foundations: { name: "Foundations", tags: ["Arrays", "Strings", "Hashing", "Big-O"] },
  interview: { name: "Core Patterns", tags: ["Two Pointers", "Sliding Window", "Binary Search"] },
  structures: { name: "Structures", tags: ["Linked Lists", "Stacks", "Trees", "Heaps"] },
  prep: { name: "Interview Prep", tags: ["Graphs", "Dynamic Programming", "Backtracking"] },
};

export function ProgressDashboard() {
  const { completed, last } = useRoadmapProgress();
  const metrics = stages.map((stage, index) => {
    const { name, tags } = stageLabels[stage.id];
    const count = stage.topics.filter((topic) => completed.includes(topic.id)).length;
    return {
      id: stage.id,
      title: `Stage ${index + 1}: ${name}`,
      tags,
      count,
      total: stage.topics.length,
      percent: Math.round(count * 100 / stage.topics.length),
      resume: stage.topics.find((topic) => topic.id === last[stage.id]),
    };
  });
  const mastery = metrics.reduce((total, stage) => total + stage.count, 0);
  const topics = metrics.reduce((total, stage) => total + stage.total, 0);
  const overall = Math.round(mastery * 100 / topics);

  return (
    <div className={styles.dashboard}>
      <div className={styles.content}>
        <section className={styles.mastery} aria-labelledby="mastery-title">
          <div className={styles.masteryHeading}>
            <h1 id="mastery-title">Overall Spectrum Mastery — {overall}% Complete</h1>
            <span className={styles.badge}>{mastery}/{topics} Topics Mastered</span>
          </div>
          <div className={styles.spectrum}>
            {metrics.map((stage) => (
              <div className={styles.segment} key={stage.id}>
                <div className={styles.track} aria-hidden="true" />
                <div className={styles.segmentLabel}>
                  <strong>{stage.title}</strong>
                  <span>{stage.percent}% Completed</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.stageGrid}>
          {metrics.map((stage) => (
            <section className={styles.stage} key={stage.id}>
              <h2><Link className={styles.stageLink} href={"/?stage=" + stage.id}>{stage.title}</Link></h2>
              <div className={styles.ring} style={{ "--completion": stage.percent + "%" } as CSSProperties}>
                <span>{stage.percent}%</span>
              </div>
              <p>{stage.count} of {stage.total} completed</p>
              <ul className={styles.tags}>
                {stage.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              {stage.resume && <Link className={styles.resume} href={"/?pattern=" + stage.resume.id}>Resume {stage.resume.title} →</Link>}
            </section>
          ))}
        </div>

        <LibraryPreview />
      </div>
    </div>
  );
}
