#!/usr/bin/env node

// Toolchain check: every JavaScript/TypeScript (Web) project must declare its
// runtime and package manager through mise. See common/dependencies.md.
//
// Usage: check-toolchain.mjs [working-directory]
// Exit codes: 0 = PASS (warnings allowed), 1 = FAIL, 2 = usage error.
// Prints one JSON object: { status, findings: [{ level, message }] }.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const workingDirectory = process.argv[2] ?? process.cwd();
const findings = [];
const fail = (message) => findings.push({ level: "FAIL", message });
const warn = (message) => findings.push({ level: "WARNING", message });

const packagePath = join(workingDirectory, "package.json");
if (!existsSync(packagePath)) {
  console.log(JSON.stringify({ status: "NOT_APPLICABLE", findings: [{ level: "INFO", message: "No package.json" }] }));
  process.exit(0);
}
const packageJson = JSON.parse(readFileSync(packagePath, "utf8"));

// 1. mise.toml must exist and pin node (and pnpm when pnpm is the package manager).
const misePath = ["mise.toml", ".mise.toml"].map((f) => join(workingDirectory, f)).find(existsSync);
const tools = {};
if (!misePath) {
  fail("mise.toml is missing. Declare runtime and package manager with mise (common/dependencies.md).");
} else {
  // Minimal TOML read: the [tools] table only, `name = "version"` lines.
  let inTools = false;
  for (const raw of readFileSync(misePath, "utf8").split("\n")) {
    const line = raw.replace(/\s+#.*$/, "").trim();
    if (!line || line.startsWith("#")) continue;
    const table = line.match(/^\[(.+)\]$/);
    if (table) {
      inTools = table[1].trim() === "tools";
      continue;
    }
    const entry = inTools && line.match(/^"?([^"=\s]+)"?\s*=\s*"([^"]*)"/);
    if (entry) tools[entry[1]] = entry[2];
  }
  if (!tools.node) fail("mise.toml [tools] must pin node.");
  for (const [name, version] of Object.entries(tools)) {
    if (["latest", "lts", "stable", ""].includes(version))
      fail(`mise.toml pins ${name} = "${version}"; use an explicit version.`);
  }
}

// 2. Package manager and lockfile must agree, and only one lockfile may exist.
const lockfiles = ["pnpm-lock.yaml", "package-lock.json", "yarn.lock", "bun.lock", "bun.lockb"].filter((f) =>
  existsSync(join(workingDirectory, f))
);
if (lockfiles.length > 1) fail(`Multiple lockfiles found (${lockfiles.join(", ")}); keep exactly one.`);

const usesPnpm = lockfiles.includes("pnpm-lock.yaml") || String(packageJson.packageManager ?? "").startsWith("pnpm");
if (misePath && usesPnpm) {
  if (!tools.pnpm) fail("pnpm project must pin pnpm in mise.toml [tools].");
  const declared = String(packageJson.packageManager ?? "").match(/^pnpm@(\d+\.\d+\.\d+)/)?.[1];
  if (declared && tools.pnpm && tools.pnpm !== declared) {
    fail(`mise.toml pnpm = "${tools.pnpm}" does not match package.json packageManager pnpm@${declared}.`);
  }
}

// 3. Workflows should install the toolchain through mise (WARNING: migrate, not block).
const workflowDir = join(workingDirectory, ".github", "workflows");
if (existsSync(workflowDir)) {
  for (const file of readdirSync(workflowDir).filter((f) => /\.ya?ml$/.test(f))) {
    const text = readFileSync(join(workflowDir, file), "utf8");
    if (/uses:\s*(actions\/setup-node|pnpm\/action-setup)@/.test(text)) {
      warn(
        `.github/workflows/${file} installs Node/pnpm directly; use jdx/mise-action so mise.toml stays the single source.`
      );
    }
  }
}

const status = findings.some((f) => f.level === "FAIL") ? "FAIL" : findings.length ? "WARNING" : "PASS";
console.log(JSON.stringify({ status, findings }, null, 2));
process.exit(status === "FAIL" ? 1 : 0);
