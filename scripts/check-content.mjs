import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");

for (const file of ["index.html", "styles.css", "app.js", "favicon.svg"]) {
  assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), `Missing ${file}`);
}
for (const id of ["work", "capabilities", "journey", "contact", "projectsGrid", "caseDialog", "heroCanvas"]) {
  assert.ok(html.includes(`id="${id}"`), `Missing page anchor or interaction target: ${id}`);
}
for (const project of ["Twiggy Genie", "Unipay", "Customer Support Intelligence", "Crowd Surge Risk Prediction"]) {
  assert.ok(js.includes(project), `Missing featured project: ${project}`);
}
for (const key of ["checkOrder", "process_transaction", "ByteTrackLite", "TF-IDF", "MCP"]) {
  assert.ok(js.includes(key), `Missing technical detail: ${key}`);
}
assert.ok(css.includes("prefers-reduced-motion"), "Reduced-motion support is required");
assert.ok(css.includes("@media(max-width:760px)"), "Mobile responsive layout is required");
assert.ok(js.includes("IntersectionObserver"), "Scroll reveal observer is required");
assert.ok(js.includes("requestAnimationFrame"), "Canvas animation loop is required");
assert.ok(js.includes("aria-pressed"), "Project filters must expose their state");
assert.ok(html.includes('data-filter="backend"'), "Backend systems filter is required");
assert.ok(js.includes('category: ["ai", "backend"]'), "Twiggy Genie must appear in both Applied AI and Backend filters");
assert.ok(js.includes('category: ["product", "backend"]'), "Unipay must appear in both Product engineering and Backend filters");
assert.ok(html.includes("ramaravind21135@gmail.com"), "Contact email missing");

console.log("Portfolio checks passed: structure, project evidence, responsive rules, reduced motion and interactions.");
