import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type { Task } from "../tasks/types.js";

export function loadTasks(file: string): Task[] {
  if (existsSync(file)) {
    const fileData = readFileSync(file, "utf8");
    return JSON.parse(fileData) as Task[];
  }
  return [];
}

export function saveTasks(file: string, tasks: Task[]): void {
  mkdirSync(dirname(file), { recursive: true });
  const jsonData = JSON.stringify(tasks, null, 2);
  writeFileSync(file, jsonData, "utf8");
}
