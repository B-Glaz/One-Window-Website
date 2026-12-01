// Opens the content editor: http://localhost:3100/keystatic
// Runs Next on Node (the editor needs the file system) and keeps site data in sync while you edit.
import { spawn } from "node:child_process";

const run = (args, cwd = ".") => spawn(process.execPath, args, { stdio: "inherit", cwd });
const content = run(["scripts/build-content.mjs", "--watch"]);
// Keystatic saves relative to the working directory, so Next runs from App/Frontend.
const next = run(["../../node_modules/next/dist/bin/next", "dev", "--port", "3100"], "App/Frontend");
console.log("\n  Editor: http://localhost:3100/keystatic\n");

const stop = () => { content.kill(); next.kill(); process.exit(); };
process.on("SIGINT", stop);
next.on("exit", stop);
