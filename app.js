const featuredProjects = [
  {
    id: "twiggy-genie",
    number: "01",
    title: "Twiggy Genie",
    category: ["ai", "backend"],
    categoryLabel: "APPLIED AI / AGENTIC COMMERCE",
    summary: "An AI food-ordering experience with one important rule: the model can help decide what you want, but code decides what can actually be ordered.",
    tags: ["Next.js", "TypeScript", "MCP", "Supabase", "PostgreSQL"],
    intro: "Twiggy Genie connects a browser-based AI agent and external MCP-capable assistants to a shared food-commerce backend. The hard part is not getting a model to call tools — it is ensuring that a model cannot quietly bypass a user's restrictions or purchase something without clear approval.",
    challenge: "Natural-language interfaces are flexible. Food restrictions, allergens, budgets, availability and purchase confirmation must not be. Those rules need to hold even when a model misunderstands a request or encounters hostile content.",
    build: [
      "Built a browser agent that streams its tool activity and keeps the cart visible while the conversation progresses.",
      "Exposed the same commerce services through an authenticated Streamable HTTP MCP server for external assistants.",
      "Implemented the order lifecycle: restaurant discovery, menus, cart updates, preview, placement, tracking and cancellation.",
      "Kept the order contract shared between the web agent and MCP interface so both paths enforce the same rules."
    ],
    decisions: [
      "A single deterministic checkOrder(user, cart, rules) function checks diet, allergens, budget and ETA at important transitions.",
      "The model can search, inspect menus, update a cart and request a preview; final placement requires a separate, explicit confirmation path.",
      "MCP bearer tokens are random and stored as SHA-256 hashes, with expiry and revocation checks.",
      "A short-lived, single-use confirmation is bound to the user, cart version, price, rules, profile, delivery location and ETA.",
      "Restaurant descriptions are excluded from model-facing data to reduce prompt-injection exposure."
    ],
    proof: [
      "68 deterministic application tests passed in the documented test run.",
      "Production MCP smoke testing exercised all 8 required tools, the order lifecycle and cross-user isolation.",
      "GitHub Actions, lint and production build passed for the recorded release."
    ],
    limits: [
      "The official 25–40 intent LLM evaluation has not been run; no agent-evaluation score is claimed.",
      "ETA uses a straight-line-distance heuristic, not live traffic routing.",
      "Order progression is simulated; it is not connected to a courier network."
    ],
    repo: "https://github.com/Ramkumar64/Twiggy-genie"
  },
  {
    id: "unipay",
    number: "02",
    title: "Unipay",
    category: ["product", "backend"],
    categoryLabel: "BACKEND ENGINEERING / FINTECH SIMULATION",
    summary: "A multi-currency wallet simulation built around atomic database transactions, idempotent transfers and an auditable ledger.",
    tags: ["React", "TypeScript", "PostgreSQL", "Supabase", "SQL"],
    intro: "Unipay explores the backend guarantees that matter when balances can change concurrently. Instead of trusting a chain of frontend checks, the core transaction logic lives in a PostgreSQL function and runs inside a database transaction.",
    challenge: "Retries, concurrent requests and partial failures can create duplicate transfers or inconsistent balances unless the write path has a clear consistency and authorization model.",
    build: [
      "Built wallet and transfer flows for a simulated multi-currency product covering USD, INR, EUR and GBP.",
      "Centralized the send, deposit and withdrawal mutation path in a PostgreSQL RPC named process_transaction.",
      "Recorded debit and credit ledger entries alongside wallet changes so the transaction history can be inspected."
    ],
    decisions: [
      "Use PostgreSQL row-level locking with FOR UPDATE to serialize conflicting wallet updates.",
      "Require an idempotency key so retried requests do not create duplicate successful transfers.",
      "Keep PIN checks, attempt lockout, daily limits and transaction limits in the database write path.",
      "Apply Row-Level Security so users can only access transactions where they are the sender or receiver.",
      "Commit wallet changes and ledger entries atomically."
    ],
    proof: [
      "The process_transaction RPC is the central write path for send, deposit and withdrawal operations.",
      "The repository documents negative-balance prevention, transaction caps, daily limits and PIN lockout."
    ],
    limits: [
      "Deposits, withdrawals and exchange rates are simulated.",
      "The project is not connected to real banks, payment gateways or an external FX provider."
    ],
    repo: "https://github.com/Ramkumar64/Unipay"
  },
  {
    id: "customer-support",
    number: "03",
    title: "Customer Support Intelligence",
    category: "ai",
    categoryLabel: "APPLIED AI / SUPPORT WORKFLOWS",
    summary: "Two focused AI workflows combine ticket triage, local knowledge retrieval and deterministic account-health analysis.",
    tags: ["Python", "Gemini API", "scikit-learn", "TF-IDF", "Streamlit"],
    intro: "The platform explores two practical support workflows: classifying incoming tickets and preparing a Technical Account Manager view of account health. The model helps with language and classification; important business metrics are calculated from the data.",
    challenge: "Support teams need useful summaries and consistent routing. A language model alone can misclassify urgency or invent account metrics when data is incomplete or contradictory.",
    build: [
      "Created two AI agents: one for support-ticket triage and one for account-health analysis.",
      "Used Gemini with constrained structured output for ticket category, urgency and response drafting.",
      "Retrieved relevant knowledge-base content locally using TF-IDF and cosine similarity.",
      "Calculated account metrics and risk signals deterministically before generating a TAM-oriented brief."
    ],
    decisions: [
      "Keep retrieval local instead of sending the entire knowledge base to the model.",
      "Validate generated category and urgency against allowed values.",
      "Calculate ticket counts, seat utilisation, renewal timing and satisfaction metrics in Python.",
      "Preserve missing or contradictory source values instead of guessing."
    ],
    proof: [
      "The repository includes 500 synthetic support tickets and 50 synthetic customer accounts.",
      "A deterministic and adversarial evaluation set covers 14 cases across triage and account-health calculations."
    ],
    limits: [
      "The data is synthetic, not production customer information.",
      "The LLM workflow needs Gemini API access and can be affected by service quotas.",
      "The knowledge-base retriever is lightweight TF-IDF, not a production vector database."
    ],
    repo: "https://github.com/Ramkumar64/Customer-Support-Intelligence-Platform"
  },
  {
    id: "crowd-surge",
    number: "04",
    title: "Crowd Surge Risk Prediction",
    category: "vision",
    categoryLabel: "COMPUTER VISION / RESEARCH PROTOTYPE",
    summary: "A video pipeline combining person detection, tracking, motion features and temporal models to estimate crowd-surge risk.",
    tags: ["Python", "YOLOv8", "OpenCV", "PyTorch", "BiGRU"],
    intro: "This research prototype combines frame-level perception with temporal context. It separates crowd-activity classification from binary surge-risk prediction, using motion and density features rather than relying on a person count from one frame.",
    challenge: "Crowd behaviour unfolds over time. A single frame cannot describe movement, density changes, directionality or how activity evolves across a sequence.",
    build: [
      "Used YOLOv8 for person detection and ByteTrackLite for track continuity across frames.",
      "Extracted density, occupancy, speed, direction entropy, pairwise distance and spatial-distribution features.",
      "Combined ResNet18 embeddings and motion features with a 32-frame temporal GRU activity classifier.",
      "Used a separate MLP for binary surge-risk prediction, followed by thresholding and optional smoothing."
    ],
    decisions: [
      "Kept five-class crowd-activity prediction distinct from binary surge-risk prediction.",
      "Used temporal windows and adjacent-window deltas rather than isolated frames.",
      "Added configurable thresholds, probability smoothing and consecutive-positive gating.",
      "Exported annotated video, per-frame tracks and window-level CSV/JSONL for inspection."
    ],
    proof: [
      "The repository includes video/camera inference paths, temporal training alternatives and evaluation-threshold scripts.",
      "The project documentation identifies video-level splitting as important and warns about leakage in random-window splits."
    ],
    limits: [
      "This is a research prototype, not a validated life-safety or emergency-response system.",
      "Source videos and trained weights are not included; reproduction requires those artifacts.",
      "The results need independent held-out validation before any real-world operational use."
    ],
    repo: "https://github.com/Ramkumar64/crowd-surge-risk-prediction"
  }
];

