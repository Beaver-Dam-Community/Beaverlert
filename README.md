# Beaverlert

**Hands-on incident response lab: deploy a vulnerable cloud environment, replay a real attack, and reconstruct the attacker's path.**

Beaverlert is an open-source training ground for incident response (IR). Projects like CloudGoat and WebGoat teach you how to attack. Beaverlert teaches the other side: something already happened in your environment, and your job is to find out exactly what.

> 🚧 **Status: early development.** The first scenario is being built. Nothing here is ready to run yet.

## Why

Most detection exercises stop at "did you catch the alert?". Real incident response asks much more:

- How did the attacker get in?
- Which accounts, hosts and cloud resources did they touch?
- How did they move from one to the next, and in what order?
- What did they take or change?

Beaverlert grades you on the **whole story**, not on a single alert.

## How it works

```
1. Pick a scenario     →  2. Deploy the lab      →  3. Get your defenses ready
                            (IaC, in your account)     (logging, SIEM, EDR...)

4. Launch the attack   →  5. Detect & respond    →  6. Submit your report
   (from an external host,   (investigate logs,        (attack path + timeline,
    human or bot pace)        contain the threat)       graded on the website)
```

1. **Pick a scenario.** Each scenario is a realistic incident with a known attack path.
2. **Deploy the lab.** Infrastructure as code builds the target environment in your own cloud account.
3. **Get ready.** Set up whatever detection you want to practice with before anything happens.
4. **Launch the attack.** The attack replay runs from a separate host outside the lab, so it looks like a real external attacker. Choose **human pace** (realistic pauses) or **bot pace** (automated, fast).
5. **Detect and respond.** Investigate the evidence and contain the threat.
6. **Submit your report.** Enter the entry point, the resources the attacker moved through, and the timeline on the Beaverlert website. Your answer is compared with the scenario's answer key.

## Repository layout

```
Beaverlert/
├── scenarios/        # One folder per scenario (infra, attack playbook, answer key)
│   └── _template/    # Copy this to start a new scenario
├── engine/           # Attack replay engine (human / bot pace)
├── cli/              # `beaverlert` command: deploy, attack, destroy
├── web/              # Website: scenario list, report submission, grading
└── docs/             # Architecture, scenario authoring guide, grading model
```

See [`scenarios/README.md`](scenarios/README.md) for the layout of a single scenario.

## ⚠️ Safety

- Beaverlert deploys **intentionally vulnerable** infrastructure. Use a dedicated sandbox account, never a production account.
- Running a lab creates real cloud resources that **cost money**. Always tear the lab down when you are done.
- Only launch attacks against labs you deployed yourself.

## Roadmap

- [ ] First scenario, end to end (deploy → attack → investigate → grade)
- [ ] `beaverlert` CLI
- [ ] Website with report submission and grading
- [ ] More scenarios

## Contributing

The project is just getting started. Ideas for scenarios and feedback are welcome in [Issues](https://github.com/Beaver-Dam-Community/Beaverlert/issues).

## License

To be decided.

---

Made by the [Beaver Dam Community](https://github.com/Beaver-Dam-Community) 🦫
