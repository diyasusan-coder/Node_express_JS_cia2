// Task 15: Command-Line Task Logger — Node Modules — Types, Core/Local Modules & Import-Export
//
// This is the local module (taskModule.js) that logger.js requires.
// It brings together the save functions from Tasks 8, 10, 11 and 14 in one place.

const fs = require("fs");
const fsPromises = require("fs").promises;
const EventEmitter = require("events");

const taskEmitter = new EventEmitter();

// Callback-based save (Task 8)
function saveTaskCallback(task, callback) {
  fs.appendFile("tasks.txt", task + "\n", (err) => {
    if (err) return callback(err);
    callback(null, "Task saved successfully (callback)");
  });
}

// Promise-based save (Task 10)
function saveTaskPromise(task) {
  return fsPromises.appendFile("tasks.txt", task + "\n");
}

// async/await save that also emits 'taskAdded' (Tasks 11 & 14)
async function saveTaskAsync(task) {
  try {
    await saveTaskPromise(task);
    taskEmitter.emit("taskAdded", task);
  } catch (err) {
    console.error("Error saving task:", err.message);
  }
}

module.exports = { saveTaskCallback, saveTaskPromise, saveTaskAsync, taskEmitter };