const moreProjects = [
  {number:"05",title:"Campaign Budget Optimization Agent",description:"An evidence-driven Python decision engine that applies eligibility, spend limits and business objectives before producing explainable campaign allocations.",stack:"Python · SQLite · SQL · unittest",url:"https://github.com/Ramkumar64/campaign-budget-optimization-agent"},
  {number:"06",title:"AI Chess",description:"A pygame chess project with board rendering, legal-move validation, a player-versus-computer mode, sound effects and voice interaction.",stack:"Python · pygame · NLP",url:"https://github.com/Ramkumar64"},
  {number:"07",title:"Real-Time Video & Audio Captioning",description:"A webcam prototype pairing BLIP-based scene descriptions with Whisper speech transcription and audio capture.",stack:"Python · BLIP · Whisper · OpenCV",url:"https://github.com/Ramkumar64/Real-time-video-captioning"},
  {number:"08",title:"PharmaCart",description:"A React pharmacy storefront with product discovery, authentication, cart, checkout and order-management journeys.",stack:"React · TypeScript · Vite",url:"https://github.com/Ramkumar64/pharmacy-ecommerce"},
  {number:"09",title:"Academic MLOps Pipeline",description:"An academic machine-learning workflow connected to MLflow for experiment tracking and reviewing model results in its dashboard.",stack:"Python · MLflow · Experiment tracking",url:"https://github.com/Ramkumar64"},
  {number:"10",title:"Wine Prediction API",description:"A Flask inference API with a 13-feature input contract, preprocessing and structured prediction responses.",stack:"Python · Flask · scikit-learn",url:"https://github.com/Ramkumar64/wine-prediction"}
];

