// Task 5: Command-Line Task Logger — Node Process Object, Command Line & Terminal I/O
//
// Run with:  node Task5.js "Finish CIA-2 report"

const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const taskFromArgs = process.argv.slice(2).join(" ");
console.log(`Task received: ${taskFromArgs || "(no task text provided as an argument)"}`);

rl.question("Save this task? (y/n): ", (answer) => {
  if (answer.trim().toLowerCase() === "y") {
    console.log("Task saved.");
  } else {
    console.log("Task discarded.");
  }
  rl.close();
});

// Expected console interaction:
// Task received: Finish CIA-2 report
// Save this task? (y/n): y
// Task saved.
