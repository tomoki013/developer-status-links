import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import test from "node:test";

const markup = fs.readFileSync("index.html", "utf8");
test("html", () => {
  assert.match(markup, /<!doctype html>/i);
  assert.match(markup, /<title>[^<]+<\/title>/i);
});

test("built entrypoint references the generated bundle", () => {
  const output = fs.readFileSync("dist/index.html", "utf8");
  const file = output.match(/<script[^>]+src="[^"]*\/assets\/([^"/]+\.js)"/);
  assert.ok(file, "Vite entry missing");
  assert.ok(fs.statSync("dist/assets/" + file[1]).size > 0);
});
