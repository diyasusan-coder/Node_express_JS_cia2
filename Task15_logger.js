// Task 15: Command-Line Task Logger — Node Modules — Types, Core/Local Modules & Import-Export
//
// This is the final logger.js, importing everything from Task15_taskModule.js
// with require() and confirming the app still works correctly after modularizing.
//
// Run with: node Task15_logger.js

const { saveTaskAsync, taskEmitter } = require("./Task15_taskModule");

console.log("Task Logger Started");

taskEmitter.on("taskAdded", (task) => {
  console.log(`New task added: ${task}`);
});

saveTaskAsync("Finalize CIA-2 submission");

// Expected console output:
// Task Logger Started
// New task added: Finalize CIA-2 submission
