import Link from "next/link";
import { questionsFor, stages } from "@/lib/roadmap";
import AnimationViewer from "./AnimationViewer";
import OriginalTrace from "./OriginalTrace";
import traces from "./original-traces.json";
import { StageProgress } from "./StageProgress";
import { Questions } from "./Questions";
import "./studio.css";

const sceneName = (id: string) => ({ "big-o": "Big O", "kmp": "KMP", "top-k": "Top K" }[id] ?? id.replaceAll("-", " ").replace(/^./, c => c.toUpperCase()));
export default async function Home({searchParams}: {searchParams: Promise<{stage?: string; pattern?: string; scene?: string}>}) {
  const query = await searchParams;
  const stage = stages.find(s => s.topics.some(t => t.id === query.pattern)) ?? stages.find(s => s.id === query.stage) ?? stages[0];
  const topic = stage.topics.find(t => t.id === query.pattern);
  const scene = topic?.scenes.find(id => id === query.scene) ?? topic?.scenes[0];
  const items = topic ? questionsFor(topic.id) : [];
  return <div className="studio"><aside><p className="studioLabel">Learning path</p><h2>Your roadmap</h2>
    <nav aria-label="Learning stages">{stages.map(s => <Link key={s.id} href={"/?stage=" + s.id} aria-current={s === stage ? "page" : undefined}>{s.title}</Link>)}</nav>
    <a className="ref" href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet">Striver’s A2Z sheet ↗</a>
    <a className="ref" href="https://takeuforward.org/prep-hub/strivers-180-master-dsa-patterns">Striver’s interview patterns ↗</a>
    </aside><div className="studioMain">
    <header><p className="studioLabel">{topic ? <Link href={"/?stage=" + stage.id}>← {stage.title}</Link> : "Stage " + (stages.indexOf(stage) + 1) + " of 4"}</p>
    <h1>{topic?.title ?? stage.title}</h1>{!topic && <><p>{stage.description}</p><StageProgress stageId={stage.id}/><Link href="/pattern-guide">Compare patterns by problem clue →</Link></>}</header>
    {topic && scene ? <>
      {topic.scenes.length > 1 && <nav className="sceneTabs" aria-label="Choose animation">{topic.scenes.map(id =>
        <Link aria-current={scene === id ? "page" : undefined} href={`/?pattern=${topic.id}&scene=${id}`} key={id}>{sceneName(id)}</Link>)}</nav>}
      {Object.hasOwn(traces, scene) ? <OriginalTrace key={scene} scene={scene as keyof typeof traces}/> : <AnimationViewer key={scene} lesson={scene} title={sceneName(scene)}/>}
      <section className="studioCard"><div className="studioBar"><h2>Practise this topic</h2><span>{items.length} problems</span></div><Questions items={items}/></section>
      <div className="topicActions"><StageProgress stageId={stage.id} topic={topic.id}/><Link href={topic.id === "arrays" ? "/pattern-guide#arrays" : "/pattern-guide#pattern-index"}>Compare approaches →</Link></div>
    </> : <div className="topicGrid">{stage.topics.map((t,i) => <Link className="topicTile" href={"/?pattern=" + t.id} key={t.id}>
      <span className="topicIndex">{String(i + 1).padStart(2,"0")}</span><h2>{t.title}</h2><p>{t.scenes.map(sceneName).join(" · ")}</p>
      <span className="topicFoot">{t.scenes.length} visual {t.scenes.length === 1 ? "lesson" : "lessons"} · {questionsFor(t.id).length} problems <b>→</b></span></Link>)}</div>}
    </div></div>;
}
