import Link from "next/link";
import { stages } from "@/lib/roadmap";
import guide from "./guide.json";
import "./guide.css";

export const metadata = {
  title: "Pattern Guide",
  description: "Compare techniques and choose a DSA pattern based on a problem’s constraints."
};

const topics = stages.flatMap(stage => stage.topics);
const lessonUrl = (topic: string, scene?: string) =>
  `/?pattern=${topic}${scene ? "&scene=" + scene : ""}`;

export default function PatternGuide() {
  return <div className="pageWrap patternGuide">
    <header className="pageIntro">
      <h1 className="pageTitle">Choose a pattern</h1>
      <p>Read the challenge and take a moment to name the approach you’d try. Then reveal the explanation and compare.</p>
    </header>

    <nav aria-label="Guide sections" className="guideNav">
      {guide.cases.map(group => <a key={group.id} href={"#" + group.id}>{group.title}</a>)}
      <a href="#pattern-index">Pattern index</a>
    </nav>

    {guide.cases.map(group => <section className="guideSection" id={group.id} key={group.id}>
      <h2>{group.title}</h2>
      {group.items.map(({ title, prompt, example, comparison, links }, index) => {
        const challengeId = `challenge-${group.id}-${index}`;

        return <article key={title} className="guideCase" aria-labelledby={challengeId}>
          <div className="guidePrompt">
            <h3 id={challengeId}>{title}</h3>
            <p>{prompt}</p>
            <label htmlFor={challengeId + "-guess"}>Your guess</label>
            <input id={challengeId + "-guess"} type="text" placeholder="Name a pattern or approach" autoComplete="off" />
          </div>
          <details className="guideReveal">
            <summary>Reveal explanation</summary>
            <div className="guideAnswer">
              <p>{example}</p>
              <p>{comparison}</p>
              <ul>{links.map(id => <li key={id}>
                <Link href={lessonUrl(id)}>{topics.find(t => t.id === id)?.title}</Link>
              </li>)}</ul>
            </div>
          </details>
        </article>;
      })}
    </section>)}

    <section className="guideSection" id="pattern-index">
      <h2>Pattern index</h2>
      {stages.map(stage => <section key={stage.id} className="guideIndexGroup">
        <h3>{stage.title}</h3>
        <dl>{guide.patterns.filter(pattern => stage.topics.some(t => t.id === pattern.topic)).map(pattern =>
          <div key={pattern.title} className="guideEntry">
            <dt><Link href={lessonUrl(pattern.topic, pattern.scene)}>{pattern.title}</Link></dt>
            <dd><strong>{pattern.clue}</strong><p>{pattern.reason}</p></dd>
          </div>)}</dl>
      </section>)}
    </section>
  </div>;
}
