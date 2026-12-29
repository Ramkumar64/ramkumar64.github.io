const projects = [
  {
    id:"twiggy-genie", number:"01", title:"Twiggy Genie", eyebrow:"AGENTIC COMMERCE · MCP", category:"AI systems", visual:"agent", featured:true,
    summary:"A food-ordering agent where language models interpret intent, while deterministic policy and database transactions decide what is allowed.",
    story:"Twiggy Genie connects a browser-based agent and external MCP-capable assistants to one commerce backend. The interesting engineering problem is not getting a model to call tools; it is making sure a model cannot bypass user constraints or silently authorize a purchase.",
    problem:"Natural-language interfaces are flexible, but food restrictions, budgets, availability and purchase confirmation must remain enforceable even when an assistant misunderstands a request or receives hostile input.",
    architecture:["Browser Genie streams tool activity through a server-side agent route.","External assistants connect through an authenticated Streamable HTTP MCP endpoint.","Both interfaces reuse shared catalog and order services.","A deterministic order contract checks the complete cart before add, preview and placement.","PostgreSQL validates the fresh confirmation and creates the order atomically."],
    decisions:["The model can discover, inspect menus, update a cart and request a preview; it is not given a model-callable place-order tool.","Saved and requested diet rules are combined conservatively; allergens are unioned and unknown food metadata fails closed.","MCP bearer values are random, stored only as SHA-256 hashes, and checked for expiry and revocation.","A short-lived, single-use confirmation is bound to the user, cart version, price, rules, profile, delivery location and ETA.","Restaurant descriptions are excluded from model-facing data to reduce prompt-injection exposure."],
    verification:["68 deterministic tests passed for the documented application-code release.","Production MCP smoke testing exercised all eight required tools, the order lifecycle and cross-user isolation.","GitHub Actions, lint and production build passed for the recorded release."],
    limits:["The official 25–40 intent LLM evaluation has not yet been run; no agent-evaluation score is claimed.","ETA is a straight-line-distance heuristic, not live traffic routing.","Order progression is a deterministic simulator, not a courier integration."],
    stack:["Next.js","React","TypeScript","Supabase","PostgreSQL","MCP","Zod","OpenAI API","SSE"],
    repo:"https://github.com/Ramkumar64/Twiggy-genie", live:"https://twiggy-food-agent.vercel.app", metric:"8 / 8", metricLabel:"MCP tools exercised in production smoke test"
  },
  {
    id:"unipay", number:"02", title:"Unipay", eyebrow:"FINTECH SIMULATION · TRANSACTION SYSTEMS", category:"Backend", visual:"ledger", featured:true,
    summary:"A multi-currency wallet and payment simulation built around atomic PostgreSQL operations, idempotency and an auditable ledger.",
    story:"Unipay explores backend guarantees that matter when balances can change concurrently. Rather than trusting a sequence of frontend checks, financial mutations are centralized in a PostgreSQL RPC and executed inside a transaction.",
    problem:"Concurrent requests, retries and partial failures can produce duplicate transfers or inconsistent balances unless the write path has an explicit consistency and authorization model.",
    architecture:["React and TanStack routes collect wallet and transfer operations.","Supabase Auth establishes the user identity and session.","A service layer invokes the process_transaction PostgreSQL RPC.","The RPC locks affected wallet rows and validates PIN, limits, recipient and idempotency.","Wallet mutations and append-only debit/credit ledger entries commit atomically."],
    decisions:["Use PostgreSQL row-level locking with FOR UPDATE to serialize conflicting wallet updates.","Require an idempotency key so retried requests do not create duplicate successful transfers.","Keep authorization, PIN attempt lockout and transaction limits in the database write path.","Record ledger entries alongside balance changes for an auditable transaction history.","Apply Row-Level Security so users only see transactions where they are sender or receiver."],
    verification:["Repository documents negative-balance prevention, transaction caps, daily limits and PIN lockout.","The central process_transaction RPC is the single mutation path for send, deposit and withdrawal."],
    limits:["Deposits, withdrawals and exchange rates are simulated.","The project does not connect to real banks, payment gateways or an external FX provider."],
    stack:["React","TypeScript","TanStack Start","PostgreSQL","Supabase Auth","RLS","SQL"],
    repo:"https://github.com/Ramkumar64/Unipay", metric:"ACID", metricLabel:"Atomic transaction write path"
  },
  {
    id:"campaign-agent", number:"03", title:"Campaign Budget Optimization Agent", eyebrow:"DECISION INTELLIGENCE · HACKATHON", category:"Decision systems", visual:"decision", featured:true,
    summary:"An evidence-driven decision engine that evaluates campaign performance, eligibility, spending rules and business objectives before allocating budget.",
    story:"The system processes scored campaign requests against historical delivery and outcome evidence. Its job is to produce explainable recommendations — not simply rank ads by clicks or spend the entire budget regardless of evidence.",
    problem:"Campaign allocation is constrained by audience and placement eligibility, approval terms, reservations, reporting cutoffs and secondary business metrics. A recommendation is useful when every decision can be traced to evidence available at decision time.",
    architecture:["Load each request and its client brief.","Retrieve time-bounded evidence from SQLite campaign databases.","Calculate performance metrics and compare eligible ads within the requested scope.","Resolve funding limits, signed approvals and reservation constraints.","Apply the selected allocation objective and emit structured decisions with evidence references.","Validate output rows and JSON contract fields."],
    decisions:["Separate data retrieval, eligibility, financial limits, metric calculation, allocation and rationale generation into modules.","Support cost-per-outcome, net-value and maximum-confirmed-outcomes objectives.","Treat reporting cutoffs as an evidence boundary to prevent future data leaking into past decisions.","Leave budget unallocated when eligibility, authorization or performance evidence is insufficient.","Keep historical performance as evidence, never as a guarantee of future results."],
    verification:["500 scored requests across 30 client campaigns.","13 / 13 automated tests passed in the documented evaluation run.","500 / 500 evaluator checks passed; 37 / 37 sample regression cases matched.","Zero CSV/JSON validation errors in the recorded run."],
    limits:["The input is a supplied synthetic marketing dataset.","Evaluation checks the decision contract and supplied evidence; it does not prove future campaign outcomes or causal lift."],
    stack:["Python","SQLite","SQL","CSV / JSON","unittest","Git"],
    repo:"https://github.com/Ramkumar64/campaign-budget-optimization-agent", metric:"500 / 500", metricLabel:"Evaluator checks passed in documented run"
  },
  {
    id:"customer-support", number:"04", title:"Customer Support Intelligence Platform", eyebrow:"LLM WORKFLOWS · RETRIEVAL · DECISION SUPPORT", category:"AI systems", visual:"support", featured:true,
    summary:"Two support workflows combine local knowledge retrieval and language reasoning with deterministic account-health calculations.",
    story:"The platform supports ticket triage and Technical Account Manager account-health analysis. Retrieval and business metrics stay grounded in local data; the model is used for classification and language generation where it adds value.",
    problem:"Support teams need consistent ticket routing and useful account summaries, but raw LLM outputs can misclassify urgency or invent business metrics when customer data is incomplete or contradictory.",
    architecture:["Load synthetic ticket, account and knowledge-base data.","Classify ticket category and urgency with Gemini using constrained output.","Retrieve relevant knowledge-base documents locally using TF-IDF and cosine similarity.","Route the ticket and prepare a grounded first-response draft.","Calculate account metrics and risk signals deterministically before generating a TAM-oriented executive brief."],
    decisions:["Use local retrieval rather than sending the entire knowledge base to the model.","Validate model output against allowed category and urgency values.","Calculate ticket counts, seat utilisation, renewal timing and satisfaction metrics in Python.","Preserve missing or contradictory source values instead of guessing.","Design evaluation cases for ambiguous tickets and conflicting account signals."],
    verification:["The repository contains 500 synthetic tickets and 50 synthetic customer accounts.","The deterministic/adversarial evaluation covers 14 cases across triage and account-health calculations.","The executive-brief smoke check passed when Gemini API quota was available; it is separate from deterministic tests."],
    limits:["Datasets are synthetic, not production customer records.","The LLM workflow requires Gemini API access and can be affected by quota or service availability.","The knowledge-base retriever is lightweight TF-IDF, not a production vector database."],
    stack:["Python","Gemini API","scikit-learn","TF-IDF","Cosine similarity","Streamlit"],
    repo:"https://github.com/Ramkumar64/Customer-Support-Intelligence-Platform", metric:"500 + 50", metricLabel:"Synthetic tickets and account records"
  },
  {
    id:"crowd-surge", number:"05", title:"Crowd Surge Risk Prediction", eyebrow:"COMPUTER VISION · TEMPORAL MODELLING", category:"Computer vision", visual:"vision",
    summary:"A research prototype combining person detection, tracking, motion features and temporal models to estimate crowd-surge risk from video.",
    story:"The pipeline combines frame-level perception with window-level temporal context. It distinguishes activity classification from binary surge prediction and adds smoothing and consecutive-window gating to reduce alerts based on a single noisy window.",
    problem:"Crowd behaviour unfolds over time. A frame-level person count alone cannot represent motion, density changes, directionality or the evolution of activity across a sequence.",
    architecture:["YOLOv8 detects people in video frames.","ByteTrackLite maintains track continuity; DeepSORT is an optional alternative.","Feature extraction calculates density, occupancy, speed, direction entropy, pairwise distance and spatial distributions.","ResNet18 embeddings and motion magnitude feed a 32-frame temporal GRU activity classifier.","A separate MLP predicts binary surge risk, followed by thresholding, optional EMA smoothing and two-window gating."],
    decisions:["Keep five-class crowd activity prediction distinct from binary surge-risk prediction.","Use temporal windows and adjacent-window delta features rather than relying on isolated frames.","Use configurable thresholds, probability smoothing and consecutive-positive gating.","Export annotated video, per-frame tracks and window-level CSV/JSONL for inspection."],
    verification:["Repository contains end-to-end video/camera inference, temporal training alternatives and evaluation-threshold scripts.","The README documents video-level splitting and the risk of leakage in class-balanced random-window splits."],
    limits:["Research prototype, not a validated life-safety or emergency-response system.","Source videos and trained weights are not included; reproduction requires supplying those artifacts.","Some dataset-preparation scripts retain machine-specific paths; results need independent held-out validation."],
    stack:["Python","PyTorch","YOLOv8","OpenCV","ByteTrackLite","ResNet18","BiGRU","MLP"],
    repo:"https://github.com/Ramkumar64/crowd-surge-risk-prediction", metric:"32 frames", metricLabel:"Temporal activity window"
  },
  {
    id:"video-captioning", number:"06", title:"Real-Time Video & Audio Captioning", eyebrow:"MULTIMODAL AI · VISION + SPEECH", category:"Research", visual:"multimodal",
    summary:"A webcam prototype that pairs visual scene captions with speech transcription and includes image-captioning model experiments.",
    story:"The live loop captures webcam frames, generates visual descriptions using a BLIP-based helper, and periodically captures audio for Whisper transcription. A separate training script experiments with a vision-language captioner and GAN components.",
    problem:"A video stream carries more than pixels: scene context and spoken audio can provide complementary information about what is happening.",
    architecture:["Capture webcam frames with OpenCV.","Generate visual captions using a loaded BLIP model.","Capture short audio segments through sounddevice and apply a silence threshold.","Transcribe speech with Whisper at a fixed interval.","Combine the latest visual caption and speech transcript into an on-screen caption and timestamped log."],
    decisions:["Keep visual captioning and audio transcription as separate inference paths, then combine their outputs.","Skip transcription on low-energy audio segments to avoid unnecessary model calls.","Use a pretrained vision-language model for caption generation and a separate experimental GAN training path."],
    verification:["The checked-in webcam script uses OpenCV, BLIP helper functions, Whisper, sounddevice and librosa.","The repository includes Flickr8K dataset preparation and generator/discriminator training code."],
    limits:["Experimental prototype, not a production streaming service.","Latency and caption quality depend on hardware, model checkpoints and source conditions."],
    stack:["Python","PyTorch","BLIP","Whisper","OpenCV","Transformers","sounddevice","librosa"],
    repo:"https://github.com/Ramkumar64/Real-time-video-captioning"
  },
  {
    id:"pharmacart", number:"07", title:"PharmaCart", eyebrow:"COMMERCE APPLICATION · FRONTEND ARCHITECTURE", category:"Full stack", visual:"commerce",
    summary:"A pharmacy storefront experience with product discovery, authentication, cart, checkout and order-management flows.",
    story:"The public repository contains a React application organised around separate authentication, product, cart and order contexts, with routed customer journeys from browsing through checkout and order history.",
    problem:"Commerce interfaces need consistent product, cart and order state across multiple routes, while keeping account flows and checkout interactions understandable.",
    architecture:["React Router maps storefront, authentication, product, cart, checkout and order routes.","Auth, product, cart and order contexts own separate areas of application state.","Reusable product cards, category filters, search and pagination support catalogue discovery.","Checkout, order success, order list and order-detail routes complete the customer journey."],
    decisions:["Separate domain state into dedicated React contexts rather than one monolithic page component.","Use reusable UI primitives for consistent form, dialog and notification behaviour.","Keep product browsing, cart state and order journeys as distinct route-level experiences."],
    verification:["The public repository contains React/TypeScript source, route components and separate context providers.","The checked-in source snapshot is primarily the frontend application."],
    limits:["The public source snapshot does not contain a complete standalone backend implementation.","The README's proposed API architecture is not proof of deployed payment or fulfilment integrations."],
    stack:["React","TypeScript","Vite","React Router","Context API","Tailwind CSS"],
    repo:"https://github.com/Ramkumar64/pharmacy-ecommerce"
  },
  {
    id:"wine-api", number:"08", title:"Wine Prediction API", eyebrow:"APPLIED ML · INFERENCE API", category:"Research", visual:"model",
    summary:"A small Flask inference API that validates thirteen wine-chemistry features, scales the input and returns a model prediction.",
    story:"The API exposes a prediction route. It checks the required feature set, preserves the expected column order, applies a saved scaler and passes the transformed feature vector to a serialized classifier.",
    problem:"A trained model is not useful to an application until its preprocessing assumptions and input contract are explicit at inference time.",
    architecture:["Accept JSON on the prediction endpoint.","Validate all thirteen expected numeric feature keys.","Construct the input vector in the model's expected feature order.","Apply the saved scaler and invoke the classifier.","Return the predicted class or a structured validation/inference error."],
    decisions:["Define an explicit feature contract before invoking the model.","Return HTTP 400 for missing inputs and a controlled error for inference failures.","Keep scaling and model inference in the API layer rather than requiring clients to reproduce preprocessing."],
    verification:["The tracked Flask source defines a /predict endpoint and a thirteen-feature input schema."],
    limits:["The repository snapshot does not include the serialized model and scaler artifacts referenced by app.py, so a fresh clone is not self-contained."],
    stack:["Python","Flask","NumPy","scikit-learn","joblib"],
    repo:"https://github.com/Ramkumar64/wine-prediction"
  }
];

