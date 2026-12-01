import Link from "next/link";
import type { Question } from "@/lib/roadmap";

export function Questions({items}: {items: Question[]}) {
  return items.map((item, i) => <details className="questionEntry" key={item.url}>
    <summary><span className="rowNum">{String(i + 1).padStart(2, "0")}</span>{item.title}</summary>
    <div className="questionBody"><p>{item.task}</p><p><strong>Picture it</strong>{item.picture}</p>
    <a href={item.url} target="_blank" rel="noreferrer">Solve on LeetCode ↗</a>
    {["Maximum Average Subarray I", "Minimum Recolors to Get K Consecutive Black Blocks"].includes(item.title) &&
      <Link href={"/problems/" + item.url.split("/").at(-2)}>Guided walkthrough</Link>}
    {item.solution && <details><summary>Solution</summary><p>{item.solution}</p></details>}</div>
  </details>);
}