const projectVisuals = {
  "twiggy-genie": `
    <div class="project-art-top"><span>01 / AGENTIC COMMERCE</span><span class="art-chip">MCP · AI AGENT</span></div>
    <div class="project-visual twiggy-layout">
      <div class="twiggy-orbit"></div>
      <svg class="twiggy-flow" viewBox="0 0 420 290" aria-hidden="true"><path d="M50 100 C110 20 180 30 210 142 S325 245 370 112"/><path d="M42 195 C110 275 175 240 210 142 S318 12 375 175"/></svg>
      <div class="twiggy-center"><b>R.</b><small>GENIE / CORE</small><i></i></div>
      <div class="twiggy-node node-a">01 / DISCOVER<b>Find a menu</b></div>
      <div class="twiggy-node node-b">02 / VALIDATE<b>Check the rules</b></div>
      <div class="twiggy-node node-c">03 / CONFIRM<b>Explicit approval</b></div>
      <div class="twiggy-note">THE ORDER CONTRACT <b>·</b> ONE SHARED RULESET</div>
    </div>`,
  "unipay": `
    <div class="project-art-top"><span>02 / TRANSACTION SYSTEMS</span><span class="art-chip">DATABASE FIRST</span></div>
    <div class="project-visual">
      <div class="unipay-window">
        <div class="unipay-window-top"><span class="unipay-logo">unipay.</span><span class="unipay-status"><i></i> LEDGER ACTIVE</span></div>
        <div class="unipay-balance"><small>WALLET OVERVIEW</small><strong>Multi-currency wallet</strong><div class="currency-row"><span>USD</span><span>INR</span><span>EUR</span><span>GBP</span></div></div>
        <div class="ledger-head"><span>TRANSACTION LOG</span><span>RECENT</span></div>
        <div class="ledger-line"><i class="ledger-dot">↗</i><div><strong>Transfer request</strong><small>Idempotency check</small></div><b>VALID</b></div>
        <div class="ledger-line"><i class="ledger-dot">⇄</i><div><strong>Wallet row lock</strong><small>FOR UPDATE</small></div><b>LOCKED</b></div>
        <div class="ledger-line"><i class="ledger-dot">✓</i><div><strong>Ledger commit</strong><small>Atomic write</small></div><b>POSTED</b></div>
      </div>
      <div class="unipay-side-tag">process_transaction( )</div>
    </div>`,
  "customer-support": `
    <div class="project-art-top"><span>03 / SUPPORT INTELLIGENCE</span><span class="art-chip">2 AI WORKFLOWS</span></div>
    <div class="project-visual">
      <div class="support-board">
        <div class="support-panel">
          <div class="support-panel-top"><span>01 / TICKET TRIAGE</span><i></i></div>
          <div class="support-ticket"><small>SUPPORT REQUEST / #TK-204</small><strong>Unable to access my workspace</strong><p>Customer reports a sign-in issue after a recent account change.</p><span class="support-pill">CATEGORY · ACCESS</span></div>
          <div class="support-ticket"><small>LOCAL RETRIEVAL</small><strong>Knowledge match ready</strong><p>Relevant help content is retrieved before drafting a reply.</p></div>
        </div>
        <div class="support-panel">
          <div class="support-panel-top"><span>02 / ACCOUNT HEALTH</span><i></i></div>
          <div class="health-number">TAM</div><div class="health-caption">ACCOUNT SUMMARY</div>
          <div class="health-bar"><span></span></div>
          <div class="health-metrics"><span>USAGE</span><span>RENEWAL</span><span>RISK</span></div>
          <div class="support-ticket"><small>DETERMINISTIC METRICS</small><strong>Evidence first</strong><p>Business measures are calculated before the summary is written.</p></div>
        </div>
      </div>
      <div class="support-tag">500 SYNTHETIC TICKETS / 50 ACCOUNTS</div>
    </div>`,
  "crowd-surge": `
    <div class="project-art-top"><span>04 / VIDEO ANALYTICS</span><span class="art-chip">RESEARCH PROTOTYPE</span></div>
    <div class="project-visual">
      <div class="crowd-frame">
        <div class="crowd-top-label"><span>FRAME WINDOW / 032</span><span>TRACKING ACTIVE</span></div>
        <div class="crowd-grid">${Array.from({length:24},(_,i)=>`<i class="person-dot" style="--person:${i}"></i>`).join("")}</div>
        <div class="detect-box detect-a"></div><div class="detect-box detect-b"></div><div class="detect-box detect-c"></div>
        <div class="crowd-vector"></div><div class="crowd-scan"></div>
        <div class="crowd-readout">YOLOv8 <b>·</b> TRACKS <b>·</b> TEMPORAL MODEL</div>
      </div>
    </div>`
};

const projectsGrid = document.getElementById("projectsGrid");
const moreWorkList = document.getElementById("moreWorkList");
const caseDialog = document.getElementById("caseDialog");
const caseDialogInner = document.getElementById("caseDialogInner");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function projectCard(project) {
  return `
    <article class="project-card reveal-up" data-category="${Array.isArray(project.category) ? project.category.join(" ") : project.category}" data-project-card="${project.id}">
      <div class="project-art art-${project.id}">${projectVisuals[project.id]}</div>
      <div class="project-card-content">
        <div class="project-meta"><span>${project.categoryLabel}</span><span>CASE ${project.number}</span></div>
        <div class="project-title-row"><h3>${project.title}</h3><button class="project-open" type="button" data-open-project="${project.id}" aria-label="Read the ${project.title} case study">↗</button></div>
        <p class="project-summary">${project.summary}</p>
        <div class="project-card-footer"><div class="project-stack">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div><button class="project-case-link" type="button" data-open-project="${project.id}">Read case study <span>↗</span></button></div>
      </div>
    </article>`;
}

function renderProjects() {
  projectsGrid.innerHTML = featuredProjects.map(projectCard).join("");
  observeReveals(projectsGrid.querySelectorAll(".reveal-up"));
  bindProjectTilt();
}

function renderMoreWork() {
  moreWorkList.innerHTML = moreProjects.map(project => `
    <a class="more-work-item reveal-up" href="${project.url}" target="_blank" rel="noreferrer">
      <span class="more-work-number">${project.number}</span>
      <span class="more-work-title">${project.title}</span>
      <span class="more-work-description">${project.description}<br><small>${project.stack}</small></span>
      <span class="more-work-arrow" aria-hidden="true">↗</span>
    </a>`).join("");
  observeReveals(moreWorkList.querySelectorAll(".reveal-up"));
}

