# Ramkumar R. — Software Engineer & AI Builder

A bright, recruiter-friendly portfolio for GitHub Pages, built as a guided engineering walkthrough rather than a static project list. The visual system uses warm white surfaces, confident navy typography and cobalt, teal and violet accents. It includes continuous native scrolling, a context-aware next-chapter cue, interactive case studies, a deterministic policy lab and project filters.

## Run locally

No build step or package installation is required. Open `index.html` directly, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Run static source checks with:

```bash
npm test
```

## Interaction notes

- The large side chapter panel has been removed. The slim top progress line and floating Next chapter control provide navigation without covering the page.
- Scrolling stays native and continuous, with gentle fade/lift reveals. There is no scroll snapping, page hijacking or pinned presentation panel.
- The Twiggy Genie order walkthrough updates its system map as each step enters the reading area. It is illustrative only and does not call the project backend or create an order.
- The Certificates section is wired for five supplied credentials from Infosys Springboard and NVIDIA DLI. It activates once their five original PDFs and five matching preview images are uploaded under `assets/certificates/`; the gallery supports touch swipe, arrow-key navigation and previous/next controls.
- Motion respects the visitor's reduced-motion preference.

## Project accuracy

- Twiggy Genie: 68 deterministic tests and 8/8 required MCP tools in the documented production smoke test; the formal LLM intent evaluation is not claimed as complete. ETA is heuristic and order progression is simulated.
- Unipay: a simulated multi-currency wallet; it is not connected to banks, payment gateways or live FX.
- Customer Support Intelligence: synthetic support data and local TF-IDF retrieval, not a production vector database.
- Crowd Surge: a research prototype, not a validated life-safety or emergency-response system.
- PharmaCart: public repository evidence is primarily the frontend; no complete standalone backend is claimed.
- Wine Prediction API: the repository does not include the serialized model and scaler artifacts referenced by the Flask application.
- Kubernetes and microservices are described as practical familiarity, not production project experience.

## Deployment

The site is a static GitHub Pages build. No runtime server or API key is required for the portfolio itself.
