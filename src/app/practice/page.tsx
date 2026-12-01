import Link from "next/link";
import { stages, questionsFor } from "@/lib/roadmap";
import { Questions } from "../Questions";
import "../studio.css";
export default async function Practice({searchParams}: { searchParams: Promise<{stage?: string}> }) {
  const query = await searchParams;
  const stage = stages.find(s => s.id === query.stage);
  const items = (stage ? [stage] : stages).flatMap(s => s.topics.flatMap(t => questionsFor(t.id))).sort((a,b) => a.title.localeCompare(b.title));
  return <div className="pageWrap"><header className="pageIntro"><h1 className="pageTitle">Practice</h1><p>Pick a question and try to recognize the pattern before opening the hint.</p></header>
    <nav className="sceneTabs" aria-label="Practice stages"><Link aria-current={!stage ? "page" : undefined} href="/practice">Mixed practice</Link>
    {stages.map(s => <Link key={s.id} aria-current={s === stage ? "page" : undefined} href={"/practice?stage="+s.id}>{s.title}</Link>)}</nav>
    <section className="studioCard"><div className="studioBar"><h2>{stage?.title ?? "All stages"}</h2><span>{items.length} questions</span></div><Questions items={items}/></section></div>;
}
