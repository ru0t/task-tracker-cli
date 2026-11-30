#!/usr/bin/env node

import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline";
import { showHelp, handleCommand } from "./cli/commands.js";

async function main(): Promise<void> {
  const startupArgs = process.argv.slice(2);

  if (
    startupArgs.length === 1 &&
    (startupArgs[0] === "--help" || startupArgs[0] === "-h")
  ) {
    showHelp();
    return;
  }

  if (startupArgs.length > 0) {
    console.error(
      'Start with "task-tracker" alone, then enter commands at the prompt.',
    );
    process.exitCode = 1;
    return;
  }

  const rl = createInterface({ input: stdin, output: stdout });
  rl.setPrompt(">> ");

  showHelp();

  // Treat Ctrl+C as a normal way to close the interactive session.
  rl.on("SIGINT", () => rl.close());

  try {
    rl.prompt();

    for await (const line of rl) {
      if (handleCommand(line)) {
        rl.close();
        break;
      }

      rl.prompt();
    }
  } finally {
    rl.close();
  }

  console.log("Goodbye!");
}

void main().catch((error: unknown) => {
  console.error("Task Tracker CLI failed:", error);
  process.exitCode = 1;
});
