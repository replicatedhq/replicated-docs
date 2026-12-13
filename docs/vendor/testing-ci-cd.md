import TestRecs from "../partials/ci-cd/_test-recs.mdx"

# Test in CMX environments with CI/CD

This topic describes how to integrate Replicated Compatibility Matrix (CMX) into your CI/CD workflows.

## About using CMX with CI/CD

Replicated recommends that you integrate CMX into your CI/CD workflows to automate creating test environments, installing your application, and running tests.

If you distribute your application with the Replicated Platform, see [Recommended CI/CD workflows](/vendor/ci-workflows) for development and release workflows that create releases, channels, and customers and test installations with CMX. For more best practices, see [About integrating with CI/CD](/vendor/ci-overview).

## CMX-only development workflow {#cmx-only-workflow}

Use this workflow for an application that you test with CMX but don't distribute with the Replicated Platform. It runs on every commit to a branch other than `main`, and it doesn't create releases, channels, or customers in the Vendor Portal.

Add a job with the following steps:

1. Build your application.

1. Create a matrix of Kubernetes distributions and versions to test against. See the [`cluster create`](/reference/replicated-cli-cluster-create) Replicated CLI command. To list the distributions and versions that CMX currently offers, run [`cluster versions`](/reference/replicated-cli-cluster-versions).

    Set the `--ttl` flag so that each cluster is removed automatically if the job fails before it removes the cluster.

1. For each cluster, get its kubeconfig and install your application. See the [`cluster kubeconfig`](/reference/replicated-cli-cluster-kubeconfig) Replicated CLI command.

1. Run tests.

1. Remove the clusters when the tests complete. See the [`cluster rm`](/reference/replicated-cli-cluster-rm) Replicated CLI command.

### Replicated GitHub actions {#replicated-github-actions}

If your workflows already use the GitHub actions in the [replicatedhq/replicated-actions](https://github.com/replicatedhq/replicated-actions) repository, such as `create-cluster` and `remove-cluster`, they remain available. For new workflows, Replicated recommends the Replicated CLI commands above, which work on any CI/CD platform. See [Use GitHub Actions with Replicated](/vendor/ci-workflows-github-actions).

## Test script recommendations

Incorporating code tests into your CI/CD workflows is important for ensuring that developers receive quick feedback and can make updates in small iterations. Replicated recommends that you create and run all of the following test types as part of your CI/CD workflows:

<TestRecs/>