const categoryOrder = ["All", "AI systems", "Backend", "Computer vision", "Decision systems", "Full stack", "Research"];
const art = {
  agent:["USER","MCP","POLICY","DB"], ledger:["AUTH","RPC","LOCK","LEDGER"], decision:["EVIDENCE","ELIGIBILITY","ALLOCATE","VALIDATE"],
  support:["TICKET","RETRIEVE","RULES","GENAI"], vision:["VIDEO","YOLO","TRACK","TEMPORAL"], multimodal:["FRAME","BLIP","WHISPER","TEXT"],
  commerce:["ROUTES","CONTEXT","CART","ORDERS"], model:["JSON","VALIDATE","SCALE","PREDICT"]
};
const $ = (selector, root=document) => root.querySelector(selector);
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));

function projectCard(project, index) {
  const chips = art[project.visual] || art.agent;
  return `<article class="project-card" style="animation-delay:${index * 45}ms">
    <div class="project-art"><span class="art-number">${project.number} / ${escapeHTML(project.category.toUpperCase())}</span><div class="art-flow">${chips.map((chip, i) => `<span class="art-chip ${i === 1 ? "blue" : i === 2 ? "dim" : ""}">${chip}</span>${i < chips.length - 1 ? '<span class="art-arrow">→</span>' : ""}`).join("")}</div></div>
    <div class="project-content"><div class="project-meta"><b>${escapeHTML(project.eyebrow)}</b><span>CASE STUDY ${project.number}</span></div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.summary)}</p>
    ${project.metric ? `<div class="project-evidence"><strong>${escapeHTML(project.metric)}</strong><span>${escapeHTML(project.metricLabel)}</span></div>` : ""}
    <div class="project-tags">${project.stack.slice(0, 5).map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div></div>
    <button class="project-open" type="button" data-project="${project.id}"><span>Explore engineering case study</span><span>↗</span></button></article>`;
}
function renderProjects(filter = "All") {
  const selected = filter === "All" ? projects : projects.filter(project => project.category === filter);
  $("#projectsGrid").innerHTML = selected.map(projectCard).join("");
  $("#resultCount").textContent = `${String(selected.length).padStart(2, "0")} PROJECT${selected.length === 1 ? "" : "S"}`;
  $("#projectsGrid").querySelectorAll("[data-project]").forEach(button => button.addEventListener("click", () => openCaseStudy(button.dataset.project)));
}
function listBlock(title, items) {
  return `<section class="dialog-block"><h3>${title}</h3><ul>${items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul></section>`;
}
function openCaseStudy(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  $("#caseBody").innerHTML = `<div class="dialog-eyebrow">ENGINEERING CASE STUDY / ${project.number} · ${escapeHTML(project.eyebrow)}</div>
    <h2 id="caseTitle">${escapeHTML(project.title)}</h2><p class="dialog-summary">${escapeHTML(project.story)}</p>
    <section class="dialog-block"><h3>01 / Problem space</h3><p>${escapeHTML(project.problem)}</p></section>
    ${listBlock("02 / System architecture", project.architecture)}
    ${listBlock("03 / Engineering decisions", project.decisions)}
    ${listBlock("04 / Verification evidence", project.verification)}
    ${listBlock("05 / Boundaries & limitations", project.limits)}
    <section class="dialog-block"><h3>Technology footprint</h3><div class="project-tags">${project.stack.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div></section>
    <div class="dialog-links"><a href="${project.repo}" target="_blank" rel="noreferrer">Open source repository ↗</a>${project.live ? `<a href="${project.live}" target="_blank" rel="noreferrer">Open live application ↗</a>` : ""}</div>`;
  $("#caseDialog").showModal();
}

