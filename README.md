<p align="center"><a href="https://solarityai.com"><img src="docs/assets/solarity-ai-logo.png" alt="Solarity AI" height="44"></a></p>
<p align="center"><b>by <a href="https://solarityai.com">Solarity AI</a>™</b> · Always Better.</p>

# LLM IQ Leaderboard

**Live demo:** https://solarity-ai.github.io/llm-iq-leaderboard/

[![LLM IQ Leaderboard: one IQ-style number for every frontier model and every thinking mode, with sources](og.png)](https://solarity-ai.github.io/llm-iq-leaderboard/)

<!-- solarity-loc:start -->
![~1,800 lines of code](.github/badges/lines-of-code.svg)
<!-- solarity-loc:end -->

One IQ-style number for each of 10 closed and 10 open-weight language models, the highest scoring of each kind on this scale, for every thinking mode they offer.

## Top 3 on 2026-11-10

From the data in this repository; the live site shows the date of its own data:

| # | Model | Best mode | IQ |
| --- | --- | --- | --- |
| 1 | Claude Fable 5.2 (Anthropic) | max | 139 |
| 2 | Gemini 4 Carbon (Google) | high | 136 |
| 3 | Claude Opus 5.5 (Anthropic) | max | 135 |

Highest-scoring open-weight model on this scale: Kimi K3.1 Pro (Moonshot), thinking mode, IQ 128.

## Start it with 1 command

```
npm start
```

It needs Node 22 or later and nothing else, and serves the board at http://localhost:8080. `npm start -- --check` loads every page once and stops.

[What is proven](docs/what-is-proven.md) lists each claim with its test, and what has no proof yet.

## How scores are made

- Each mode's [Artificial Analysis](https://artificialanalysis.ai/) Intelligence Index converts to IQ with `IQ = 100 + 0.6 × index`.
- Where [TrackingAI](https://www.trackingai.org/home) tested that exact model and mode on its offline IQ test, the score is the average of the two.
- Release months come from Artificial Analysis. Parameter counts are the labs' own figures for open-weight models and marked estimates for closed ones.

## How it stays current

The `Site` workflow (`.github/workflows/site.yml`) runs on demand (Actions → Site → Run workflow, or `gh workflow run site.yml`):

1. `npm run update` pulls every model and mode from the Artificial Analysis free Data API and merges it into `data/models.json`. New models are classified open or closed by the rules in `scripts/update-from-aa.mjs`; any it can't classify are held back and listed in a GitHub issue.
2. `npm run build` regenerates `data.js` (the top 10 of each kind) and stamps cache-busting versions on the page's assets.
3. `npm test` must pass; the workflow pushes the changes to a `data/refresh-<run id>` branch, opens a pull request and squash-merges it, then deploys the site to GitHub Pages. While the org setting that lets GitHub Actions open pull requests is off, it pushes to `main` directly instead.

The refresh needs a free Artificial Analysis API key stored as the repository secret `AA_API_KEY` (Settings → Secrets and variables → Actions). Without it the workflow still tests and deploys, but scores stay as last committed.

Curated by hand in `data/models.json`: parameter counts for new models, TrackingAI results, and the display names that group a model's modes (`aaNames`).

## Develop

Requires Node 22 or later (see `.nvmrc`); no dependencies to install.

| Command | What it does |
| --- | --- |
| `npm start` | Serves the site at http://localhost:8080 (set `PORT` to change it) |
| `npm test` | Runs the test suite |
| `npm run build` | Regenerates `data.js` from `data/models.json` and stamps asset versions |
| `npm run check` | The verify command: build, tests, and a check that generated files are committed. CI (`ci.yml`) runs it on every pull request that changes a file other than `*.md` or `LICENSE`; after a docs-only change, run it yourself |
| `npm run update` | Refreshes scores from Artificial Analysis (needs `AA_API_KEY`) |

After editing `data/models.json`, run `npm run build` and commit the regenerated files.

Data: Artificial Analysis (attribution required by their API terms) and TrackingAI.

## License

Free to download and use, personally or inside your organization, under the [Solarity AI Use License](LICENSE). Selling, redistributing or publishing modified versions needs written permission from Solarity AI LLC.

The scores come from Artificial Analysis and TrackingAI under their own terms.

---
Made by [Solarity AI](https://solarityai.com) · Always Better.
© 2026 Solarity AI LLC. Solarity AI™ and the Solarity AI logo are trademarks of Solarity AI LLC. Free to use under the [Solarity AI Use License](LICENSE); see [TRADEMARKS.md](TRADEMARKS.md).
