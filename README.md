# Beaverlert
<img width="1372" height="453" alt="Beaverlert" src="https://github.com/user-attachments/assets/7236215f-3e70-4327-aae9-872ed2cefea1" />

<br>
<br>

![beaverlert](https://img.shields.io/badge/beaverlert-incident%20response%20%7C%20lab-c0392b?style=flat-square)
![terraform](https://img.shields.io/badge/terraform-IaC-7B42BC?style=flat-square&logo=terraform&logoColor=white)
![docker](https://img.shields.io/badge/docker-compose-2496ED?style=flat-square&logo=docker&logoColor=white)
![aws](https://img.shields.io/badge/cloud-AWS-FF9900?style=flat-square&logo=amazonwebservices&logoColor=white)
![license](https://img.shields.io/badge/license-Apache%202.0-blue?style=flat-square)
![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)

[한국어](README.ko.md) | **English**

**Hands-on cloud incident response lab: deploy vulnerable infrastructure, replay a real attack, and reconstruct the attacker's path.**

Beaverlert is an open-source project for incident response (IR) practice. Something has already happened in your environment, and your job is to find out exactly what.

> 🚧 **Status: early development.** The first scenario is being built. Nothing here is ready to run yet.

## What is Beaverlert for?

Most detection exercises stop at "did you catch the alert?". Real incident response asks much more:

- How did the attacker get in?
- Which accounts, hosts and cloud resources did they touch?
- How did they move from one to the next, and in what order?
- What did they take or change?

Beaverlert grades you on whether you reconstruct the **entire attack sequence**, rather than detect a single alert.

## Usage

Requirements: Docker and an AWS account dedicated to labs.

```
git clone https://github.com/Beaver-Dam-Community/Beaverlert
cd Beaverlert
docker compose up -d # Start the web app: http://localhost:8080
```

1. **Pick a scenario** on the web. Its page shows the briefing and the commands to run.
2. **Build the lab and launch the attack.** Set up your detection before the attack starts.
   ```
   ./beaverlert apply <scenario> # Create infrastructure
   ./beaverlert attack <scenario> # Launch the attack
   ```
3. **Detect and respond.** Analyze logs and respond to threats.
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
├── engine/           # Attack replay engine
├── cli/              # `beaverlert` command: apply, attack, destroy
├── web/              # Local web (Docker): scenario pages, exam, grading
└── docs/             # Design documents, scenario authoring guide, grading approach
```

See [`scenarios/README.md`](scenarios/README.md) for the layout of a single scenario.

## ⚠️ Safety

- Beaverlert deploys **intentionally vulnerable** infrastructure. Use a dedicated sandbox account, never a production account.
- Running a lab creates real cloud resources that **cost money**. Always tear the lab down when you are done.
- Only launch attacks against labs you deployed yourself.

## Contributing

The project is just getting started. Ideas for scenarios and feedback are welcome in [Issues](https://github.com/Beaver-Dam-Community/Beaverlert/issues).

## License

Apache-2.0

---

Made by the [Beaver Dam Community](https://github.com/Beaver-Dam-Community) 🦫
