# Contributing

Thank you for your interest in Beaverlert! 🦫

## Branching strategy

We use GitHub Flow with a single `main` branch.

- Keep `main` working at all times. Changes must be merged through PRs; direct pushes are not allowed.
- Create a branch from `main` for your work, then open a PR when it is ready.

| Prefix | Purpose | Example |
|---|---|---|
| `feat/` | New features (web, CLI, engine) | `feat/exam-page` |
| `fix/` | Bug fixes | `fix/destroy-leftover-sg` |
| `scenario/` | Scenario additions and updates | `scenario/s01-leaked-key` |
| `docs/` | Documentation | `docs/usage-flow` |
| `chore/` | Configuration, CI, dependencies | `chore/ci-terraform` |

## Rules for `main`

- PRs require at least one approving review.
- CI (`ci-pass`) must pass.
- All review conversations must be resolved before merging.
- Only squash merges are allowed to keep each PR to a single commit.
- Force pushes and branch deletion are prohibited.

## Commit messages

We recommend [Conventional Commits](https://www.conventionalcommits.org/en/).

```
feat: add attack ordering questions to the exam page
fix: remove security groups left behind after destroy
scenario: write the s01 attack playbook
docs: update README usage instructions
chore: add terraform validate to CI
```

## CI

Opening a PR automatically runs the following checks. All must pass for `ci-pass` to succeed.

| Check | Coverage |
|---|---|
| YAML lint | Syntax and style of all YAML files |
| Scenario structure | Required scenario files, `scenario.yaml` fields, and `exam.yaml` question formats |
| Terraform | Formatting with `terraform fmt` and validation with `terraform validate` |
| Secret scan | Committed secrets such as AWS keys (TruffleHog) |

## Contributing scenarios

1. Share your idea in a [scenario proposal issue](https://github.com/Beaver-Dam-Community/Beaverlert/issues/new/choose) first.
2. Copy `scenarios/_template/` to `scenarios/<scenario-id>/`. The `id` in `scenario.yaml` must match the folder name.
3. Before opening a PR, run `apply` → `attack` → `destroy` yourself and verify that no resources remain.