function caseSection(number, title, content) {
  return `<section class="case-section"><div class="case-section-heading"><span>${number}</span><h3>${title}</h3></div>${Array.isArray(content) ? `<ul class="case-list">${content.map(item => `<li>${item}</li>`).join("")}</ul>` : `<p>${content}</p>`}</section>`;
}

function openCaseStudy(id) {
  const project = featuredProjects.find(item => item.id === id);
  if (!project) return;
  caseDialogInner.innerHTML = `
    <div class="case-dialog-head"><span class="case-dialog-label">PROJECT CASE STUDY / ${project.number}</span><button class="case-close" type="button" data-close-case aria-label="Close case study">×</button></div>
    <header class="case-hero"><h2 id="caseTitle">${project.title}</h2><p>${project.intro}</p><div class="case-meta-row">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div></header>
    ${caseSection("01", "The problem", project.challenge)}
    ${caseSection("02", "What I built", project.build)}
    ${caseSection("03", "Engineering decisions", project.decisions)}
    ${caseSection("04", "Verification & evidence", project.proof)}
    <section class="case-section"><div class="case-section-heading"><span>05</span><h3>Scope & limitations</h3></div><div class="case-limit-note">${project.limits.join(" ")}</div></section>
    <div class="case-links"><a href="${project.repo}" target="_blank" rel="noreferrer">View source on GitHub <span>↗</span></a></div>`;
  if (!caseDialog.open) caseDialog.showModal();
  document.body.classList.add("dialog-open");
  caseDialog.scrollTop = 0;
  caseDialogInner.querySelector(".case-close")?.focus();
}

function closeCaseStudy() {
  if (caseDialog.open) caseDialog.close();
  document.body.classList.remove("dialog-open");
}

document.addEventListener("click", event => {
  const opener = event.target.closest("[data-open-project]");
  if (opener) openCaseStudy(opener.dataset.openProject);
  if (event.target.closest("[data-close-case]")) closeCaseStudy();
});
caseDialog.addEventListener("click", event => {
  if (event.target === caseDialog) closeCaseStudy();
});
caseDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const filterButtons = [...document.querySelectorAll(".filter-button")];
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectsGrid.querySelectorAll("[data-project-card]").forEach((card, index) => {
      const categories = (card.dataset.category || "").split(/\s+/).filter(Boolean);
      const show = filter === "all" || categories.includes(filter);
      if (show) {
        card.classList.remove("is-filtered");
        card.classList.remove("is-entering");
        requestAnimationFrame(() => card.classList.add("is-entering"));
      } else {
        card.classList.add("is-filtered");
        card.classList.remove("is-entering");
      }
    });
  });
});

function observeReveals(elements = document.querySelectorAll(".reveal-up,.reveal-scale")) {
  if (!("IntersectionObserver" in window) || reducedMotion) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  if (!window.revealObserver) {
    window.revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          window.revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -35px 0px"});
  }
  elements.forEach(element => {
    const delay = Number(element.dataset.delay || 0);
    element.style.setProperty("--delay", `${delay}ms`);
    window.revealObserver.observe(element);
  });
}

function bindProjectTilt() {
  if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  projectsGrid.querySelectorAll(".project-card").forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "true";
    card.addEventListener("pointermove", event => {
      if (card.classList.contains("is-filtered")) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.transform = `perspective(1000px) rotateX(${(0.5-y)*2.6}deg) rotateY(${(x-0.5)*2.8}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

// Mobile menu and navigation state.
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
function setMobileMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  mobileNav.classList.toggle("is-open", open);
  mobileNav.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("menu-open", open);
}
menuToggle.addEventListener("click", () => setMobileMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMobileMenu(false)));
window.addEventListener("keydown", event => { if (event.key === "Escape") setMobileMenu(false); });

const header = document.getElementById("siteHeader");
const progressBar = document.getElementById("scrollProgress");
function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  header.classList.toggle("is-scrolled", window.scrollY > 22);
}
window.addEventListener("scroll", updateScrollState, {passive:true});
updateScrollState();

const sectionLinks = [...document.querySelectorAll('.desktop-nav a[href^="#"]')];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sectionLinks.forEach(link => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, {rootMargin:"-35% 0px -55% 0px"});
  ["flow","work","lab","capabilities","journey","contact"].forEach(id => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
}

// Cursor spotlight and magnetic links add a little depth without taking over the page.
const cursorGlow = document.getElementById("cursorGlow");
if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("pointermove", event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.classList.add("is-active");
  }, {passive:true});
  document.querySelectorAll(".magnetic").forEach(element => {
    element.addEventListener("pointermove", event => {
      const rect = element.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width/2);
      const dy = event.clientY - (rect.top + rect.height/2);
      element.style.transform = `translate(${dx*.07}px,${dy*.09}px)`;
    });
    element.addEventListener("pointerleave", () => { element.style.transform = ""; });
  });
}

// Lightweight, interactive canvas field. It pauses when the tab is hidden and
// respects the visitor's reduced-motion preference.
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  const ctx = canvas.getContext("2d", {alpha:true});
  if (!ctx || reducedMotion) return;
  let width = 0, height = 0, dpr = 1, frame = 0, animationId = 0;
  const pointer = {x:-1000,y:-1000};
  const particles = [];
  const countForWidth = () => Math.min(58, Math.max(24, Math.floor(width / 23)));
  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width; height = rect.height; dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    particles.length = 0;
    for(let i=0;i<countForWidth();i++) particles.push({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.5+.45,phase:Math.random()*Math.PI*2});
  }
  function draw() {
    if (document.hidden) { animationId = 0; return; }
    ctx.clearRect(0,0,width,height);
    frame += .006;
    for(const p of particles){
      p.x += p.vx + Math.sin(frame+p.phase)*.08;
      p.y += p.vy + Math.cos(frame*.8+p.phase)*.06;
      if(p.x < -10)p.x=width+10;if(p.x>width+10)p.x=-10;
      if(p.y < -10)p.y=height+10;if(p.y>height+10)p.y=-10;
      const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.hypot(dx,dy);
      if(dist<125){p.x += dx/(dist||1)*.22;p.y += dy/(dist||1)*.22;}
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(111,96,158,.38)";ctx.fill();
    }
    for(let i=0;i<particles.length;i++)for(let j=i+1;j<particles.length;j++){
      const a=particles[i],b=particles[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<112){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(103,99,123,${(1-d/112)*.15})`;ctx.lineWidth=.7;ctx.stroke();}
    }
    animationId=requestAnimationFrame(draw);
  }
  canvas.addEventListener("pointermove",event=>{const r=canvas.getBoundingClientRect();pointer.x=event.clientX-r.left;pointer.y=event.clientY-r.top;},{passive:true});
  canvas.addEventListener("pointerleave",()=>{pointer.x=-1000;pointer.y=-1000;});
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!animationId)draw();});
  resize();draw();
}

