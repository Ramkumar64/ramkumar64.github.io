# Ramkumar R. — Developer Portfolio

A responsive, engineering-focused portfolio built as a lightweight static site for GitHub Pages. The redesign is centered on verified project work, system architecture, technical decisions, evidence and limitations rather than arbitrary skill meters.

## Run locally

No build tool or package installation is required.

- Open `index.html` directly, or
- Run `python -m http.server 8000` from this directory and visit `http://localhost:8000`.

## Files

- `index.html` — semantic page structure and metadata.
- `styles.css` — design system, responsive layouts, animations and reduced-motion support.
- `app.js` — project case-study data, filters, accessible dialog, terminal interactions and progressive enhancements.
- `favicon.svg` — portfolio mark.

## Project content policy

Project write-ups are based on the public repository documentation and inspected source files. Claims are intentionally bounded:

- Twiggy Genie: production MCP smoke coverage is documented; the official LLM intent evaluation is not claimed as complete.
- Unipay: deposits, withdrawals and exchange rates are simulated, not connected to real banks or payment providers.
- Crowd Surge: research prototype, not a validated life-safety system; source videos and trained weights are not committed.
- Customer Support Intelligence: uses synthetic support data and lightweight TF-IDF retrieval, not a production vector database.
- PharmaCart: the public repository snapshot is primarily the frontend; no complete standalone backend is claimed.
- Wine Prediction API: the public repository does not include the serialized model/scaler artifacts referenced by the Flask app.

The public GitHub repository links on each case study are the source of truth. Please review every date, role description and achievement before publishing.

## Deployment

The current GitHub Pages site is served from the repository's production branch. Develop and review this redesign on `portfolio-rebuild`; do not merge it into `main` until it has been tested and approved. After merge, verify the live URL and all outbound links.
