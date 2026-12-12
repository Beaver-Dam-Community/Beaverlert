# engine

Attack replay engine. Reads a scenario's attack playbook (`scenarios/<id>/attack/`) and runs each step against the deployed lab on a schedule, at either **human pace** (realistic pauses between steps) or **bot pace** (as fast as possible).

Runs from an attacker host outside the lab (for example, a separate EC2 instance), so the source IP looks external.
