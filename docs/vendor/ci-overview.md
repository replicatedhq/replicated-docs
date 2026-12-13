import TestRecs from "../partials/ci-cd/_test-recs.mdx"

# About integrating with CI/CD

This topic provides an introduction to integrating Replicated CLI commands in your continuous integration and continuous delivery (CI/CD) pipelines, including Replicated's best practices and recommendations. The CLI works on any CI/CD platform, and you can run the same commands on your own machine before you add them to a pipeline.

## Overview

Using CI/CD workflows to automatically compile code and run tests improves the speed at which teams can test, iterate on, and deliver releases to customers. When you integrate Replicated CLI commands into your CI/CD workflows, you can automate the process of deploying your application to test environments, rather than needing to manually create and then archive channels, customers, and environments for testing.

You can also include continuous delivery workflows to automatically promote a release to a shared channel in your Replicated team. This allows you to more easily share releases with team members for internal testing and iteration, and then to promote releases when they are ready to be shared with customers.

## Best practices and recommendations

The following are Replicated's best practices and recommendations for CI/CD:

* Include unique workflows for development and for releasing your application. This allows you to run tests on every commit, and then to promote releases to internal and customer-facing channels only when ready. For more information about the workflows that Replicated recommends, see [Recommended CI/CD Workflows](ci-workflows).

* Integrate Replicated Compatibility Matrix (CMX) into your CI/CD workflows to test installations. CMX creates Kubernetes clusters, such as OpenShift, GKE, and EKS, for testing Helm installations, and Linux VMs for testing Embedded Cluster installations. For more information, see [About CMX](testing-about).

* Use Replicated CLI commands in your workflows, including on GitHub Actions. If your workflows already use the Replicated GitHub actions, they remain available. See [Use GitHub Actions with Replicated](/vendor/ci-workflows-github-actions).

* Archive the channels and customers that your workflows create when the work that needed them is done, including when a run fails. For more information, see [Clean up CI resources](/vendor/ci-workflows#cleanup) in _Recommended CI/CD workflows_.

* To help show you are conforming to a secure supply chain, sign all commits and container images. Additionally, provide a verification mechanism for container images.

* Give each pipeline its own service account with a custom RBAC policy that allows only what the pipeline does, including archiving the channels and customers it creates. If releases to customers go through a separate approval, you can deny promotion to your customer-facing channels so that the pipeline can test releases without releasing to customers. See [Set up credentials for CI/CD](/vendor/ci-workflows#credentials) in _Recommended CI/CD workflows_.

* Incorporating code tests into your CI/CD workflows is important for ensuring that developers receive quick feedback and can make updates in small iterations. Replicated recommends that you create and run all of the following test types as part of your CI/CD workflows:
    <TestRecs/>