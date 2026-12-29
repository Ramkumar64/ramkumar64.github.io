# Ramkumar R. — Software Engineer & AI Builder

A responsive, motion-led portfolio for GitHub Pages. The experience uses a warm editorial visual system, large readable type, project-specific interface illustrations, interactive case studies, responsive navigation and lightweight scroll/cursor motion.

## Run locally

No build step or package installation is required. Open `index.html` directly, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` — semantic page structure, metadata and navigation.
- `styles.css` — responsive design system, project illustrations, transitions and reduced-motion support.
- `app.js` — project content, filters, case-study dialogs, pointer interactions and canvas animation.
- `favicon.svg` — site mark.
- `scripts/check-content.mjs` — static content and source checks.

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
