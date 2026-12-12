# cli

The `beaverlert` command-line tool that builds, attacks and destroys a lab. `./beaverlert` in the repo root runs it inside a container, so Terraform and Python do not need to be installed.

Planned commands:

| Command | What it does |
|---|---|
| `beaverlert apply <scenario>` | Build the lab infrastructure from `infra/` |
| `beaverlert attack <scenario> --pace human\|bot` | Start the attack replay from the attacker host |
| `beaverlert destroy <scenario>` | Tear down every resource the scenario created |
