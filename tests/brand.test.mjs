// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const pages = { "index.html": read("index.html"), "model.html": read("model.html") };
const footer = (html) => html.match(/<footer>([\s\S]*?)<\/footer>/)[1];

test("both pages name Solarity AI as author and carry the brand footer", () => {
  for (const [f, html] of Object.entries(pages)) {
    assert.match(html, /<meta name="author" content="Solarity AI">/, f);
    const foot = footer(html);
    // the brand lines sit on their own row, apart from the data credits
    assert.match(foot, /<div class="fbrand">\s*<span>Made by/, `${f}: brand row`);
    assert.match(foot, /<a href="https:\/\/solarityai\.com">Solarity AI<\/a>™/, `${f}: brand link with ™`);
    assert.match(foot, /© 2026 Solarity AI LLC\./, `${f}: copyright`);
    // the site deploys no LICENSE file, so the link must be absolute
    assert.match(foot, /href="https:\/\/github\.com\/Solarity-AI\/llm-iq-leaderboard\/blob\/main\/LICENSE"/, `${f}: license link`);
  }
});

test("the board's JSON-LD names Solarity AI LLC as publisher", () => {
  const ld = JSON.parse(pages["index.html"].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual([ld.publisher["@type"], ld.publisher.name, ld.publisher.url], ["Organization", "Solarity AI LLC", "https://solarityai.com"]);
});

test("llms.txt at the site root names the publisher", () => {
  assert.match(read("llms.txt"), /^Publisher: Solarity AI LLC \(https:\/\/solarityai\.com\)$/m);
});

test("README, AGENTS.md, CITATION.cff and package.json carry the attribution", () => {
  const readme = read("README.md").split("\n");
  assert.match(readme.slice(0, 10).join("\n"), /<img src="docs\/assets\/solarity-ai-logo\.png" alt="Solarity AI"/);
  assert.match(readme.slice(-10).join("\n"), /Solarity AI LLC/);
  assert.match(read("AGENTS.md").split("\n")[0], /by Solarity AI/);
  assert.match(read("CITATION.cff"), /name: "Solarity AI LLC"/);
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.author.name, "Solarity AI LLC");
  assert.ok(pkg.homepage);
  for (const f of ["docs/assets/solarity-ai-logo.png", "docs/assets/solarity-ai-mark.png", "docs/assets/social-preview.png", "TRADEMARKS.md"]) {
    assert.ok(existsSync(new URL(`../${f}`, import.meta.url)), f);
  }
});

const registered = new RegExp("Solarity AI\u00AE"); // ® is for registered marks only

test("every owned source file has an SPDX copyright line; no ® next to the brand", () => {
  const files = execFileSync("git", ["ls-files"], { cwd: new URL("..", import.meta.url), encoding: "utf8" }).split("\n")
    .filter((f) => /\.(m?js|css|html)$/.test(f) && f !== "data.js");
  assert.ok(files.length > 20, "lists the source files");
  for (const f of files) assert.match(read(f), /SPDX-FileCopyrightText: \d{4} Solarity AI LLC/, f);
  for (const f of [...files, "README.md", "AGENTS.md", "llms.txt", "TRADEMARKS.md"]) assert.doesNotMatch(read(f), registered, f);
});
