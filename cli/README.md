# cli

The `beaverlert` command-line tool that drives a lab end to end.

Planned commands:

| Command | What it does |
|---|---|
| `beaverlert list` | List available scenarios |
| `beaverlert deploy <scenario>` | Build the lab infrastructure from `infra/` |
| `beaverlert attack <scenario> --pace human\|bot` | Start the attack replay from the attacker host |
| `beaverlert destroy <scenario>` | Tear down every resource the scenario created |
