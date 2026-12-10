import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const source = join(process.cwd(), "App", "Frontend", "public");
const destination = join(process.cwd(), "App", "Frontend", "dist", "client");

if (!existsSync(join(process.cwd(), "App", "Frontend", "dist", "server", "index.js"))) {
  throw new Error("Vinext Worker output is missing: App/Frontend/dist/server/index.js");
}
mkdirSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true, force: true });
