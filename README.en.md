# Beaverlert

[한국어](README.md) | **English**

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

Requirements: Docker and an AWS account dedicated to labs.

```
git clone https://github.com/Beaver-Dam-Community/Beaverlert
cd Beaverlert
docker compose up -d            # web at http://localhost:8080
```

1. **Pick a scenario** on the web. Its page shows the briefing and the commands to run.
2. **Build the lab and launch the attack.** Set up your detection before the attack starts.
   ```
   ./beaverlert apply <scenario>
   ./beaverlert attack <scenario>
   ```
3. **Investigate and respond.**
4. **Take the exam.** Click **Grade my answers** on the scenario page and fill in the answer sheet: multiple choice, short answer, and ordering the attack timeline.
5. **Review.** Get your score with an explanation for every question.
6. **Clean up.**
   ```
   ./beaverlert destroy <scenario>
   ```

See [docs/usage-flow.md](docs/usage-flow.md) for details.

## Repository layout

```
Beaverlert/
├── scenarios/        # One folder per scenario (infra, attack playbook, exam)
│   └── _template/    # Copy this to start a new scenario
├── engine/           # Attack replay engine (human / bot pace)
├── cli/              # `beaverlert` command: apply, attack, destroy
├── web/              # Local web (Docker): scenario pages, exam, grading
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
