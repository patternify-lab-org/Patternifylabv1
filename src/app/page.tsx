import Link from "next/link";
import { questionsFor, stages } from "@/lib/roadmap";
import AnimationViewer from "./AnimationViewer";
import OriginalTrace from "./OriginalTrace";
import traces from "./original-traces.json";
import { LearnSidebar } from "./LearnSidebar";
import { StageProgress } from "./StageProgress";
import { Questions } from "./Questions";
import { CodeWalkthrough, type Walkthrough } from "./CodeWalkthrough";
import interviewWalkthroughs from "./interview-walkthroughs";
import "./studio.css";

const palindromeSteps = [
  ["Start with the method", "The method receives the text in s. It will return true or false."],
  ["Place both pointers", "left starts at index 0. right starts at the last index."],
  ["Write the while loop", "Keep comparing while left is before right. When they meet or cross, there are no pairs left."],
  ["Skip punctuation and spaces", "If either end is not a letter or digit, move that pointer inward and start the next loop pass."],
  ["Compare and move inward", "Compare the lowercase letters. Return false if they differ. A matching pair lets both pointers move toward the middle."],
  ["Add keyboard input", "For a local run, add main above the method and use Scanner to read a whole line. On LeetCode, the test runner passes s directly to isPalindrome."],
] as const;

const palindromeLines: [number, string][] = [
  [6, "import java.util.Scanner;"],
  [6, ""],
  [1, "class Solution {"],
  [6, "    // Read a line and print the result when running locally."],
  [6, "    public static void main(String[] args) {"],
  [6, "        Scanner input = new Scanner(System.in);"],
  [6, "        String text = input.nextLine();"],
  [6, "        System.out.println(new Solution().isPalindrome(text));"],
  [6, "    }"],
  [6, ""],
  [1, "    public boolean isPalindrome(String s) {"],
  [2, "        // Start at opposite ends of the text."],
  [2, "        int left = 0;"],
  [2, "        int right = s.length() - 1;"],
  [3, "        // Stop once there are no pairs left to compare."],
  [3, "        while (left < right) {"],
  [4, "            // Skip anything that is neither a letter nor a digit."],
  [4, "            if (!Character.isLetterOrDigit(s.charAt(left))) {"],
  [4, "                left++;"],
  [4, "                continue;"],
  [4, "            }"],
  [4, "            if (!Character.isLetterOrDigit(s.charAt(right))) {"],
  [4, "                right--;"],
  [4, "                continue;"],
  [4, "            }"],
  [5, "            // Ignore case when comparing the two characters."],
  [5, "            if (Character.toLowerCase(s.charAt(left))"],
  [5, "                    != Character.toLowerCase(s.charAt(right))) {"],
  [5, "                return false;"],
  [5, "            }"],
  [5, "            // This pair matched. Move both pointers inward."],
  [5, "            left++;"],
  [5, "            right--;"],
  [3, "        }"],
  [5, "        // Every pair we checked matched."],
  [5, "        return true;"],
  [1, "    }"],
  [1, "}"],
];

const walkthroughs: Partial<Record<string, Walkthrough>> = {
  ...interviewWalkthroughs,
  "two-pointers": {
    title: "Valid Palindrome",
    example: "Try A,b a. The outer A and a match, the comma gets skipped, and only b remains.",
    steps: palindromeSteps,
    lines: palindromeLines,
  },
};

const sceneName = (id: string) => ({ "big-o": "Big O", "kmp": "KMP", "top-k": "Top K" }[id] ?? id.replaceAll("-", " ").replace(/^./, c => c.toUpperCase()));
export default async function Home({searchParams}: {searchParams: Promise<{stage?: string; pattern?: string; scene?: string; palindrome?: string; solutionStep?: string}>}) {
  const query = await searchParams;
  const stage = stages.find(s => s.topics.some(t => t.id === query.pattern)) ?? stages.find(s => s.id === query.stage) ?? stages[0];
  const topic = stage.topics.find(t => t.id === query.pattern);
  const scene = topic?.scenes.find(id => id === query.scene) ?? topic?.scenes[0];
  const walkthrough = topic && walkthroughs[topic.id];
  const items = topic ? questionsFor(topic.id) : [];
  return <div className="studio"><aside><p className="studioLabel">Learning path</p><h2>Your roadmap</h2>
    <LearnSidebar key={`${stage.id}:${Boolean(topic)}`} stageId={stage.id} topicId={topic?.id}/>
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
      {walkthrough && <CodeWalkthrough key={topic.id} lesson={walkthrough}
        id={topic.id === "two-pointers" ? "valid-palindrome-walkthrough" : "solution-walkthrough"}
        selected={topic.id === "two-pointers" ? query.palindrome : query.solutionStep}
        stepHref={`/?pattern=${topic.id}&scene=${scene}&${topic.id === "two-pointers" ? "palindrome" : "solutionStep"}=`}/>}
      <div className="topicActions"><StageProgress stageId={stage.id} topic={topic.id}/><Link href={topic.id === "arrays" ? "/pattern-guide#arrays" : "/pattern-guide#pattern-index"}>Compare approaches →</Link></div>
    </> : <div className="topicGrid">{stage.topics.map((t,i) => <Link className="topicTile" href={"/?pattern=" + t.id} key={t.id}>
      <span className="topicIndex">{String(i + 1).padStart(2,"0")}</span><h2>{t.title}</h2><p>{t.scenes.map(sceneName).join(" · ")}</p>
      <span className="topicFoot">{t.scenes.length} visual {t.scenes.length === 1 ? "lesson" : "lessons"} · {questionsFor(t.id).length} problems <b>→</b></span></Link>)}</div>}
    </div></div>;
}
