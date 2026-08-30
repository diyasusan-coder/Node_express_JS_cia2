// Task 11: Command-Line Task Logger — Try/Catch Error Handling & Async-Await Concepts
//
// Run with: node Task11.js

const fsPromises = require("fs").promises;

function saveTaskPromise(task) {
  return fsPromises.appendFile("tasks.txt", task + "\n");
}

async function saveTaskAsync(task) {
  try {
    await saveTaskPromise(task);
    console.log("Task saved successfully (async/await)");
  } catch (err) {
    console.error("Error saving task:", err.message);
  }
}

saveTaskAsync("Review lab notes");

// Demonstrating the catch block firing: point to a non-existent folder
async function saveTaskAsyncBadPath(task) {
  try {
    await fsPromises.appendFile("nonexistent-folder/tasks.txt", task + "\n");
    console.log("Task saved successfully");
  } catch (err) {
    console.error("Error saving task:", err.message);
  }
}
saveTaskAsyncBadPath("This should fail");

// Expected console output:
// Task saved successfully (async/await)
// Error saving task: ENOENT: no such file or directory, open 'nonexistent-folder/tasks.txt'

module.exports = { saveTaskAsync };
