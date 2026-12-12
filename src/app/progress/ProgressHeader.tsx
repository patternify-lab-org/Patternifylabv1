"use client";

import Link from "next/link";
import { useState } from "react";
import stages from "../curriculum.json";
import styles from "./progress.module.css";

const nav = [
  { href: "/progress", label: "Progress", icon: "↗" },
  { href: "/library", label: "Visual Library", icon: "◫" },
  { href: "/practice", label: "Practice", icon: "▤" },
];

const destinations = stages.flatMap((stage) => [
  { title: stage.title, href: "/?stage=" + stage.id },
  ...stage.topics.map((topic) => ({ title: topic.title, href: "/?pattern=" + topic.id })),
]);

export function ProgressHeader() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = term ? destinations.filter(({ title }) => title.toLowerCase().includes(term)).slice(0, 6) : [];

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.gem} aria-hidden="true" />
          Visual DSA — Progress &amp; Library
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          {nav.map(({ href, label, icon }) => (
            <Link key={href} href={href} aria-current={href === "/progress" ? "page" : undefined}>
              <span aria-hidden="true">{icon}</span>{label}
            </Link>
          ))}
        </nav>
        <div className={styles.search} role="search" onKeyDown={(event) => {
          if (event.key === "Escape") setQuery("");
        }}>
          <input type="search" aria-label="Search DSA concepts, algorithms, or stages"
            placeholder="Search DSA concepts, algorithms, or stages..." value={query}
            onChange={(event) => setQuery(event.target.value)} />
          {term && (
            <div className={styles.searchResults}>
              {results.length ? results.map(({ title, href }) => <Link key={href} href={href}>{title}</Link>) :
                <p role="status">No matching topics or stages.</p>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
