import { loadTasks } from "../storage/file-handling.js";

import {
  changeTaskStatus,
  createTask,
  deleteTask,
  filePath,
  listTaskByStatus,
  listTasks,
  updateTask,
} from "../tasks/task.js";

export function showHelp(): void {
  console.log(`***Task Tracker CLI***

Descriptions can contain spaces; quotes are not needed.

Commands:
  add <description>              Create a task
  update <id> <description>      Change a task's description
  mark <id> <status>             Change a task's status
  delete <id>                    Delete a task
  list                           List all tasks
  list --status <status>         List tasks with a specific status
  help                           Show this help
  exit                           Exit the CLI

Examples:
  add Buy groceries
  update 1 Buy oat milk
  mark 1 done
  list
  list --status todo
  delete 1`);
}

function showCommandError(message: string): void {
  console.error(`Error: ${message} Type "help" to see the commands.`);
}

function parseId(value: string | undefined): number | undefined {
  if (value === undefined) return undefined;

  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : undefined;
}

// Returns true when the user asks to exit.
export function handleCommand(input: string): boolean {
  const trimmedInput = input.trim();
  if (!trimmedInput) return false;

  const [rawCommand, ...args] = trimmedInput.split(/\s+/);
  if (!rawCommand) return false;

  const command = rawCommand.toLowerCase();

  if (command === "exit" || command === "quit") return true;
  if (command === "help") {
    showHelp();
    return false;
  }

  const tasks = loadTasks(filePath);

  switch (command) {
    case "add": {
      const description = args.join(" ").trim();
      if (!description) {
        showCommandError("Usage: add <description>");
        return false;
      }

      createTask(description, tasks);
      console.log("Task created successfully.");
      return false;
    }

    case "update": {
      const id = parseId(args[0]);
      const description = args.slice(1).join(" ").trim();

      if (id === undefined || !description) {
        showCommandError("Usage: update <id> <description>");
        return false;
      }
      if (!tasks.some((task) => task.id === id)) {
        showCommandError(`Task ${id} was not found.`);
        return false;
      }

      updateTask(id, tasks, description);
      console.log(`Task ${id} updated.`);
      return false;
    }

    case "mark": {
      const id = parseId(args[0]);
      const status = args[1];

      if (id === undefined || status === undefined || args.length !== 2) {
        showCommandError("Usage: mark <id> <status>");
        return false;
      }
      if (!tasks.some((task) => task.id === id)) {
        showCommandError(`Task ${id} was not found.`);
        return false;
      }

      changeTaskStatus(id, status, tasks);
      console.log(`Task ${id} marked ${status}.`);
      return false;
    }

    case "delete": {
      const id = parseId(args[0]);

      if (id === undefined || args.length !== 1) {
        showCommandError("Usage: delete <id>");
        return false;
      }
      if (!tasks.some((task) => task.id === id)) {
        showCommandError(`Task ${id} was not found.`);
        return false;
      }

      deleteTask(id, tasks);
      console.log(`Task ${id} deleted.`);
      return false;
    }

    case "list": {
      if (args.length === 0) {
        if (tasks.length === 0) {
          console.log("No tasks yet.");
        } else {
          listTasks(tasks);
        }
        return false;
      }

      const status = args[1];
      if (args.length === 2 && args[0] === "--status" && status !== undefined) {
        listTaskByStatus(tasks, status);
        return false;
      }

      showCommandError("Usage: list [--status <status>]");
      return false;
    }

    default:
      showCommandError(`Unknown command "${command}".`);
      return false;
  }
}
