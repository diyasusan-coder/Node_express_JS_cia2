# CIA-2 — Node.js & Express JS — Practical Set 1

**Christ University | 5th Semester | Node & Express JS | CIA-2**
Name: Diya Susan · Register Number: 2463019
Assigned Practical Set: **1** (Command-Line Task Logger)

## Attempted Tasks (10 of 15, as permitted)
Task 1, Task 4, Task 5, Task 8, Task 9, Task 10, Task 11, Task 13, Task 14, Task 15

## Structure
```
Set1/
  Task1.js              Dev setup — entry file, prints startup message
  Task4.js               REPL date snippet moved into a timestamped logTask()
  Task5.js                process.argv + process.stdin (y/n confirmation)
  Task8.js                 saveTaskCallback — fs.appendFile with error-first callback
  Task9.js                  setTimeout reminder + setInterval counter + clearInterval
  Task10.js                 saveTaskPromise — Promise-based rewrite of Task 8
  Task11.js                  saveTaskAsync — async/await with try/catch
  Task13.js                   event loop ordering: sync vs. microtask vs. macrotask
  Task14.js                    EventEmitter — taskEmitter fires 'taskAdded'
  Task15_taskModule.js          local module — exports all save functions
  Task15_logger.js               final logger.js — require()s Task15_taskModule.js
```

Each file is runnable on its own: `node Set1/<file>.js`

Each file's expected console output is included as a comment at the bottom —
these were confirmed by actually running the code, not just predicted.

## Setup
```
npm init -y      # already done — see package.json
node Set1/Task1.js
```

No external dependencies are required for the 10 attempted tasks (nodemon,
used in Task 6, was not attempted in this submission).

## Notes
- `tasks.txt` is created at runtime by Tasks 8, 10, 11, 14, and 15 and is
  git-ignored — it isn't meant to be committed.
- This repo link is referenced in the final combined PDF submitted to the LMS
  (`2463019_DiyaSusan_CIA2_TheorySetA_PracticalSet1_NodeExpressJS.pdf`), per
  the submission instructions.
