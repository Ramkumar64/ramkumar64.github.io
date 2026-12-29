import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");

assert.match(html, /id="projectsGrid"/, "project grid mount point exists");
assert.match(html, /id="caseDialog"/, "case-study dialog exists");
assert.match(html, /id="contact"/, "contact section exists");
assert.match(css, /prefers-reduced-motion:reduce/, "reduced-motion support exists");
assert.match(css, /@media\(max-width:680px\)/, "mobile layout exists");
for (const project of ["Twiggy Genie", "Unipay", "Campaign Budget Optimization Agent", "Customer Support Intelligence Platform", "Crowd Surge Risk Prediction", "Real-Time Video & Audio Captioning", "PharmaCart", "Wine Prediction API"]) {
  assert.ok(js.includes(project), `project content includes ${project}`);
}
for (const asset of ["styles.css", "app.js", "favicon.svg"]) {
  assert.ok(existsSync(new URL(`../${asset}`, import.meta.url)), `${asset} exists`);
}
console.log("Portfolio content checks passed: structure, responsive styles, accessibility and 8 project records.");
