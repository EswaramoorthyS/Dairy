#!/usr/bin/env node

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const requestedPath = process.argv[2];
if (requestedPath === "--help" || requestedPath === "-h") {
  console.log("Usage: npx create-hundred-bells-dairy [directory]");
  process.exit(0);
}

const projectDirectory = resolve(requestedPath ?? "hundred-bells-dairy");
if (existsSync(projectDirectory) && readdirSync(projectDirectory).length > 0) {
  console.error(`Cannot scaffold into a non-empty directory: ${projectDirectory}`);
  process.exit(1);
}

mkdirSync(projectDirectory, { recursive: true });

const packageDirectory = fileURLToPath(new URL("../", import.meta.url));
const excludedEntries = new Set(["bin", "dist", "node_modules", "package-lock.json"]);
for (const entry of readdirSync(packageDirectory)) {
  if (!excludedEntries.has(entry)) {
    cpSync(resolve(packageDirectory, entry), resolve(projectDirectory, entry), { recursive: true });
  }
}

const projectManifestPath = resolve(projectDirectory, "package.json");
const projectManifest = JSON.parse(readFileSync(projectManifestPath, "utf8"));
delete projectManifest.bin;
delete projectManifest.files;
projectManifest.name =
  basename(projectDirectory).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ||
  "hundred-bells-dairy";
writeFileSync(projectManifestPath, `${JSON.stringify(projectManifest, null, 2)}\n`);

console.log(`Created ${projectDirectory}`);
console.log("Next steps: cd into the directory, run npm install, then npm run dev.");
