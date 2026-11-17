# barka-bee.github.io

Personal page for Bar Kaduri: links, public sessions, public contributions and a research index.
Plain HTML, CSS and JavaScript. No build step, no dependencies, no third-party requests (fonts are self-hosted).

## Updating content

Everything on both pages comes from [`assets/data.js`](assets/data.js).

- **Add a session**: add an entry to `sessions`. Anything dated today or later shows under "Upcoming sessions" and moves to "Latest sessions" on its own once the date passes.
- **Add research**: add an entry to `research` with a `type` of `vuln`, `study` or `analysis`.
- **Add a contribution**: add an entry to `contributions`.
- **Add a deck**: put a reviewed PDF in `slides/` and set `slides` on its session. It then gets a Presentation button and appears on the slides page.

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Files

- `index.html`: home page
- `research/index.html`: research index
- `slides/index.html`: slides page, plus the deck PDFs
- `assets/site.css`, `assets/site.js`, `assets/data.js`: styles, rendering, content
- `assets/fonts/`: Anybody and Hanken Grotesk (SIL Open Font License)