$("#projectFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  $("#projectFilters").querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProjects(button.dataset.filter);
});
$("#caseDialog").addEventListener("click", event => {
  if (event.target === $("#caseDialog")) $("#caseDialog").close();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("#caseDialog").open) $("#caseDialog").close();
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
}

const topbar = $("#topbar");
function updateScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  $("#readingProgress").style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
  topbar.classList.toggle("scrolled", window.scrollY > 24);
}
window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  $("#themeToggle").setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  $("meta[name='theme-color']").content = light ? "#eef2ed" : "#080d12";
});
$("#menuToggle").addEventListener("click", () => {
  const isOpen = $("#navLinks").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(isOpen));
  $("#menuToggle").setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
  $("#navLinks").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
}));

$("#terminalForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#terminalInput");
  const output = $("#terminalOutput");
  const command = input.value.trim().toLowerCase();
  input.value = "";
  const commands = {
    help: "Commands: about · projects · stack · contact · clear",
    about: "I build backend systems, applied AI workflows and computer-vision prototypes.",
    projects: "Eight case studies are available below. Use the project filters to explore them.",
    stack: "Python · TypeScript · React · Node.js · PostgreSQL · PyTorch · MCP · Docker",
    contact: "Email: ramaravind21135@gmail.com"
  };
  output.textContent = command === "clear" ? "Console cleared. Type help to see commands." : (commands[command] || "Command not found. Type help for available commands.");
});

$("#year").textContent = new Date().getFullYear();
renderProjects();
