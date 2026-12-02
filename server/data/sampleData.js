const student={
    id:"N25H03A1304",
    name:"Lasya",
    email:"lasya@gmail.com",
    enrolledSubjects:["JavaScript", "React", "Node.js"],
    createdAt:"2026-07-13",
};

const tasks=[

    { id: 1, title: "Setup Environment", subject: "Node.js", status: "completed", priority: "high", dueDate: "2026-11-28" },
    { id: 2, title: "Learn JS Basics", subject: "JavaScript", status: "completed", priority: "high", dueDate: "2026-12-01" },
    { id: 3, title: "Build Data Models", subject: "JavaScript", status: "in-progress", priority: "medium", dueDate: "2026-12-02" },
    { id: 4, title: "Create React Components", subject: "React", status: "pending", priority: "medium", dueDate: "2026-12-05" },
    { id: 5, title: "Connect Express API", subject: "Node.js", status: "pending", priority: "low", dueDate: "2026-12-08" }
];

const getTasksByStatus = (tasksList, status) => {
  return tasksList.filter((task) => task.status === status);
};

const getStudentSummary = (studentObj, tasksList) => {
  const pendingCount = getTasksByStatus(tasksList, "pending").length;
  const completedCount = getTasksByStatus(tasksList, "completed").length;
  const inProgressCount = getTasksByStatus(tasksList, "in-progress").length;

  return `Student: ${studentObj.name} (${studentObj.email})
Enrolled in: ${studentObj.enrolledSubjects.join(", ")}
Total Tasks: ${tasksList.length} | Pending: ${pendingCount} | Completed: ${completedCount} | In-Progress: ${inProgressCount}`;
};

const getOverdueTasks = (tasksList) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); 

  return tasksList.filter((task) => {
    const due = new Date(task.dueDate);
    return due < today && task.status !== "completed";
  });
};

console.log(getStudentSummary(student, tasks));
console.log("\nOverdue Tasks:", getOverdueTasks(tasks));