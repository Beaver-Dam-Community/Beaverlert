# scenarios

One folder per scenario. Copy `_template/` to start a new one.

```
scenarios/<scenario-id>/
├── scenario.yaml   # metadata: title, difficulty, cloud, duration, MITRE ATT&CK techniques
├── README.md       # briefing shown on the scenario page (no spoilers)
├── infra/          # IaC that builds the lab (Terraform), used by `beaverlert apply`
├── attack/         # attack playbook: ordered steps with timing, used by `beaverlert attack`
└── exam.yaml       # exam sheet: questions, answers, explanations, used by the web
```
