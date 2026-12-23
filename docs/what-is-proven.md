# What is proven

Each claim of this project, with its proof. The tests are in [`tests/`](../tests) and run with `npm test`. [GitHub Actions](https://github.com/Solarity-AI/llm-iq-leaderboard/actions/workflows/ci.yml) runs them on every pull request that changes code or data.

| Claim | Proof | State |
| --- | --- | --- |
| A score is 100 + 0.6 × the Artificial Analysis index | `scoring.test.mjs`: "IQ maps the AA index linearly: 100 + 0.6 × index, rounded" | proven |
| Where TrackingAI tested that mode, the score is the average of the two | `scoring.test.mjs`: "a TrackingAI-tested mode averages the mapped score with the offline IQ" | proven |
| The board has 60 entries, 43 closed and 17 open, ranked by score | `scoring.test.mjs`: "leaderboard sizes: 60 overall, 43 closed, 17 open", "rows are ranked by IQ, ties broken by AA index" | proven |
| Every score links to its sources | `data.test.mjs`: "the evidence lists every source number with a link" | proven |
| Each model page shows a working that ends in the board's number | `data.test.mjs`: "each calculation ends in the board's IQ and never prints null, NaN or undefined" | proven |
| Only open-weight models claim a published size; the rest are marked as estimates | `data.test.mjs`: "only open-weight models claim disclosed parameter counts" | proven |
| A refresh refuses a broken or suspicious answer from the data source | `reliability.test.mjs`: "sanityCheck refuses a new major index version, too few rows, or a mass score jump" | proven |
| A new model is added or held for review when the refresh runs | `update.test.mjs`: "a new model appears the same day: classified ones are added, unknown ones held as pending" | proven |
| `npm start` serves the same files as the live site | `serve.test.mjs`, `privacy.test.mjs`; `npm start -- --check` loads the board, a model page and every file they name | proven |
| No cookies, no tracking, no requests to other sites | `privacy.test.mjs` (no third-party resources, same-origin fonts only) and the content policy checked in `security.test.mjs` | proven |

## Not proven yet

| Claim | What is missing | State |
| --- | --- | --- |
| The number is a human IQ | It is not one, and the site says so: it is an estimate of reasoning on an IQ-style scale | not proven |
| The factor 0.6 is the right one for every model | It is set by hand so that the strongest modes land near TrackingAI's offline results; no fit over all models is published | not proven |
| Sizes of closed models | Their makers do not publish them; the site marks them as rough estimates, accurate to a factor of about 2 at best | not proven |
| These are the 20 strongest models | The order depends on 1 index and another benchmark can give another list, so the README and the site no longer say it | not proven |
