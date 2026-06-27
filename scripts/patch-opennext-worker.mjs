import { existsSync, readFileSync, writeFileSync } from "node:fs";

const files = [
  ".open-next/worker.js",
  ".open-next/server-functions/default/handler.mjs",
];

const from = "function setNextjsServerWorkingDirectory(){process.chdir(\"\")}";
const to = "function setNextjsServerWorkingDirectory(){try{process.chdir(\".\")}catch{}}";

for (const file of files) {
  if (!existsSync(file)) {
    continue;
  }
  const source = readFileSync(file, "utf8");
  const patched = source.includes(from) ? source.split(from).join(to) : source;
  writeFileSync(file, patched);
}
