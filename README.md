# Task Tracker CLI

A small interactive task manager built with TypeScript and Node.js. Start the
CLI once, manage tasks at the `>>` prompt, and keep your task list in a JSON
file on your computer.

## Features

- Create, update, mark, list, filter, and delete tasks
- Assign each task an ID and track its status, creation time, and last update
- Save tasks between runs in a per-user JSON file
- Use a simple interactive prompt with built-in help

## Requirements

- Node.js
- pnpm (recommended; the repository includes a `pnpm-lock.yaml`)

## Install

Clone the repository, install dependencies, and build the CLI:

```sh
git clone https://github.com/ru0t/task-tracker-cli.git
cd task-tracker-cli
pnpm install
pnpm build
```

To make the `task-tracker` command available on your machine, link the local
package:

```sh
npm link
```

Then start the interactive CLI:

```sh
task-tracker
```

Alternatively, run the compiled entry point without linking:

```sh
node dist/main.js
```

The package is configured as a local installable CLI. If it is published to the
npm registry in the future, it can also be installed from there.

## Use

The CLI displays its help when it starts. Enter a command at the `>>` prompt;
descriptions can contain spaces, so quotes are not required.

| Command | What it does |
| --- | --- |
| `add <description>` | Create a task |
| `update <id> <description>` | Change a task's description |
| `mark <id> <status>` | Set a task's status |
| `delete <id>` | Delete a task |
| `list` | List all tasks |
| `list --status <status>` | List tasks matching a status |
| `help` | Show the command reference |
| `exit` or `quit` | Close the CLI |

Example session:

```text
>> add Buy groceries
Task created successfully.
>> mark 1 in-progress
Task 1 marked in-progress.
>> list --status in-progress
1: Buy groceries
Status: in-progress
...
>> exit
```

Tasks start with the `todo` status. Common statuses are `todo`,
`in-progress`, and `done`; status names are matched exactly when filtering.

## Task data

Tasks are stored at:

```text
~/.task-tracker-cli/data.json
```

On macOS and Linux, `~` refers to your home directory. The folder is hidden by
default because its name starts with a dot. The file is created the first time
a task is saved.

Each task has this shape:

```json
{
  "id": 1,
  "description": "Buy groceries",
  "status": "todo",
  "createdAt": "11/30/2026, 9:55:22 PM",
  "updatedAt": "11/30/2026, 9:55:22 PM"
}
```

The date strings are generated using the machine's locale, so their format may
differ.

## Development

Install dependencies and compile the TypeScript:

```sh
pnpm install
pnpm build
```

The source is organized by responsibility:

```text
src/
  main.ts                 # Starts the interactive prompt
  cli/commands.ts         # Help, command parsing, and dispatch
  tasks/
    task.ts               # Task operations and data-file location
    types.ts              # Task type
  storage/file-handling.ts # JSON loading and saving
```

There is not an automated test suite configured yet; the current `test` script
is a placeholder.

## Add functionality

The task data is persisted as JSON, so new task properties can be added to the
`Task` interface in `src/tasks/types.ts` and written by the task operations in
`src/tasks/task.ts`. To add a new CLI action:

1. Implement the operation in `src/tasks/task.ts`, including updating
   `updatedAt` and saving the changed task list.
2. Add argument validation and dispatch for the new command in
   `src/cli/commands.ts`.
3. Add the command and an example to `showHelp()`.
4. Run `pnpm build`, then try the command in the interactive CLI.

Ideas for extensions include priorities, due dates, searching task descriptions,
or exporting a task list. If you add fields to existing tasks, consider how to
handle older JSON files that do not contain those fields.

## Built with AI assistance

I drove development of this hands-on TypeScript and Node.js project and
integrated its core pieces: the task model, JSON-backed persistence, task
operations, and interactive CLI.

I also used an AI assistant as a learning and pair-programming tool to discuss
the storage approach, ID generation, command parsing, the interactive prompt,
packaging, and code organization, and to troubleshoot TypeScript issues. AI
provided explanations and implementation suggestions; I reviewed and applied
them as I built the project. This README was also prepared with AI assistance.