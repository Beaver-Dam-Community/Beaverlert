# Usage flow

How a learner goes from `git clone` to a graded exam. Everything runs on the learner's own machine and cloud account.

## Requirements

- Docker (with Docker Compose)
- An AWS account dedicated to labs, with a CLI profile configured

## Flow

1. **Clone and enter the repo**
   ```
   git clone https://github.com/Beaver-Dam-Community/Beaverlert
   cd Beaverlert
   ```
2. **Start the web**
   ```
   docker compose up -d
   ```
   Open http://localhost:8080.
3. **Pick a scenario on the web.** Each scenario page shows the briefing and the commands to run:
   ```
   ./beaverlert apply <scenario>
   ./beaverlert attack <scenario>
   ```
4. **Build the lab and launch the attack** from the terminal, as the scenario page shows. Set up detection before running `attack`.
5. **Open the exam.** After investigating, click **Grade my answers** on the scenario page. It opens an exam-style answer sheet.
6. **Answer the questions**: multiple choice, short answer, ordering the attack timeline, and so on.
7. **Submit.** Click **Grade** to score the sheet.
8. **Review and clean up.** The result page shows the score, an explanation for every question, and the cleanup command:
   ```
   ./beaverlert destroy <scenario>
   ```

## Components

| Piece | Role |
|---|---|
| `web` container | Scenario pages, exam sheets, grading, explanations |
| `db` container | Lab state, attack run logs, submissions |
| `./beaverlert` | CLI wrapper in the repo root. Runs Terraform and the attack engine inside a container (`docker compose run cli …`), so the learner does not install Terraform or Python |

The web and the CLI share the database, so a scenario page can show whether its lab is deployed and whether the attack has run.

## Scenario exam

Each scenario ships an `exam.yaml` with its questions, answers and explanations. Questions can be:

- **Multiple choice**: e.g. "Which service was the initial access vector?"
- **Short answer**: e.g. "Name the IAM user the attacker created."
- **Ordering**: put attack steps in the order they happened.
- **Run-specific**: answers that differ per run (attacker IP, timestamps, generated resource names) are filled in from the attack engine's run log.

The web never shows answers before the learner submits. Because everything is local, a determined learner can still read `exam.yaml`; that is acceptable for a self-study tool. Answers are encoded so they are not spoiled by accident.
