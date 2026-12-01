import { questionsFor, stages } from "../src/lib/roadmap";
import scenes from "../src/app/lesson-cards.json";
import traces from "../src/app/original-traces.json";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import { validateContentRecords, validateProblemLesson } from "../src/lib/content/validation";
import type { PatternContent, ProblemContent } from "../src/lib/content/types";

import guide from "../src/app/pattern-guide/guide.json";

const root = process.cwd();

function readContentDirectories(directoryName: "patterns" | "problems", fileName: string): unknown[] {
  const directory = resolve(root, "content", directoryName);
  if (!existsSync(directory)) {
    return [];
  }

  const records: unknown[] = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) {
      continue;
    }
    const filePath = resolve(directory, entry.name, fileName);
    if (existsSync(filePath) && statSync(filePath).isFile()) {
      records.push(JSON.parse(readFileSync(filePath, "utf8")) as unknown);
    }
  }
  return records;
}

function referencedFiles(patterns: PatternContent[], problems: ProblemContent[]): string[] {
  return [
    ...patterns.map((pattern) => pattern.overviewFile),
    ...problems.flatMap((problem) => [
      problem.explanationFile,
      ...(problem.analogyFile ? [problem.analogyFile] : []),
      ...(problem.lessonFile ? [problem.lessonFile] : []),
      ...(problem.solutionReferences ?? []).map((reference) => reference.file)
    ])
  ];
}

function main(): void {
  const topicIds = new Set<string>();
  let questionCount = 0;
  for (const stage of stages) {
    for (const topic of stage.topics) {
      if (topicIds.has(topic.id)) throw new Error("Duplicate topic: " + topic.id);
      topicIds.add(topic.id);
      for (const scene of topic.scenes) {
        const lesson = scenes[scene as keyof typeof scenes] ?? traces[scene as keyof typeof traces];
        if (!lesson?.steps.length || !lesson.code.some(Boolean)) throw new Error("Missing lesson: " + scene);
      }
      const questions = questionsFor(topic.id);
      if (!questions.length || new Set(questions.map(q => q.url)).size !== questions.length) {
        throw new Error("Missing or repeated practice questions: " + topic.id);
      }
      questionCount += questions.length;
    }
  }
  for (const entry of readdirSync(resolve(root, "content", "roadmap"))) {
    if (!topicIds.has(entry)) throw new Error("Unknown roadmap topic: " + entry);
  }
  const topics = stages.flatMap(stage => stage.topics);
  for (const entry of guide.patterns) {
    const topic = topics.find(topic => topic.id === entry.topic);
    if (!topic || (entry.scene && !topic.scenes.includes(entry.scene))) {
      throw new Error("Broken pattern guide entry: " + entry.title);
    }
  }
  for (const group of guide.cases) {
    for (const item of group.items) {
      if (item.links.some(id => !topicIds.has(id))) {
        throw new Error("Broken comparison link: " + item.title);
      }
    }
  }
  console.log("Validated", topicIds.size, "roadmap topics and", questionCount, "questions.");
  const result = validateContentRecords(
    readContentDirectories("patterns", "pattern.json"),
    readContentDirectories("problems", "problem.json")
  );
  const errors = [...result.errors];

  for (const problem of result.problems) {
    if (!problem.lessonFile) continue;
    const absolutePath = resolve(root, problem.lessonFile);
    const contentRelativePath = relative(resolve(root, "content"), absolutePath);
    if (
      contentRelativePath.startsWith(".." + sep) ||
      contentRelativePath === ".." ||
      contentRelativePath.startsWith(sep) ||
      !existsSync(absolutePath) ||
      !statSync(absolutePath).isFile()
    ) continue;
    const lesson = JSON.parse(readFileSync(absolutePath, "utf8")) as unknown;
    errors.push(...validateProblemLesson(lesson).errors.map((error) => problem.id + ": " + error));
  }

  for (const file of referencedFiles(result.patterns, result.problems)) {
    const absolutePath = resolve(root, file);
    const relativePath = relative(resolve(root, "content"), absolutePath);
    if (
      relativePath.startsWith(".." + sep) ||
      relativePath === ".." ||
      relativePath.startsWith(sep)
    ) {
      errors.push("Content file must stay inside content/: " + file);
    } else if (!existsSync(absolutePath) || !statSync(absolutePath).isFile()) {
      errors.push("Missing content file: " + file);
    }
  }

  if (errors.length > 0) {
    for (const error of errors) {
      console.error("✗ " + error);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    "Validated " +
      result.patterns.length +
      " pattern(s) and " +
      result.problems.length +
      " problem(s)."
  );
}

main();