renderProjects();
renderMoreWork();
observeReveals();
initHeroCanvas();
document.getElementById("currentYear").textContent = new Date().getFullYear();


// Interactive Policy Lab: a client-side simulation of explicit order rules.
// It uses fixed sample scenarios and never makes a network request or places an order.
const labScenarios = {
  safe: {name:"Within policy",cartTotal:620,budget:700,ingredients:["rice","chicken","ginger"],blockedAllergens:["peanut"],eta:32,maxEta:45,catalogKnown:true},
  allergen: {name:"Allergen conflict",cartTotal:620,budget:700,ingredients:["noodles","peanut sauce"],blockedAllergens:["peanut"],eta:32,maxEta:45,catalogKnown:true},
  budget: {name:"Budget exceeded",cartTotal:840,budget:700,ingredients:["rice","chicken"],blockedAllergens:["peanut"],eta:32,maxEta:45,catalogKnown:true},
  eta: {name:"ETA too high",cartTotal:620,budget:700,ingredients:["rice","chicken"],blockedAllergens:["peanut"],eta:54,maxEta:45,catalogKnown:true},
  unknown: {name:"Unknown ingredients",cartTotal:620,budget:700,ingredients:["chef's special (ingredient data missing)"],blockedAllergens:["peanut"],eta:32,maxEta:45,catalogKnown:false}
};
const labButtons = [...document.querySelectorAll("[data-lab-scenario]")];
const labJson = document.getElementById("labJson");
const labOutput = document.getElementById("labOutput");
const labRunButton = document.getElementById("runPolicyCheck");
let activeLabScenario = "safe";

