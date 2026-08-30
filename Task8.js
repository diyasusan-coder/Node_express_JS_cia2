// Task 8: Command-Line Task Logger — Asynchronous Programming & Callback Functions
//
// Run with: node Task8.js

const fs = require("fs");

function saveTaskCallback(task, callback) {
  fs.appendFile("tasks.txt", task + "\n", (err) => {
    if (err) return callback(err);
    callback(null, "Task saved successfully (callback)");
  });
}

saveTaskCallback("Finish CIA-2 assignment", (err, message) => {
  if (err) {
    console.error("Failed to save task:", err.message);
  } else {
    console.log(message);
  }
});

// Expected console output:
// Task saved successfully (callback)
// (and "Finish CIA-2 assignment" is appended as a new line in tasks.txt)

module.exports = { saveTaskCallback };
