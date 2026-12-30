# Ramkumar R. — Software Engineer & AI Builder

A responsive, dark-cinematic portfolio for GitHub Pages, designed as a guided engineering walkthrough rather than a static project list. The experience includes a persistent chapter navigator, a scroll-synced architecture story, interactive case studies, a deterministic policy lab, project filters, pointer micro-interactions and reduced-motion support.

## Run locally

No build step or package installation is required. Open `index.html` directly, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Run the repository's static checks with:

```bash
npm test
```

## Files

- `index.html` — semantic page structure, chapter navigation, metadata and content.
- `styles.css` — dark visual system, responsive layout, scroll choreography and reduced-motion support.
- `app.js` — project content, chapter tracking, scroll-synced order walkthrough, filters, case-study dialogs, pointer interactions, canvas animation and policy lab.
- `favicon.svg` — site mark.
- `scripts/check-content.mjs` — static content and source checks.

## Interaction notes

- The chapter rail tracks the visitor's position and links to the main page sections. Scrolling remains native and continuous: the walkthrough has no sticky/pinned stage, full-screen step cards, scroll snapping or automatic scroll-to-step behavior.
- The Twiggy Genie order walkthrough updates its system map as each step enters the reading area. It is an illustrative explanation only; it does not call the project backend or create an order.
- The Policy Lab is a client-side simulation using fixed sample scenarios. It never calls the live service.
- All scroll and ambient motion has a reduced-motion fallback.

## Project accuracy

Project summaries are intentionally bounded to the source and work described:

- Twiggy Genie: 68 deterministic tests and 8/8 required MCP tools in the documented production smoke test; the formal LLM intent evaluation is not claimed as complete. ETA is heuristic and order progression is simulated.
- Unipay: a simulated multi-currency wallet; it is not connected to banks, payment gateways or live FX.
- Customer Support Intelligence: synthetic support data and local TF-IDF retrieval, not a production vector database.
- Crowd Surge: a research prototype, not a validated life-safety or emergency-response system.
- PharmaCart: public repository evidence is primarily the frontend; no complete standalone backend is claimed.
- Wine Prediction API: the repository does not include the serialized model and scaler artifacts referenced by the Flask application.
- Kubernetes and microservices are described as practical familiarity, not production project experience.

## Deployment

The site is a static GitHub Pages build. Review the live URL and outbound links after publishing. No runtime server or API key is required for the portfolio itself.
