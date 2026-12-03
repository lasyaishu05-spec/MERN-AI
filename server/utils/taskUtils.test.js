const test = require("node:test");
const assert = require("node:assert/strict");

const {
  filterTasks,
  sortTasks,
  createTaskIdGenerator,
  taskStats,
  formatTaskForDisplay,
  createTaskLogger,
} = require("./taskUtils");

test("filterTasks keeps tasks that match the criteria", () => {
  const tasks = [
    { title: "Read", priority: "high" },
    { title: "Review", priority: "low" },
  ];

  assert.deepEqual(
    filterTasks(tasks, (task) => task.priority === "high"),
    [{ title: "Read", priority: "high" }]
  );
});

test("filterTasks rejects invalid inputs", () => {
  assert.throws(() => filterTasks("not tasks"), TypeError);
  assert.throws(() => filterTasks([], "not a function"), TypeError);
});

test("sortTasks sorts by priority and leaves the input unchanged", () => {
  const tasks = [
    { title: "Review", priority: "high" },
    { title: "Plan", priority: "low" },
    { title: "Build", priority: "medium" },
  ];

  const sorted = sortTasks(tasks, "priority", "asc");

  assert.deepEqual(
    sorted.map((task) => task.priority),
    ["low", "medium", "high"]
  );

  assert.deepEqual(
    tasks.map((task) => task.priority),
    ["high", "low", "medium"]
  );
});

test("sortTasks supports descending order", () => {
  const tasks = [{ title: "Alpha" }, { title: "Charlie" }, { title: "Bravo" }];

  assert.deepEqual(
    sortTasks(tasks, "title", "desc").map((task) => task.title),
    ["Charlie", "Bravo", "Alpha"]
  );
});

test("sortTasks rejects an invalid order", () => {
  assert.throws(() => sortTasks([], "title", "sideways"), TypeError);
});

test("createTaskIdGenerator returns sequential IDs", () => {
  const generateId = createTaskIdGenerator();

  assert.equal(generateId(), "task-001");
  assert.equal(generateId(), "task-002");

  const anotherGenerator = createTaskIdGenerator();
  assert.equal(anotherGenerator(), "task-001");
});

test("taskStats counts tasks by status and priority", () => {
  const tasks = [
    { status: "pending", priority: "medium" },
    { status: "pending", priority: "high" },
    { status: "completed", priority: "medium" },
  ];

  assert.deepEqual(taskStats(tasks), {
    byStatus: { pending: 2, completed: 1 },
    byPriority: { medium: 2, high: 1 },
  });
});

test("taskStats returns empty counts for an empty list", () => {
  assert.deepEqual(taskStats(), {
    byStatus: {},
    byPriority: {},
  });
});

test("formatTaskForDisplay returns a readable task string", () => {
  const task = {
    id: "task-001",
    title: "Read notes",
    status: "pending",
    priority: "high",
    dueDate: "2026-12-10",
  };

  assert.equal(
    formatTaskForDisplay(task),
    "Task task-001 | Read notes | Status: pending | Priority: high | Due: 2026-12-10"
  );
});

test("createTaskLogger records operations with timestamps", () => {
  const logger = createTaskLogger();

  logger.log("added", { id: "task-001", title: "Read notes" });

  const history = logger.getHistory();

  assert.equal(history.length, 1);
  assert.equal(history[0].action, "added");
  assert.equal(history[0].task.title, "Read notes");
  assert.ok(Number.isFinite(Date.parse(history[0].timestamp)));
});

test("createTaskLogger rejects unsupported actions", () => {
  const logger = createTaskLogger();

  assert.throws(
    () => logger.log("archived", { id: "task-001" }),
    TypeError
  );
});
