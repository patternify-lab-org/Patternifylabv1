"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import stages from "./curriculum.json";
import lessonCards from "./lesson-cards.json";

type SearchEntry = { label: string; detail: string; href: string; keywords: string };

const sceneLabel = (id: string) => ({ "big-o": "Big O notation", kmp: "KMP", "top-k": "Top K" }[id] ?? id.replaceAll("-", " ").replace(/^./, c => c.toUpperCase()));
const lessonSearchEntries: SearchEntry[] = stages.flatMap(stage => stage.topics.flatMap(topic => topic.scenes.flatMap(scene => {
  const base = `/?pattern=${topic.id}&scene=${scene}`;
  const sceneName = sceneLabel(scene);
  const sourceScene = scene === "fast-slow-pointers" ? "fast-slow" : scene;
  const lesson = lessonCards[sourceScene as keyof typeof lessonCards];
  const parent = `${stage.title} · ${topic.title}`;
  const sceneEntry = { label: sceneName, detail: parent, href: base, keywords: `${stage.title} ${topic.title} ${scene} ${sceneName}` };
  const stepEntries = lesson?.steps.map((step, index) => ({
    label: step.title,
    detail: `${parent} · ${sceneName}`,
    href: `${base}&lessonStep=${index + 1}`,
    keywords: `${stage.title} ${topic.title} ${scene} ${sceneName} ${step.title} ${step.body.join(" ")}`
  })) ?? [];
  return [sceneEntry, ...stepEntries];
})));
const stageSearchEntries: SearchEntry[] = stages.map(stage => ({
  label: stage.title,
  detail: "Learning stage",
  href: `/?stage=${stage.id}`,
  keywords: `${stage.title} ${stage.description}`
}));
const topicSearchEntries: SearchEntry[] = stages.flatMap(stage => stage.topics.map(topic => ({
  label: topic.title,
  detail: stage.title,
  href: `/?pattern=${topic.id}`,
  keywords: `${stage.title} ${topic.title} ${topic.scenes.map(sceneLabel).join(" ")}`
})));
const searchEntries = [...stageSearchEntries, ...topicSearchEntries, ...lessonSearchEntries];

function normalize(value: string) {
  return value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function LearnSidebar({ stageId, topicId }: { stageId: string; topicId?: string }) {
  const [expanded, setExpanded] = useState<string | null>(topicId ? stageId : null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (searchOpen) {
          setSearchOpen(false);
          setQuery("");
        } else {
          setSearchOpen(true);
          requestAnimationFrame(() => searchInput.current?.focus());
        }
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [searchOpen]);
  const results = useMemo(() => {
    const needle = normalize(query);
    if (!needle) return [];
    const terms = needle.split(/\s+/);
    return searchEntries.filter(entry => {
      const haystack = normalize(`${entry.label} ${entry.detail} ${entry.keywords}`);
      return terms.every(term => haystack.includes(term));
    }).slice(0, 8);
  }, [query]);

  return (
    <nav className="learnNav" aria-label="Learning stages">
      <div className="learnSearch">
        <button
          type="button"
          className="learnSearchToggle"
          aria-expanded={searchOpen}
          aria-controls="learn-search-panel"
          onClick={() => {
            setSearchOpen(open => !open);
            if (!searchOpen) requestAnimationFrame(() => searchInput.current?.focus());
            else setQuery("");
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>
          {searchOpen ? "Close search" : "Search topics"}
          <kbd>Ctrl K</kbd>
        </button>
        {searchOpen && <div className="learnSearchPanel" id="learn-search-panel">
          <label className="srOnly" htmlFor="learn-search-input">Search stages, topics, and lesson sections</label>
          <input
            ref={searchInput}
            id="learn-search-input"
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Try “Big O” or “linear”"
            autoComplete="off"
          />
          {query && <ul className="learnSearchResults" aria-label="Search results">
            {results.length ? results.map((result, index) => <li key={`${result.href}:${result.label}:${index}`}>
              <Link href={result.href} onClick={() => { setSearchOpen(false); setQuery(""); }}>
                <span>{result.label}</span><small>{result.detail}</small>
              </Link>
            </li>) : <li className="learnSearchEmpty">No matching topics. Try a broader search.</li>}
          </ul>}
        </div>}
      </div>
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