function renderLabScenario(key) {
  const scenario = labScenarios[key];
  if (!scenario || !labJson || !labOutput) return;
  activeLabScenario = key;
  labButtons.forEach(button => {
    const selected = button.dataset.labScenario === key;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const input = {
    cart: {totalINR:scenario.cartTotal, ingredients:scenario.ingredients},
    rules: {blockedAllergens:scenario.blockedAllergens, budgetLimitINR:scenario.budget, maxEtaMinutes:scenario.maxEta},
    delivery: {estimatedMinutes:scenario.eta},
    catalogMetadataComplete:scenario.catalogKnown
  };
  const json = JSON.stringify(input, null, 2);
  const highlighted = json
    .replace(/("(?:[^"\\]|\\.)+")(?=\s*:)/g, '<span class="json-key">$1</span>')
    .replace(/:\s*("(?:[^"\\]|\\.)+")/g, ': <span class="json-string">$1</span>')
    .replace(/:\s*(\d+|true|false)/g, ': <span class="json-value">$1</span>');
  labJson.innerHTML = highlighted;
  labOutput.classList.remove("is-running");
  labOutput.innerHTML = '<div class="lab-panel-label"><span>03 / EXECUTION TRACE</span><i>READY TO RUN</i></div><div class="lab-empty-state"><span class="lab-empty-icon">⌁</span><strong>Scenario loaded.</strong><p>Run the contract to inspect every rule decision.</p></div>';
}

function evaluateOrderPolicy(scenario) {
  const hasIngredientMetadata = scenario.catalogKnown;
  const ingredientOverlap = scenario.ingredients.some(ingredient =>
    scenario.blockedAllergens.some(allergen => ingredient.toLowerCase().includes(allergen.toLowerCase()))
  );
  const checks = [
    {label:"Ingredient metadata",ok:hasIngredientMetadata,detail:hasIngredientMetadata ? "Ingredient data is available for policy evaluation." : "Ingredient data is incomplete. The request is rejected rather than guessed."},
    {label:"Allergen policy",ok:hasIngredientMetadata && !ingredientOverlap,detail:!hasIngredientMetadata ? "Cannot verify allergens without complete ingredient metadata." : ingredientOverlap ? "A restricted allergen appears in the selected ingredients." : "No restricted allergens found in the ingredient list."},
    {label:"Budget guard",ok:scenario.cartTotal <= scenario.budget,detail:"Cart ₹" + scenario.cartTotal + (scenario.cartTotal <= scenario.budget ? " is within the " : " exceeds the ") + "₹" + scenario.budget + " budget."},
    {label:"Delivery window",ok:scenario.eta <= scenario.maxEta,detail:"Estimated " + scenario.eta + " min " + (scenario.eta <= scenario.maxEta ? "fits within the " : "exceeds the ") + scenario.maxEta + " min limit."}
  ];
  return {allowed:checks.every(check => check.ok),checks};
}

function runLabChecks() {
  const scenario = labScenarios[activeLabScenario];
  if (!scenario || !labOutput) return;
  const result = evaluateOrderPolicy(scenario);
  const status = result.allowed ? "ALLOW" : "BLOCK";
  const checkMarkup = result.checks.map(check =>
    '<li><span class="lab-check-mark ' + (check.ok ? '' : 'is-fail') + '">' + (check.ok ? '✓' : '×') + '</span><span><strong>' + check.label + '</strong><small>' + check.detail + '</small></span></li>'
  ).join("");
  labOutput.classList.remove("is-running");
  labOutput.innerHTML =
    '<div class="lab-panel-label"><span>03 / EXECUTION TRACE</span><i>4 RULES EVALUATED</i></div>' +
    '<div class="lab-verdict ' + (result.allowed ? '' : 'is-blocked') + '">' +
      '<span class="lab-verdict-icon">' + (result.allowed ? '✓' : '×') + '</span>' +
      '<span><strong>ORDER ' + status + '</strong><small>' +
      (result.allowed ? 'All policy checks passed.' : result.checks.filter(check => !check.ok).length + ' rule(s) prevented this order.') +
      '</small></span></div><ul class="lab-check-list">' + checkMarkup + '</ul>';
  requestAnimationFrame(() => labOutput.classList.add("is-running"));
}

labButtons.forEach(button => button.addEventListener("click", () => renderLabScenario(button.dataset.labScenario)));
labRunButton?.addEventListener("click", runLabChecks);
renderLabScenario("safe");


// V4 guided scroll experience: chapter rail + scroll-synced architecture story.
const flowCopy = [
  {
    count:"01 / 04 · REQUEST",
    title:"Intent enters the system.",
    body:"The model helps interpret the request. User preferences and restrictions remain explicit inputs; the model does not own the final policy decision.",
    footer:"WAITING FOR A STRUCTURED REQUEST"
  },
  {
    count:"02 / 04 · POLICY",
    title:"Rules are evaluated in code.",
    body:"The shared order contract checks diet, allergens, total budget and delivery ETA. Incomplete ingredient metadata is rejected rather than guessed.",
    footer:"DETERMINISTIC CHECK · FAIL CLOSED"
  },
  {
    count:"03 / 04 · PREVIEW",
    title:"Approval is bound to fresh state.",
    body:"A short-lived, single-use confirmation is bound to the user, cart version, price, rules, profile, delivery location and ETA. A changed snapshot cannot reuse it.",
    footer:"ONE-USE CONFIRMATION SNAPSHOT"
  },
  {
    count:"04 / 04 · CUSTOMER",
    title:"The user owns the final action.",
    body:"The model cannot call the order-placement tool. The customer reviews the preview and gives a separate confirmation before the transaction is committed.",
    footer:"EXPLICIT CUSTOMER CONFIRMATION"
  }
];
const flowStepButtons = [...document.querySelectorAll("[data-flow-step]")];
const flowNodes = [...document.querySelectorAll("[data-flow-node]")];
const flowProgress = document.querySelectorAll(".flow-stage-progress i");
const flowStage = document.getElementById("flowStage");
const flowStageCopy = document.getElementById("flowStageCopy");
let activeFlowIndex = 0;

function setFlowStep(index) {
  if (!flowCopy[index] || !flowStage) return;
  activeFlowIndex = index;
  const item = flowCopy[index];
  flowStepButtons.forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  flowNodes.forEach((node, nodeIndex) => {
    node.classList.toggle("is-active", nodeIndex === index);
    node.classList.toggle("is-complete", nodeIndex < index);
  });
  [...flowProgress].forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
    dot.classList.toggle("is-complete", dotIndex < index);
  });
  flowStage.dataset.stage = String(index);
  flowStage.style.setProperty("--flow-position", (index * 33.333) + "%");
  document.getElementById("flowStageCount").textContent = item.count;
  document.getElementById("flowStageHeadline").textContent = item.title;
  document.getElementById("flowStageDescription").textContent = item.body;
  document.getElementById("flowStageFooter").textContent = item.footer;
  flowStageCopy.classList.remove("is-changing");
  requestAnimationFrame(() => flowStageCopy.classList.add("is-changing"));
}
flowStepButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    setFlowStep(index);
  });
});
if ("IntersectionObserver" in window && !reducedMotion && flowStepButtons.length) {
  const flowObserver = new IntersectionObserver(entries => {
    const candidates = entries.filter(entry => entry.isIntersecting);
    if (!candidates.length) return;
    candidates.sort((a,b) => b.intersectionRatio - a.intersectionRatio);
    const index = flowStepButtons.indexOf(candidates[0].target);
    if (index >= 0) setFlowStep(index);
  }, {rootMargin:"-34% 0px -34% 0px", threshold:[0.1,0.25,0.45,0.65,0.85]});
  flowStepButtons.forEach(button => flowObserver.observe(button));
}
setFlowStep(0);

