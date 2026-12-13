# web

Beaverlert's scroll-driven home page, implemented with HTML, CSS, and JavaScript. The supplied mascot and wordmark are stored in `assets/`.

## Run locally

From the repository root:

```sh
docker compose up -d --build
```

Open http://localhost:8080. To stop the server, run `docker compose down`.

Without Docker:

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory web
```

## Features

- Independent Home, Scenarios, Results, and GitHub navigation, with a compact layout on mobile
- Five scroll checkpoints with current-section markers and keyboard-accessible labels
- A single mascot scales down on the opening scroll, then stays fixed while side panels enter and exit; includes an example score counter
- Korean and English UI, with the language preference saved locally
- Command copying and two manual chapters: scenario selection and question solving
- Keyboard navigation and support for reduced motion

This is a frontend preview. The scenario list is empty until playable scenarios are available; deployment, attack execution, real exams, and backend grading are not connected. The displayed score of 84 on the home page is an example, independent of actual grading.


## Pages and result data

- `index.html`: the scroll-driven home; checkpoints do not change the sidebar selection.
- `scenarios.html`: scenario list (currently an empty state; `_template` is not a playable scenario).
- `results.html`: current scenario score. No history displays `0 / 0`.

The result page reads `beaverlert-progress` from local storage. The future grading flow should write `{ "scenarioTitle": "…", "questions": [{ "points": 10, "graded": true, "awarded": 7 }] }`. The numerator sums awarded points on graded questions, clamped to each question's points; the denominator sums all question points, including ungraded questions. The home demo does not write real grading records.


## Mascot assets

- `assets/beaver.svg`: the finalized mascot used by the website and favicon.
- `assets/beaver.png`: a transparent PNG export of the same finalized mascot (2624 × 2398).
- `assets/beaverlert-logo.png`: the wordmark used in the sidebar.

Unused originals, restoration candidates and their one-off processing scripts have been removed.
