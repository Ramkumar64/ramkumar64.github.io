import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

for (const file of ["index.html", "styles.css", "app.js", "favicon.svg", "README.md"]) {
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
assert.ok(html.includes('id="lab"'), "Interactive policy lab section is required");
assert.ok(html.includes('data-lab-scenario="safe"') && html.includes('data-lab-scenario="allergen"') && html.includes('data-lab-scenario="budget"') && html.includes('data-lab-scenario="eta"') && html.includes('data-lab-scenario="unknown"'), "Policy lab scenarios are required");
assert.ok(js.includes("function evaluateOrderPolicy"), "Policy lab must run deterministic checks");
assert.ok(js.includes("Ingredient metadata") && js.includes("Allergen policy") && js.includes("Budget guard") && js.includes("Delivery window"), "Policy lab must expose its rule trace");
assert.ok(html.includes("contact-channel-icon") && html.includes("contact-icon-linkedin") && html.includes("contact-icon-github"), "Contact channel icons are required");
assert.ok(css.includes(".contact-channel-email") && css.includes(".contact-channel-text strong"), "High-contrast contact cards are required");
assert.ok(html.includes('href="#lab"'), "Policy lab must be reachable from navigation");
assert.ok(html.includes("styles.css?v=20261231-1") && html.includes("app.js?v=20261230-7"), "V4 assets must use fresh cache keys");


console.log("Portfolio checks passed: structure, project evidence, responsive rules, reduced motion and interactions.");

assert.ok(html.includes('theme-color" content="#f5f7fc"'), "Bright browser theme color is required");
assert.ok(html.includes("styles.css?v=20261231-1") && html.includes("app.js?v=20261230-7"), "Bright theme and guided-scroll assets must use fresh cache keys");
assert.ok(css.includes("--paper:#f5f7fc") && css.includes("--orange:#4f46e5"), "Bright cobalt visual system is required");
assert.ok(css.includes("filter:blur(9px)") && css.includes("translate3d(0,52px,0)"), "Reveal motion source is present");
assert.ok(css.includes("background:linear-gradient(145deg,rgba(20,32,51,.98)"), "Legacy theme rule remains available for overrides");

assert.ok(html.includes('id="flow"') && html.includes('data-flow-step="0"'), "Scroll-synced order walkthrough is required");
assert.ok(html.includes('data-chapter-link') && html.includes('id="chapterRailProgress"'), "Persistent chapter navigation is required");
assert.ok(html.includes('<a href="#flow">How it works</a>'), "Desktop navigation must include the guided flow section");
assert.ok(js.includes("function setFlowStep") && js.includes("function updateChapterRail"), "Guided scroll interactions must be initialized");
assert.ok(css.includes(".chapter-rail") && css.includes(".flow-stage") && css.includes("prefers-reduced-motion"), "Guided scroll styles and reduced-motion fallback are required");

assert.ok(html.includes("styles.css?v=20261231-1") && html.includes("app.js?v=20261230-7"), "Continuous-scroll asset versions are required");
assert.ok(!js.includes('button.scrollIntoView({behavior: reducedMotion ? "auto" : "smooth", block:"center"});'), "Selecting a walkthrough card must not force a scroll jump");
assert.ok(css.includes(".flow-step{\n  min-height:0;") && css.includes(".flow-stage{\n  position:relative;"), "Walkthrough must use compact steps and a non-sticky stage");
assert.ok(readme.includes("native and continuous"), "README must describe continuous non-pinned scrolling");

assert.ok(html.includes('id="nextChapterNudge"') && html.includes('id="nextChapterName"'), "Next chapter navigation is required");
assert.ok(js.includes("const nextChapterNudge") && js.includes("nextChapterNudge.href = nextLink.getAttribute"), "Next chapter cue must track the active section");
assert.ok(readme.includes("warm white surfaces") && readme.includes("Next chapter cue"), "README must describe the bright guided theme");
assert.ok(css.includes(".next-chapter-nudge") && css.includes("color-scheme:light"), "Bright theme and next-step navigation styles are required");