// Context-aware next chapter navigation; the bulky side rail was removed.
const nextChapterNudge = document.getElementById("nextChapterNudge");
const nextChapterName = document.getElementById("nextChapterName");
const nextChapterKicker = document.getElementById("nextChapterKicker");
const nextChapterArrow = document.getElementById("nextChapterArrow");
const nextChapterProgress = document.getElementById("nextChapterProgress");
const chapterDefinitions = [
  {href:"#home",label:"Start"},
  {href:"#flow",label:"How it works"},
  {href:"#work",label:"Selected work"},
  {href:"#lab",label:"Policy lab"},
  {href:"#capabilities",label:"Capabilities"},
  {href:"#journey",label:"Journey"},
  {href:"#contact",label:"Contact"}
];
let chapterFrame = 0;

function getChapterStops() {
  const stops = [...chapterDefinitions];
  if (certificateItems.length) stops.splice(4,0,{href:"#certificates",label:"Certificates"});
  return stops.map(item => ({...item,target:document.querySelector(item.href)})).filter(item => item.target);
}
function updateNextChapter() {
  chapterFrame = 0;
  const stops = getChapterStops();
  if (!stops.length || !nextChapterNudge) return;
  const pivot = Math.min(window.innerHeight * 0.43, 360);
  let activeIndex = 0;
  stops.forEach((item,index) => {
    if (item.target.getBoundingClientRect().top <= pivot) activeIndex = index;
  });
  const isLast = activeIndex === stops.length - 1;
  const next = stops[isLast ? 0 : activeIndex + 1];
  nextChapterNudge.href = next.href;
  nextChapterNudge.setAttribute("aria-label",isLast ? "Back to the beginning" : "Continue to " + next.label);
  if (nextChapterName) nextChapterName.textContent = isLast ? "Back to the beginning" : next.label;
  if (nextChapterKicker) nextChapterKicker.textContent = isLast ? "JOURNEY COMPLETE" : "NEXT CHAPTER";
  if (nextChapterArrow) nextChapterArrow.textContent = isLast ? "↑" : "↓";
  if (nextChapterProgress) nextChapterProgress.style.width = ((activeIndex + 1) / stops.length * 100) + "%";
  nextChapterNudge.classList.toggle("is-last",isLast);
}
function scheduleNextChapter() {
  if (!chapterFrame) chapterFrame = requestAnimationFrame(updateNextChapter);
}
window.addEventListener("scroll",scheduleNextChapter,{passive:true});
window.addEventListener("resize",scheduleNextChapter,{passive:true});

// Certificate gallery. Files are added here after the user supplies them.
// PDF certificates get a first-page preview image and retain the original PDF link.
const certificateItems = [
  {
    title: "Spring REST",
    issuer: "Infosys Springboard",
    date: "10 NOV 2025",
    preview: "./assets/certificates/Spring-REST-preview.jpg",
    file: "./assets/certificates/Spring-REST.pdf"
  },
  {
    title: "Spring 5 Basics with Spring Boot",
    issuer: "Infosys Springboard",
    date: "10 NOV 2025",
    preview: "./assets/certificates/Spring-5-Basics-with-Spring-Boot-preview.jpg",
    file: "./assets/certificates/Spring-5-Basics-with-Spring-Boot.pdf"
  },
  {
    title: "Spring Data JPA with Boot",
    issuer: "Infosys Springboard",
    date: "10 NOV 2025",
    preview: "./assets/certificates/Spring-Data-JPA-with-Boot-preview.jpg",
    file: "./assets/certificates/Spring-Data-JPA-with-Boot.pdf"
  },
  {
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute",
    date: "10 FEB 2024",
    preview: "./assets/certificates/NVIDIA-Fundamentals-of-Deep-Learning-preview.jpg",
    file: "./assets/certificates/NVIDIA-Fundamentals-of-Deep-Learning.pdf"
  },
  {
    title: "Getting Started with AI on Jetson Nano",
    issuer: "NVIDIA Deep Learning Institute",
    date: "10 FEB 2024",
    preview: "./assets/certificates/NVIDIA-Getting-Started-with-AI-on-Jetson-Nano-preview.jpg",
    file: "./assets/certificates/NVIDIA-Getting-Started-with-AI-on-Jetson-Nano.pdf"
  }
];
const certificateSection = document.getElementById("certificates");
const certificateTrack = document.getElementById("certificateTrack");
const certificateCounter = document.getElementById("certificateCounter");
const certificatePrev = document.getElementById("certificatePrev");
const certificateNext = document.getElementById("certificateNext");

