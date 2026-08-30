// Task 14: Command-Line Task Logger — Recursive Functions, Event Loop Execution Flow & EventEmitter
//
// Run with: node Task14.js

const EventEmitter = require("events");
const fsPromises = require("fs").promises;

const taskEmitter = new EventEmitter();

taskEmitter.on("taskAdded", (task) => {
  console.log(`New task added: ${task}`);
});

function saveTaskPromise(task) {
  return fsPromises.appendFile("tasks.txt", task + "\n");
}

async function saveTaskAsync(task) {
  try {
    await saveTaskPromise(task);
    taskEmitter.emit("taskAdded", task);
  } catch (err) {
    console.error("Error saving task:", err.message);
  }
}

saveTaskAsync("Prepare for viva");

// Expected console output:
// New task added: Prepare for viva

module.exports = { taskEmitter, saveTaskAsync };
