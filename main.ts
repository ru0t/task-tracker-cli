let currentId: number = 1;
interface Task {
  id: number;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

function createTask(description: string) {
  const newTask: Task = {
    id: currentId++,
    description: description,
    status: "todo",
    createdAt: new Date().toLocaleString(),
    updatedAt: new Date().toLocaleString(),
  };

  return newTask;
}

function updateTask(id: number, tasks: Task[], newDescription: string) {
  const targetTask = tasks.find((task) => (task.id = id));
  if (targetTask) {
    targetTask.description = newDescription;
  }
}
