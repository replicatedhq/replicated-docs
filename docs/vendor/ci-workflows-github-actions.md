# Use GitHub Actions with Replicated

This topic describes how to use the Replicated CLI in GitHub Actions workflows.

## Run Replicated CLI commands in GitHub Actions

Run Replicated CLI commands in GitHub Actions the same way that you run them on any CI/CD platform: install the CLI in a step, then run the commands from [Recommended CI/CD workflows](ci-workflows) in `run` steps. Replicated recommends the CLI for new workflows, because the same commands work on every CI/CD platform and on your own machine.

To set up a workflow:

1. Install the CLI on the runner. For Linux runners, see [Linux / Windows Subsystem for Linux (WSL)](/reference/replicated-cli-installing#linux-wsl2) in _Install the Replicated CLI_.

1. Store your service account token as a GitHub Actions secret, and pass it to the CLI in the `REPLICATED_API_TOKEN` environment variable. See [Set up credentials for CI/CD](ci-workflows#credentials) in _Recommended CI/CD workflows_.

1. Add `if: ${{ always() }}` to steps that remove test environments or archive channels and customers, so that they run even when an earlier step fails. See [Clean up CI resources](ci-workflows#cleanup).

## Replicated GitHub actions

Replicated also maintains GitHub actions for common tasks in the [replicatedhq/replicated-actions](https://github.com/replicatedhq/replicated-actions) repository. If your workflows already use these actions, they remain available. For the list of actions and their inputs, see the repository.