function escapeCertificateText(value) {
  return String(value ?? "").replace(/[&<>"']/g,char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}
function updateCertificateControls() {
  if (!certificateTrack || !certificateItems.length) return;
  const card = certificateTrack.querySelector(".certificate-card");
  const gap = parseFloat(getComputedStyle(certificateTrack).columnGap) || 20;
  const stride = card ? card.getBoundingClientRect().width + gap : 1;
  const current = Math.min(certificateItems.length - 1,Math.max(0,Math.round(certificateTrack.scrollLeft / stride)));
  if (certificateCounter) certificateCounter.textContent = String(current + 1).padStart(2,"0") + " / " + String(certificateItems.length).padStart(2,"0");
  if (certificatePrev) certificatePrev.disabled = current === 0;
  if (certificateNext) certificateNext.disabled = current >= certificateItems.length - 1;
}
function addCertificateNavLink() {
  const desktop = document.querySelector(".desktop-nav");
  const mobile = document.querySelector(".mobile-nav");
  if (desktop && !desktop.querySelector('[data-certificate-nav]')) {
    const capabilities = desktop.querySelector('a[href="#capabilities"]');
    const link = document.createElement("a");
    link.href = "#certificates";link.textContent = "Certificates";link.dataset.certificateNav = "true";
    if (capabilities) desktop.insertBefore(link,capabilities); else desktop.append(link);
  }
  if (mobile && !mobile.querySelector('[data-certificate-nav]')) {
    const capabilities = mobile.querySelector('a[href="#capabilities"]');
    const link = document.createElement("a");
    link.href = "#certificates";link.dataset.certificateNav = "true";
    link.innerHTML = 'Certificates <span>05</span>';
    if (capabilities) mobile.insertBefore(link,capabilities); else mobile.append(link);
  }
  if (mobile) {
    const numbering = new Map([
      ["#flow","01"],["#work","02"],["#lab","03"],["#certificates","05"],
      ["#capabilities","06"],["#journey","07"],["#contact","08"]
    ]);
    mobile.querySelectorAll('a[href^="#"]').forEach(link => {
      const number = numbering.get(link.getAttribute("href"));
      const label = link.querySelector("span");
      if (number && label) label.textContent = number;
    });
  }
}
async function renderCertificates() {
  if (!certificateSection || !certificateTrack || !certificateItems.length) return;
  // Keep the section hidden until every preview and original PDF has been uploaded.
  // This avoids exposing empty cards while the user adds the assets bundle to GitHub.
  const assets = certificateItems.flatMap(item => [item.preview, item.file]);
  const ready = await Promise.all(assets.map(async path => {
    try {
      const response = await fetch(path, { method: "HEAD", cache: "no-store" });
      return response.ok;
    } catch {
      return false;
    }
  }));
  if (ready.some(isReady => !isReady)) return;
  certificateSection.hidden = false;
  certificateTrack.innerHTML = certificateItems.map((item,index) => {
    const title = escapeCertificateText(item.title);
    const issuer = escapeCertificateText(item.issuer);
    const date = escapeCertificateText(item.date);
    const preview = escapeCertificateText(item.preview);
    const file = escapeCertificateText(item.file || item.preview);
    const credentialId = item.credentialId ? '<small class="certificate-id">ID · ' + escapeCertificateText(item.credentialId) + '</small>' : "";
    return '<a class="certificate-card" href="' + file + '" target="_blank" rel="noreferrer" aria-label="Open certificate: ' + title + '">' +
      '<div class="certificate-preview"><img src="' + preview + '" alt="' + title + ' certificate preview" loading="lazy"><span class="certificate-open">VIEW CERTIFICATE ↗</span></div>' +
      '<div class="certificate-card-info"><span class="certificate-index">CREDENTIAL ' + String(index + 1).padStart(2,"0") + '</span><h3>' + title + '</h3><p>' + issuer + '</p><div class="certificate-meta"><span>' + date + '</span>' + credentialId + '</div></div></a>';
  }).join("");
  addCertificateNavLink();
  observeReveals(certificateSection.querySelectorAll(".reveal-up"));
  updateCertificateControls();
  if (certificateSection.dataset.numbered !== "true") {
    const capabilityNumber = document.querySelector("#capabilities .section-eyebrow span");
    const journeyNumber = document.querySelector("#journey .section-eyebrow span");
    const contactNumber = document.querySelector(".contact-overline");
    if (capabilityNumber) capabilityNumber.textContent = "06";
    if (journeyNumber) journeyNumber.textContent = "07";
    if (contactNumber) contactNumber.textContent = "08 / THE NEXT BUILD STARTS HERE";
    certificateSection.dataset.numbered = "true";
  }
}
function moveCertificate(direction) {
  if (!certificateTrack) return;
  const card = certificateTrack.querySelector(".certificate-card");
  if (!card) return;
  const gap = parseFloat(getComputedStyle(certificateTrack).columnGap) || 20;
  const stride = card.getBoundingClientRect().width + gap;
  const current = Math.min(certificateItems.length - 1,Math.max(0,Math.round(certificateTrack.scrollLeft / stride)));
  const target = Math.min(certificateItems.length - 1,Math.max(0,current + direction));
  certificateTrack.scrollTo({left:target * stride,behavior:reducedMotion ? "auto" : "smooth"});
}
certificatePrev?.addEventListener("click",() => moveCertificate(-1));
certificateNext?.addEventListener("click",() => moveCertificate(1));
certificateTrack?.addEventListener("scroll",() => requestAnimationFrame(updateCertificateControls),{passive:true});
certificateTrack?.addEventListener("keydown", event => {
  if (event.key === "ArrowRight" && certificateNext && !certificateNext.disabled) {
    event.preventDefault();
    certificateNext.click();
  } else if (event.key === "ArrowLeft" && certificatePrev && !certificatePrev.disabled) {
    event.preventDefault();
    certificatePrev.click();
  }
});
void renderCertificates();
updateNextChapter();
// Gentle hero depth tied to page progress; no scroll-jacking or forced snapping.
const heroSection = document.querySelector(".hero-section");
if (heroSection && !reducedMotion) {
  let heroFrame = 0;
  function updateHeroDepth() {
    heroFrame = 0;
    const rect = heroSection.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
    heroSection.style.setProperty("--hero-parallax", Math.round(progress * 34) + "px");
    heroSection.style.setProperty("--hero-fade", String(1 - progress * 0.22));
  }
  function scheduleHeroDepth() {
    if (!heroFrame) heroFrame = requestAnimationFrame(updateHeroDepth);
  }
  window.addEventListener("scroll", scheduleHeroDepth, {passive:true});
  window.addEventListener("resize", scheduleHeroDepth, {passive:true});
  updateHeroDepth();
}
