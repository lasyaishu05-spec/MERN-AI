const PRIORITY_RANK = {
  low: 1,
  medium: 2,
  high: 3,
};

const assertTaskArray = (tasks) => {
  if (!Array.isArray(tasks)) {
    throw new TypeError("Expected tasks to be an array.");
  }

  if (
    !tasks.every(
      (task) =>
        task !== null &&
        typeof task === "object" &&
        !Array.isArray(task)
    )
  ) {
    throw new TypeError("Each task must be an object.");
  }
};

const assertTaskObject = (task) => {
  if (task === null || typeof task !== "object" || Array.isArray(task)) {
    throw new TypeError("Expected task to be an object.");
  }
};

const filterTasks = (tasks = [], criteria = () => true) => {
  assertTaskArray(tasks);

  if (typeof criteria !== "function") {
    throw new TypeError("Expected criteria to be a function.");
  }

  return tasks.filter(criteria);
};

const sortTasks = (tasks = [], key = "title", order = "asc") => {
  assertTaskArray(tasks);

  if (typeof key !== "string" || key.length === 0) {
    throw new TypeError("Expected key to be a non-empty string.");
  }

  if (order !== "asc" && order !== "desc") {
    throw new TypeError("Expected order to be 'asc' or 'desc'.");
  }

  for (const task of tasks) {
    const value = key === "priority" ? PRIORITY_RANK[task[key]] : task[key];

    if (value === undefined || value === null) {
      throw new TypeError(`Each task must have a valid "${key}" value.`);
    }
  }

  const direction = order === "asc" ? 1 : -1;

  return [...tasks].sort((taskA, taskB) => {
    const valueA =
      key === "priority" ? PRIORITY_RANK[taskA[key]] : taskA[key];
    const valueB =
      key === "priority" ? PRIORITY_RANK[taskB[key]] : taskB[key];

    if (typeof valueA === "string" && typeof valueB === "string") {
      return valueA.localeCompare(valueB) * direction;
    }

    if (valueA < valueB) return -1 * direction;
    if (valueA > valueB) return 1 * direction;
    return 0;
  });
};

const createTaskIdGenerator = () => {
  let counter = 0;

  return () => {
    counter += 1;
    return `task-${String(counter).padStart(3, "0")}`;
  };
};

const taskStats = (tasks = []) => {
  assertTaskArray(tasks);

  const byStatus = {};
  const byPriority = {};

  for (const task of tasks) {
    if (typeof task.status !== "string" || task.status.length === 0) {
      throw new TypeError("Each task must have a status.");
    }

    if (typeof task.priority !== "string" || task.priority.length === 0) {
      throw new TypeError("Each task must have a priority.");
    }

    byStatus[task.status] = (byStatus[task.status] || 0) + 1;
    byPriority[task.priority] = (byPriority[task.priority] || 0) + 1;
  }

  return { byStatus, byPriority };
};

const formatTaskForDisplay = (task) => {
  assertTaskObject(task);

  const id = task.id ?? "N/A";
  const title = task.title ?? "Untitled";
  const status = task.status ?? "unknown";
  const priority = task.priority ?? "unknown";
  const dueDate = task.dueDate ?? "No due date";

  return `Task ${id} | ${title} | Status: ${status} | Priority: ${priority} | Due: ${dueDate}`;
};

const createTaskLogger = () => {
  const history = [];
  const allowedActions = ["added", "deleted", "updated"];

  const log = (action, task) => {
    if (!allowedActions.includes(action)) {
      throw new TypeError("Action must be added, deleted, or updated.");
    }

    assertTaskObject(task);

    history.push({
      action,
      task: { ...task },
      timestamp: new Date().toISOString(),
    });
  };

  const getHistory = () =>
    history.map((entry) => ({
      ...entry,
      task: { ...entry.task },
    }));

  return { log, getHistory };
};

module.exports = {
  filterTasks,
  sortTasks,
  createTaskIdGenerator,
  taskStats,
  formatTaskForDisplay,
  createTaskLogger,
};