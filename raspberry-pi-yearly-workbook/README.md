# Raspberry Pi agent workbook

Fifty-two illustrated weeks that take a bare Raspberry Pi 3 B+ from a blank memory card to a finished project, with an AI agent as its brain.

- **Open the book:** `index.html` in a browser. Ticks are remembered in that browser only.
- **Start here:** `lessons/0001-lock-the-pi.html`, then `lessons/0002-the-first-answer.html`.
- **Print and keep:** `reference/bench-card.html`.
- **The harness:** `brain/`. Python standard library only, works with any OpenAI-compatible API that supports tool calling. Settings are in `env.example`. Test it with `python3 -m unittest -v` inside that folder; no key or Pi needed.
- **For a teaching agent:** `MISSION.md`, `NOTES.md`, `RESOURCES.md`.

Never commit `.env`.

## How it was made

With three skills: `year-mastery-visual-book` for the structure, [`teach`](https://github.com/mattpocock/skills) for the lessons, recall questions, mission and sources, and [`antialgorithm`](https://github.com/mankidev/antialgorithm) for the look and the project choices.
