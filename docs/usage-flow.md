# Usage flow (draft)

How a learner goes from `git clone` to a graded report. Everything runs on the learner's own machine and cloud account.

## Requirements

- Docker (with Docker Compose)
- An AWS account dedicated to labs, with a CLI profile configured

Terraform, Python and the web server all run inside containers, so nothing else needs to be installed.

## Flow

```
git clone https://github.com/Beaver-Dam-Community/Beaverlert && cd Beaverlert

./beaverlert init                     # start the web + DB containers, check AWS profile, set region and your IP
                                      # → web UI at http://localhost:8080
./beaverlert list                     # list scenarios
./beaverlert deploy s01               # build the lab (Terraform) and print the briefing
   … learner sets up detection: CloudTrail, SIEM, EDR …
./beaverlert attack s01 --pace human  # start an attacker EC2 outside the lab and replay the attack
   … learner investigates and responds …
   → http://localhost:8080: submit entry point, resources touched, timeline → graded
./beaverlert destroy s01              # delete the lab and the attacker EC2
./beaverlert down                     # stop the local containers
```

## Components

| Container | Role |
|---|---|
| `web` | Scenario list, lab status, report submission, grading |
| `db` | Lab state, attack run logs, submissions |
| `cli` | Runs Terraform and the attack engine. `./beaverlert` is a thin wrapper around `docker compose run cli …` |

The web UI and the CLI share the database, so the web UI can show which labs are deployed and whether an attack is running.

## Answers and grading

- **Fixed answers** (attack path, techniques used) live with each scenario and are loaded by the web container.
- **Per-run answers** (timestamps, attacker IP, generated resource names) come from the attack engine: it records every step it actually ran into the database.
- The web UI never shows answers before the learner submits. After submitting, the learner sees the grade and the full answer timeline.

Because everything is local, a determined learner can read the answer files. That is acceptable for a self-study tool (CloudGoat and WebGoat solutions are public too). Answer files are kept away from the learner's working paths and encoded so they are not spoiled by accident.
