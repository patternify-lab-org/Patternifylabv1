import { stages } from "@/lib/roadmap";
import { StageProgress } from "../StageProgress";
import Link from "next/link";
import "../studio.css";
export default function ProgressPage() {
  return <div className="pageWrap"><header className="pageIntro"><h1 className="pageTitle">Your progress</h1><p>Completed topics and your last visit in each stage are saved in this browser.</p></header>
    <div className="topicGrid">{stages.map(s => <section className="topicTile" key={s.id}><h2><Link href={"/?stage="+s.id}>{s.title} →</Link></h2><StageProgress stageId={s.id}/></section>)}</div></div>;
}
