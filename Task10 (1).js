// Task 10: Command-Line Task Logger — JavaScript Promises — Introduction, Detail & Revisited
// (Rewrite of Task 8's saveTaskCallback as a Promise-based function)
//
// Run with: node Task10.js

const fsPromises = require("fs").promises;

function saveTaskPromise(task) {
  return fsPromises.appendFile("tasks.txt", task + "\n");
}

saveTaskPromise("Submit CIA-2 practical")
  .then(() => console.log("Task saved successfully (Promise)"))
  .catch((err) => console.error("Failed to save task:", err.message));

// Expected console output:
// Task saved successfully (Promise)

module.exports = { saveTaskPromise };
