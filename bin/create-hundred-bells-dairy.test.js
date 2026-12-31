import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const generator = resolve("bin/create-hundred-bells-dairy.js");

describe("create-hundred-bells-dairy", () => {
  it("scaffolds a clean website project in the requested directory", () => {
    const temporaryDirectory = mkdtempSync(join(tmpdir(), "hundred-bells-dairy-"));
    const projectDirectory = join(temporaryDirectory, "sample site");

    try {
      execFileSync(process.execPath, [generator, projectDirectory], { stdio: "pipe" });

      const manifest = JSON.parse(readFileSync(join(projectDirectory, "package.json"), "utf8"));
      expect(manifest.name).toBe("sample-site");
      expect(manifest.bin).toBeUndefined();
      expect(manifest.files).toBeUndefined();
      expect(readdirSync(projectDirectory)).toContain("src");
      expect(readdirSync(projectDirectory)).not.toContain("bin");
      expect(readdirSync(projectDirectory)).not.toContain("package-lock.json");
    } finally {
      rmSync(temporaryDirectory, { recursive: true, force: true });
    }
  });

  it("prints usage for --help", () => {
    const output = execFileSync(process.execPath, [generator, "--help"], { encoding: "utf8" });
    expect(output).toContain("Usage: npx create-hundred-bells-dairy [directory]");
  });

  it("does not overwrite a non-empty target directory", () => {
    const temporaryDirectory = mkdtempSync(join(tmpdir(), "hundred-bells-dairy-"));
    const projectDirectory = join(temporaryDirectory, "existing");
    const existingFile = join(projectDirectory, "keep.txt");
    mkdirSync(projectDirectory);
    writeFileSync(existingFile, "keep");

    try {
      expect(() =>
        execFileSync(process.execPath, [generator, projectDirectory], { stdio: "ignore" }),
      ).toThrow();
      expect(readFileSync(existingFile, "utf8")).toBe("keep");
    } finally {
      rmSync(temporaryDirectory, { recursive: true, force: true });
    }
  });
});
