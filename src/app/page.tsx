import Link from "next/link";
import { questionNotes } from "./question-notes";
import "./studio.css";

const tracks = [
  ["Sliding Window","Reuse the overlap between neighboring ranges. Track what leaves, what enters, and the best window so far.","Maximum Average Subarray I|Minimum Recolors to Get K Consecutive Black Blocks|Longest Substring Without Repeating Characters"],
  ["Two Pointers","Move two indices with a reason. Decide which end can move without losing a valid answer.","Valid Palindrome|Two Sum II - Input Array Is Sorted|Container With Most Water"],
  ["Prefix Sums","Store totals up to each boundary. Subtract two totals to recover a range sum.","Running Sum of 1d Array|Range Sum Query - Immutable|Subarray Sum Equals K"],
  ["Fast & Slow Pointers","Advance at different speeds to find a midpoint or detect a cycle.","Middle of the Linked List|Linked List Cycle|Linked List Cycle II"],
  ["Binary Search","Keep the interval that can still contain the answer and discard the other half.","Binary Search|Search Insert Position|Find Minimum in Rotated Sorted Array"],
  ["Merge Intervals","Sort ranges by their starting point and compare each start with the previous end.","Merge Intervals|Insert Interval|Non-overlapping Intervals"],
  ["Monotonic Stack","Keep unresolved candidates in order until a new value settles their answer.","Next Greater Element I|Daily Temperatures|Largest Rectangle in Histogram"],
  ["Backtracking","Choose a candidate, explore the remaining choices, then undo the choice.","Subsets|Permutations|Combination Sum"]
];
const lessons = ["sliding-window","two-pointers","prefix-sums","fast-slow-pointers","binary-search","merge-intervals","monotonic-stack","subsets"];
const slug = (s:string) => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
export default async function Home({ searchParams }: {searchParams: Promise<{pattern?:string}>}) {
 const query = await searchParams;
 const index = Math.max(0,lessons.indexOf(query.pattern ?? ""));
 const [title,summary,items] = tracks[index];
 return <div className="studio"><aside><p className="studioLabel">Learning path</p><h2>Pattern atlas</h2><nav aria-label="Choose a pattern">{tracks.map(([name],i)=><Link key={name} href={'/?pattern='+lessons[i]} aria-current={index===i?"page":undefined}>{name}</Link>)}</nav><a className="ref" href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet">Explore Striver’s A2Z sheet ↗</a></aside><div className="studioMain"><header><p className="studioLabel">Visual DSA / Pattern studio</p><h1>{title}</h1><p>{summary}</p><a href="#practice-list">Practice this pattern ↓</a></header><section className="studioCard"><div className="studioBar"><h2>Visual lesson</h2><a href={'/atlas-lessons/'+lessons[index]+'.html'} target="_blank" rel="noreferrer">Open lesson ↗</a></div><iframe key={title} title={title+" animated lesson"} src={'/atlas-lessons/'+lessons[index]+'.html'}/></section><section id="practice-list" className="studioCard"><div className="studioBar"><h2>Practice sheet</h2><span>3 problems</span></div>{items.split("|").map((name, i) => {
  const [task, picture] = questionNotes[name];
  return <details className="questionEntry" key={name}>
    <summary><span className="rowNum">0{i + 1}</span> {name}</summary>
    <div className="questionBody">
      <p>{task}</p>
      <p><strong>Picture it</strong> {picture}</p>
      <a href={"https://leetcode.com/problems/" + slug(name) + "/"} target="_blank" rel="noreferrer">Practise on LeetCode ↗</a>
      {index === 0 && i < 2 && <Link href={"/problems/" + slug(name)}>Learning notes</Link>}
      <details><summary>Solution</summary><p>The written walkthrough will appear here.</p></details>
    </div>
  </details>;
})}</section></div></div>
}

