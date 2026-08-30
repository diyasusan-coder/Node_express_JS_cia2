// Task 4: Command-Line Task Logger — NodeJS REPL Introduction
//
// Snippet was first tested directly in the Node.js REPL:
//   > const now = new Date().toLocaleString();
//   > now
//   '30/08/2026, 10:42:13 am'          (example REPL output)
//
// The working snippet was then moved from the REPL into logger.js so every
// logged task is timestamped.

function logTask(task) {
  const timestamp = new Date().toLocaleString();
  console.log(`[${timestamp}] ${task}`);
}

logTask("Finish CIA-2 practical submission");

// Expected console output (timestamp will vary based on locale/system clock):
// [8/30/2026, 4:22:04 PM] Finish CIA-2 practical submission

module.exports = { logTask };
