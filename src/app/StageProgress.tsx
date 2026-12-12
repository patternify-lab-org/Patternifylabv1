"use client";
import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import stages from "./curriculum.json";

const key = "visual-dsa:roadmap:v1";
function snapshot() {
  try { return window.localStorage.getItem(key) ?? ""; } catch { return ""; }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("roadmap-update", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("roadmap-update", update);
  };
}
type State = { completed: string[]; last: Record<string,string> };
function read(raw: string): State {
  try {
    const data = JSON.parse(raw);
    if (Array.isArray(data.completed) && data.last && typeof data.last === "object") return data;
  } catch { /* Storage may be unavailable in private browsing. */ }
  return { completed: [], last: {} };
}
function save(change: (state: State) => void) {
  const state = read(snapshot());
  change(state);
  try {
    window.localStorage.setItem(key, JSON.stringify(state));
    window.dispatchEvent(new Event("roadmap-update"));
  } catch { /* Storage may be unavailable in private browsing. */ }
}
export function useRoadmapProgress() {
  return read(useSyncExternalStore(subscribe, snapshot, () => ""));
}
export function StageProgress({stageId, topic}: {stageId: string; topic?: string}) {
  const state = useRoadmapProgress();
  const stage = stages.find(s => s.id === stageId)!;
  useEffect(() => {
    if (topic && read(snapshot()).last[stageId] !== topic) save(s => { s.last[stageId] = topic; });
  }, [stageId, topic]);
  if (topic) {
    const done = state.completed.includes(topic);
    return <button className="completionButton" aria-pressed={done} onClick={() => save(s => {
      s.completed = s.completed.includes(topic) ? s.completed.filter(id => id !== topic) : [...s.completed, topic];
    })}>{done ? "✓ Topic completed" : "Mark topic complete"}</button>;
  }
  const count = stage.topics.filter(t => state.completed.includes(t.id)).length;
  const last = stage.topics.find(t => t.id === state.last[stageId]);
  return <div className="stageProgress"><progress aria-label={stage.title + " completion"} value={count} max={stage.topics.length}/>
    <span>{count} of {stage.topics.length} topics complete · {Math.round(count * 100 / stage.topics.length)}%</span>
    {last && <Link href={"/?pattern=" + last.id}>Resume {last.title} →</Link>}</div>;
}
