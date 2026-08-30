// Task 13: Command-Line Task Logger — Callback Examples & the Event Loop, Job Queue
//
// Run with: node Task13.js
//
// Predicted order (written BEFORE running):
//   1. 'Task 13 start'       (synchronous)
//   2. 'Task 13 sync end'    (synchronous)
//   3. 'promise then'        (microtask queue - runs before any macrotask)
//   4. 'setTimeout callback' (macrotask queue - runs last)

console.log("Task 13 start");
setTimeout(() => console.log("setTimeout callback"), 0);
Promise.resolve().then(() => console.log("promise then"));
console.log("Task 13 sync end");

// Actual output (confirmed by running the file) matches the prediction above:
// Task 13 start
// Task 13 sync end
// promise then
// setTimeout callback
