# scenarios

One folder per scenario. Copy `_template/` to start a new one.

```
scenarios/<scenario-id>/
├── scenario.yaml   # metadata: title, difficulty, cloud, duration, MITRE ATT&CK techniques
├── README.md       # briefing shown to the learner (no spoilers)
├── infra/          # IaC that builds the lab (e.g. Terraform)
├── attack/         # attack playbook: ordered steps with timing
└── answer/         # answer key: attack path, timeline, IoCs (spoilers)
```

> `answer/` contains the solution. Learners should not open it before they submit.
