import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import stages from "@/app/curriculum.json";

export { stages };
export type Question = { title: string; order: number; task: string; picture: string; url: string; solution?: string };
export function questionsFor(topic: string): Question[] {
  const dir = path.join(process.cwd(), "content", "roadmap", topic);
  return readdirSync(dir).filter(file => file.endsWith(".json")).map(file => {
    const item = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
    if (!["title", "task", "picture"].every(key => typeof item[key] === "string" && item[key].trim()) ||
        !Number.isInteger(item.order) || !/^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/$/.test(item.url) ||
        (item.solution !== undefined && typeof item.solution !== "string")) {
      throw new Error("Invalid practice question: " + path.join(dir, file));
    }
    return item as Question;
  }).sort((a,b) => a.order - b.order || a.title.localeCompare(b.title));
}
