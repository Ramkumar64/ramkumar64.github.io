import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

for (const file of ["index.html", "styles.css", "app.js", "favicon.svg", "README.md"]) {
  assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), `Missing ${file}`);
}
for (const id of ["work", "lab", "flow", "capabilities", "journey", "contact", "projectsGrid", "caseDialog", "heroCanvas", "certificates"]) {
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
assert.ok(js.includes("requestAnimationFrame"), "Animation scheduling is required");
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

assert.ok(html.includes("styles.css?v=20270101-1") && html.includes("app.js?v=20270101-1"), "Current cache-busted assets are required");
assert.ok(html.includes('theme-color" content="#f5f7fc"'), "Bright browser theme color is required");
assert.ok(css.includes("--paper:#f5f7fc") && css.includes("--orange:#4f46e5"), "Bright cobalt visual system is required");
assert.ok(!html.includes('class="chapter-rail"'), "Large side chapter rail must be removed");
assert.ok(html.includes('id="nextChapterNudge"') && html.includes('id="nextChapterName"'), "Next chapter navigation is required");
assert.ok(js.includes("function updateNextChapter") && js.includes("nextChapterNudge.href = next.href"), "Next chapter cue must track the active section");
assert.ok(html.includes('id="certificateTrack"') && html.includes('id="certificatePrev"') && html.includes('id="certificateNext"'), "Swipeable certificate gallery controls are required");
assert.ok(js.includes('title: "Spring REST"') && js.includes('title: "Spring 5 Basics with Spring Boot"') && js.includes('title: "Spring Data JPA with Boot"') && js.includes('title: "Fundamentals of Deep Learning"') && js.includes('title: "Getting Started with AI on Jetson Nano"'), "All five certificate entries are required");
assert.ok(js.includes("async function renderCertificates") && js.includes('method: "HEAD"') && js.includes("certificateTrack.scrollBy") && js.includes('event.key === "ArrowRight"'), "Certificate rendering must wait for its assets and support keyboard navigation");
assert.ok(css.includes(".certificate-track") && css.includes("scroll-snap-type:x mandatory") && css.includes("touch-action:pan-x pan-y"), "Certificate gallery must support touch swipe and scroll snapping");
assert.ok(css.includes("scroll-behavior:smooth") && css.includes("transition:opacity .68s"), "Smooth native scrolling and soft section transitions are required");
assert.ok(readme.includes("large side chapter panel has been removed") && readme.includes("horizontal snap gallery"), "README must document the navigation and certificates gallery");
console.log("Portfolio checks passed: content, bright theme, native scroll, navigation and certificate gallery.");
