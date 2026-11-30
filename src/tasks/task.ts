import { homedir } from "node:os";
import { join } from "node:path";

import type { Task } from "./types.js";
import { saveTasks } from "../storage/file-handling.js";
export const filePath = join(homedir(), ".task-tracker-cli", "data.json");

export function createTask(description: string, tasks: Task[]) {
  const nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
  const newTask: Task = {
    id: nextId,
    description: description,
    status: "todo",
    createdAt: new Date().toLocaleString(),
    updatedAt: new Date().toLocaleString(),
  };

  tasks.push(newTask);
  saveTasks(filePath, tasks);
}

export function updateTask(id: number, tasks: Task[], newDescription: string) {
  const targetTask = tasks.find((task) => task.id === id);
  if (targetTask) {
    targetTask.description = newDescription;
    targetTask.updatedAt = new Date().toLocaleString();
  }
  saveTasks(filePath, tasks);
}

export function changeTaskStatus(id: number, newStatus: string, tasks: Task[]) {
  const targetTask = tasks.find((task) => task.id === id);
  if (targetTask) {
    targetTask.status = newStatus;
    targetTask.updatedAt = new Date().toLocaleString();
  }
  saveTasks(filePath, tasks);
}

export function deleteTask(id: number, tasks: Task[]) {
  const newTasks = tasks.filter((task) => task.id !== id);
  saveTasks(filePath, newTasks);
}

export function listTasks(tasks: Task[]) {
  tasks.forEach((task) => {
    console.log(`${task.id}: ${task.description}`);
    console.log(`Status: ${task.status}`);
    console.log(`Created: ${task.createdAt}\nUpdated: ${task.updatedAt}`);
  });
}

export function listTaskByStatus(tasks: Task[], status: string) {
  const tasksByStatus = tasks.filter((task) => task.status === status);
  tasksByStatus.forEach((task) => {
    console.log(`${task.id}: ${task.description}`);
    console.log(`Status: ${task.status}`);
    console.log(`Created: ${task.createdAt}\nUpdated: ${task.updatedAt}`);
  });
}
