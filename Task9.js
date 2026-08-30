// Task 9: Command-Line Task Logger — Node Timers & Global Objects
//
// Run with: node Task9.js
// (takes 15 seconds to finish — it's demonstrating setTimeout/setInterval/clearInterval)

let taskCount = 0;

setTimeout(() => {
  console.log("Reminder: review your tasks");
}, 5000);

const intervalId = setInterval(() => {
  console.log(`Tasks logged so far: ${taskCount}`);
}, 3000);

setTimeout(() => {
  clearInterval(intervalId);
  console.log("Stopped tracking task count.");
}, 15000);

// Expected console output (over 15 seconds):
// Tasks logged so far: 0        (at ~3s)
// Tasks logged so far: 0        (at ~6s)
// Reminder: review your tasks   (at ~5s, may interleave with the above)
// Tasks logged so far: 0        (at ~9s)
// Tasks logged so far: 0        (at ~12s)
// Stopped tracking task count.  (at 15s)
