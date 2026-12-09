---
toc_max_heading_level: 2
pagination_next: null
pagination_prev: null
---

# Replicated SDK release notes

This topic contains release notes for the [Replicated SDK](/vendor/replicated-sdk-overview). The release notes list new features, improvements, bug fixes, known issues, and breaking changes.

<!--RELEASE_NOTES_PLACEHOLDER-->
## 1.21.0<span data-release-version="1.21.0" />

Released on December 9, 2026

### Improvements {#improvements-1-21-0}
* The SDK API now returns built-in multi-node and disaster recovery license flags and identifies Embedded Cluster installations when cluster metadata is available.

### Bug Fixes {#bug-fixes-1-21-0}
* Prevents oversized instance tags from interrupting SDK license sync and instance reporting. The SDK rejects tag writes exceeding 64 KiB of serialized JSON and omits oversized tags already stored when contacting Replicated.
* Prevents superseded SDK pods from reporting their installed release during Helm rollouts while preserving license and custom metrics requests.
## 1.20.1<span data-release-version="1.20.1" />

Released on November 24, 2026

### Bug Fixes {#bug-fixes-1-20-1}
* Fixes a bug that caused Kubernetes Distribution of Embedded Cluster v3 to be reported as k0s.
## 1.20.0<span data-release-version="1.20.0" />

Released on November 20, 2026

### Improvements {#improvements-1-20-0}
* Events and custom metrics are no longer limited to 4000.
## 1.19.14

Released on October 28, 2026

### Bug Fixes {#bug-fixes-1-19-14}
* Fixes an issue where the Replicated SDK pod could exit with "concurrent map iteration and map write" when instance reports ran during pod churn, such as node loss, rollouts or upgrades.
## 1.19.12

Released on October 12, 2026

### Improvements {#improvements-1-19-12}
* Updates Helm from v3.21.4 to v3.22.0 and Kubernetes libraries from v0.37.0 to v0.37.1.
* Updates Go dependencies.

## 1.19.10

Released on August 18, 2026

### Improvements {#improvements-1-19-10}
* Resolves GO-2026-6180 and GO-2026-6179 CVEs.

## 1.19.9

Released on August 14, 2026

### Improvements {#improvements-1-19-9}
* Updates Go dependencies to address several CVEs.

## 1.19.8

Released on July 31, 2026

### Bug fixes {#bug-fixes-1-19-8}
* Fixes an issue where setting `nameOverride` (or declaring the Replicated SDK chart as an aliased subchart) rebranded the Kubernetes object names but not the container, volume, and volumeMount names in the rendered Deployment. These pod spec fields are now wired to the same `replicated.name` helper, so the override applies consistently.

## 1.19.7

Released on July 13, 2026

### Improvements {#improvements-1-19-7}
* Updates Go dependencies to address several CVEs.

## 1.19.6

Released on June 8, 2026

### Improvements {#improvements-1-19-6}
* Updates dependencies to address several CVEs.

## 1.19.5

Released on May 26, 2026

### Improvements {#improvements-1-19-5}
* Updates `github.com/containerd/containerd` from v1.7.30 to v1.7.32, which addresses [CVE-2026-46680](https://github.com/containerd/containerd/security/advisories).

## 1.19.4

Released on May 12, 2026

### Improvements {#improvements-1-19-4}
* Updates Kubernetes libraries from v0.35.4 to v0.36.0.

## 1.19.3

Released on April 20, 2026

### Bug fixes {#bug-fixes-1-19-3}
* Fixes an issue where the SDK Helm chart still created the `<release-name>-supportbundle` Secret when `readOnlyMode` was enabled. Read-only mode now skips creation of both chart-managed support bundle secrets: `replicated-support-metadata` and `<release-name>-supportbundle`.

### Improvements {#improvements-1-19-3}
* Updates Kubernetes libraries from v0.35.3 to v0.35.4.
* Updates `go.opentelemetry.io/otel/sdk` from v1.40.0 to v1.43.0.

## 1.19.2

Released on April 16, 2026

### Improvements {#improvements-1-19-2}
* Updates Helm from 3.20.1 to 3.20.2.
* Updates Go from 1.26.1 to 1.26.2.

## 1.19.1

Released on April 7, 2026

### Bug fixes {#bug-fixes-1-19-1}
* Fixes an issue where the "Enable mock data for development" checkbox in the Vendor Portal did not reliably disable mock mode for development licenses. By default, the SDK now disables mock data when the `integration-enabled` key is absent from the `replicated` secret. Also, the Helm chart template now always writes the `integration-enabled` key explicitly.

### Improvements {#improvements-1-19-1}
* Switches to the GA `discovery.k8s.io/v1` EndpointSlice API for service status discovery, replacing the legacy Endpoints API.
* Adds support for specifying the replicated-sdk image by digest.

## 1.19.0

Released on April 2, 2026

### New features {#new-features-1-19-0}
* Adds a `readOnlyMode` Helm value that prevents the SDK from creating or updating Kubernetes secrets at runtime. When enabled, the SDK RBAC Role is reduced to read-only permissions, write API endpoints return `422 Unprocessable Entity`, and the `replicated-support-metadata` Secret is not created. Custom app metrics are still synced to Replicated APIs when the cluster has internet access. For more information, see [Enable Read-Only Mode](/vendor/replicated-sdk-customizing#read-only-mode) in _Customize the Replicated SDK_.

## 1.18.2

Released on March 23, 2026

### Improvements {#improvements-1-18-1}
* The SDK image is now built with apk.cve0.io packages.

## 1.18.1

Released on March 23, 2026

### Improvements {#improvements-1-18-1}
* Updates Kubernetes libraries from v0.35.2 to v0.35.3.
* Updates google.golang.org/grpc from v1.72.2 to v1.79.3.

## 1.18.0

Released on March 13, 2026

### New features {#new-features-1-18-0}
* Adds `POST /api/v1/supportbundle/metadata` and `PATCH /api/v1/supportbundle/metadata` endpoints for configuring support bundle metadata. See [POST /supportbundle/metadata](/reference/replicated-sdk-apis#post-supportbundlemetadata) and [PATCH /supportbundle/metadata](/reference/replicated-sdk-apis#patch-supportbundlemetadata) in _Replicated SDK API_.

## 1.17.1

Released on March 5, 2026

### Improvements {#improvements-1-17-1}
* Removes the `isSupportBundleUploadSupported` license entitlement requirement from the support bundle upload endpoint. All licenses can now upload support bundles through the SDK.

## 1.17.0

Released on March 4, 2026

### New features {#new-features-1-17-0}
* Adds a `POST /api/v1/supportbundle` endpoint that allows uploading support bundles through the SDK. See [POST /supportbundle](/reference/replicated-sdk-apis#post-supportbundle) in _Replicated SDK API_.

### Improvements {#improvements-1-17-0}
* Updates Kubernetes libraries from v0.35.0 to v0.35.2.

## 1.16.0

Released on February 10, 2026

### Improvements {#improvements-1-16-0}
* Embedded Cluster versions added to reporting data.

## 1.15.0

Released on February 5, 2026

### New features {#new-features-1-15-0}
* Adds the ability to not create `enterprise-pull-secret` by setting [`createPullSecret: false`](https://github.com/replicatedhq/replicated-sdk/blob/1.15.0/chart/values.yaml#L181). By default, `createPullSecret` is set to `true`.

## 1.14.0

Released on January 27, 2026

### Bug fixes {#bug-fixes-1-14-0}
* Fixes a bug where custom metrics reporting would fail when minimal RBAC was enabled.

## 1.13.0

Released on January 23, 2026

### New features {#new-features-1-13-0}
* Adds support for high availability (HA) deployments by setting [`replicaCount`](https://github.com/replicatedhq/replicated-sdk/blob/1.13.0/chart/values.yaml#L5) to a value greater than 1. When HA mode is enabled, you can configure pod anti-affinity and pod disruption budgets with the [`highAvailability`](https://github.com/replicatedhq/replicated-sdk/blob/1.13.0/chart/values.yaml#L8) configuration. For more information, see [Configure High Availability](/vendor/replicated-sdk-customizing#high-availability).

## 1.12.2

Released on Janurary 14, 2026

### Improvements {#improvements-1-12-6}
* Updates Helm from v3.19.2 to v3.19.4.
* Updates Kubernetes from v1.34.2 to v1.35.0.
* Updates go from 1.24.6 to 1.25.0.

## 1.12.1

Released on December 3, 2025

### Improvements {#improvements-1-12-1}
* Updates the license signature verification code to improve behavior when unsigned data has been changed.

## 1.12.0

Released on November 26, 2025

### New features {#new-features-1-12-0}
* Adds the customer ID to the response of the `/license/info` endpoint.

## 1.11.2

Released on November 21, 2025

### Bug fixes {#bug-fixes-1-11-2}
* Fixed an issue where the `enterprise-pull-secret` secret did not respect namespace overrides.

## 1.11.1

Released on November 17, 2025

### Improvements {#improvements-1-11-1}
* Updates Helm from v3.19.0 to v3.19.2.
* Updates Kubernetes from v1.34.1 to v1.34.2.
* Updates containerd from v1.7.28 to v1.7.29.

## 1.11.0

Released on November 5, 2025

### New features {#new-features-1-11-0}
* Adds support for configuring image pull secrets with [`values.global.imagePullSecrets`](https://github.com/replicatedhq/replicated-sdk/blob/1.11.0/chart/values.yaml#L8) as well as the existing [`values.replicated.imagePullSecrets`](https://github.com/replicatedhq/replicated-sdk/blob/1.11.0/chart/values.yaml#L167).
* Adds an image pull secret, titled `enterprise-pull-secret`.

## 1.10.0

Released on October 29, 2025

### New features {#new-features-1-10-0}
* Adds support for configuring a proxy for the SDK with [`proxy`](https://github.com/replicatedhq/replicated-sdk/blob/1.10.0/chart/values.yaml#L315). For more information, see [Proxy Configuration](/vendor/replicated-sdk-customizing#proxy).
* Enables the use of `kots.io/v1beta2` licenses.

## 1.9.0

Released on October 16, 2025

### New features {#new-features-1-9-0}
* Adds support for reporting all running images in a cluster with [`reportAllImages`](https://github.com/replicatedhq/replicated-sdk/blob/1.9.0/chart/values.yaml#L307). For more information, see [Report All Images](/vendor/replicated-sdk-customizing#report-all-images).

### Improvements {#improvements-1-9-0}
* Enables `reportAllImages` automatically for Embedded Cluster installations.
* Compares images using only the trailing name segments, so `alpine/curl:latest` matches `proxy.replicated.com/myapp/docker/alpine/curl:latest` and `private-registry.app.com/alpine/curl:latest`.
* Improves image name reporting by using the image name from the container spec when available.

## 1.8.1

Released on October 8, 2025

### Improvements {#improvements-1-8-1}
* Updates Helm from v3.18.4 to v3.19.0.
* Updates Kubernetes from v1.33.3 to v1.34.1.
* Resolves vendor-portal empty namespace linter warnings for replicated-support-bundle.

## 1.8.0

Released on August 12, 2025

### New features {#features-1-8-0}
* Adds reporting of in-use digests of app images.

### Improvements {#improvements-1-8-0}
* Expands the Minimal RBAC role to include the ability to list and watch pods within the namespace.

## 1.7.2

Released on August 5, 2025

### Improvements {#improvements-1-7-2}
* Updates the default Minimal RBAC role to allow accessing the replicated-sdk configmap.

## 1.7.1

Released on July 10, 2025

### Improvements {#improvements-1-7-1}
* Updates Helm from v3.18.3 to v3.18.4.

## 1.7.0

Released on Jun 20, 2025

### Improvements {#improvements-1-7-0}
* Updates the registry to point to a new proxy endpoint for improved performance and reliability.
* Adds support adding a liveness probe to the SDK deployment with the [`livenessProbe`](https://github.com/replicatedhq/replicated-sdk/blob/1.7.0/chart/values.yaml#L106) Helm value.
* Adds support for a RBAC role with reduced scope with the [`minimalRBAC`](https://github.com/replicatedhq/replicated-sdk/blob/1.7.0/chart/values.yaml#L301) Helm value. For more information, see [Minimal RBAC](/vendor/replicated-sdk-customizing#minimal-rbac) in _Customizing the Replicated SDK_.

## 1.6.0

Released on Jun 9, 2025

### Improvements {#improvements-1-6-0}
* Adds support for providing a TLS cert and key with the [`tlsCertSecretName`](https://github.com/replicatedhq/replicated-sdk/blob/1.6.0/chart/values.yaml#L280) Helm value.

## 1.5.1

Released on Apr 16, 2025

### Improvements {#improvements-1-5-1}
* Changed the default location of the image this chart uses to be registry.replicated.com/library/replicated-sdk-image. This is anonymous and will support custom domains.

## 1.5.0

Released on April 7, 2025

### New features {#new-features-1-5-0}
* Adds support for setting custom annotations across all resources with the [`commonAnnotations`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L16) Helm value.
* Adds support for configuring container resource requirements with the [`resources`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L93) Helm value.
* Adds support for customizing the readiness probe configuration with the [`readinessProbe`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L79) Helm value.
* Adds support for mounting custom volumes with the [`extraVolumes`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L115) and [`extraVolumeMounts`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L125) Helm values.
* Adds support for init containers with the [`initContainers`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L104) Helm value.
* Adds support for host settings including [`hostNetwork`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L171C1-L171C8), [`hostIPC`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L175), and [`hostAliases`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L179).
* Adds support for advanced scheduling with the [`topologySpreadConstraints`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L188) Helm value.
* Adds support for priority configuration with the [`priorityClassName`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L199) and [`schedulerName`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L203) Helm values.
* Adds support for using existing secrets with the [`existingSecret`](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl#L134) Helm value.

### Improvements {#improvements-1-5-0}
* Improves template organization with reusable helper functions.
* Consolidates related configuration sections in templates.
* Adds comprehensive documentation for all configuration options. See [values.yaml.tmpl](https://github.com/replicatedhq/replicated-sdk/blob/1.5.0/chart/values.yaml.tmpl) in the replicated-sdk repository in GitHub.

## 1.4.0

Released on April 1, 2025

### New features {#new-features-1-4-0}
* Adds support for setting `nodeSelector` for the Replicated SDK deployment via the `nodeSelector` Helm value.

## 1.3.0

Released on March 27, 2025

### Bug fixes {#bug-fixes-1-3-0}
* Fixes an issue where the `replicatedAppDomain` Helm value wasn't consistently applied across all API calls to replicated.app.

## 1.2.0

Released on March 11, 2025

### New features {#new-features-1-2-0}
* Adds a `replicatedAppDomain` Helm value to the SDK Helm chart for configuring the domain used by the Replicated app service. This value defaults to `replicated.app` if neither the `replicatedAppDomain` Helm value nor the `replicatedAppEndpoint` from the Replicated registry is provided.

## 1.1.1

Released on February 19, 2025

### Improvements {#improvements-1-1-1}
* Addresses CVE-2025-0665, CVE-2025-0725, and CVE-2024-12797

## 1.1.0

Released on February 4, 2025

### New features {#new-features-1-1-0}
* Adds the ability to pass custom labels to the Replicated SDK Helm Chart via the `commonLabels` and `podLabels` Helm values. For more information, see [Add Custom Labels](/vendor/replicated-sdk-customizing#add-custom-labels) in _Customizing the Replicated SDK_.

## 1.0.0

Released on December 23, 2024

This release removes the pre-release from the version number.

## 1.0.0-Beta.33

Released on December 23, 2024

### New features {#new-features-1-0-0-beta-33}
* Adds support for setting `affinity` for the Replicated SDK deployment
* Adds `/app/status` [API](/reference/replicated-sdk-apis) that returns detailed application status information. 
* Adds support for mocking channelID, channelName, channelSequence, releaseSequence in current release info returned by /app/info API.

### Bug fixes {#bug-fixes-1-0-0-beta-33}
* Fixes a bug that could result in an instance being reported as unavailable if the application includes an Ingress resource.

## 1.0.0-Beta.32

Released on December 9, 2024

### Bug fixes {#bug-fixes-1-0-0-beta-32}
* Fixes an issue that caused [custom metrics](/vendor/custom-metrics#configure-custom-metrics) to not be collected.

## 1.0.0-Beta.31

Released on October 17, 2024

### New features {#new-features-1-0-0-beta-31}
* Adds support for specifying ClusterRole using the [clusterRole](/vendor/replicated-sdk-customizing#custom-clusterrole) key.

## 1.0.0-Beta.30

Released on October 16, 2024

### New features {#new-features-1-0-0-beta-30}
* Adds support for custom Certificate Authorities using the [privateCASecret](/vendor/replicated-sdk-customizing#custom-certificate-authority) key.

### Improvements {#improvements-1-0-0-beta-30}
* This release addresses CVE-2024-41110. 

## 1.0.0-Beta.29

Released on October 9, 2024

### New features {#new-features-1-0-0-beta-23}
* Adds support for setting individual image name component values instead of the entire image: registry, repository, and tag.

## 1.0.0-Beta.28

Released on September 20, 2024

### New features {#new-features-1-0-0-beta-23}
* Adds support for custom Certificate Authorities using the [privateCAConfigmap](/vendor/replicated-sdk-customizing#custom-certificate-authority) key.

## 1.0.0-Beta.27

Released on August 16, 2024

### Bug fixes {#bug-fixes-1-0-0-beta-27}
* Fixes an issue that caused k0s to be reported as the distribution for Embedded Clusters.

## 1.0.0-Beta.26

Released on July 31, 2024

### Bug fixes {#bug-fixes-1-0-0-beta-26}
* Fixes an issue that caused k8s minor version parsing errors to be logged repeatedly.

## 1.0.0-Beta.25

Released on July 3, 2024

### Bug fixes {#bug-fixes-1-0-0-beta-25}
* Various bug fixes and refactoring of tests.

## 1.0.0-Beta.24

Released on July 2, 2024

### Improvements {#improvements-1-0-0-beta-24}
* Adds caching and rate-limiting to the `/api/v1/app/custom-metrics` and `/api/v1/app/instance-tags` endpoints
* Adds a ten-second default timeout to the SDK's HTTP client

## 1.0.0-Beta.23

Released on June 21, 2024

### New features {#new-features-1-0-0-beta-23}
* Adds support for `PATCH` and `DELETE` methods on the [custom application metrics](/vendor/custom-metrics) endpoint: `/api/v1/app/custom-metrics`.

## 1.0.0-Beta.22

Released on June 12, 2024

### Improvements {#improvements-1-0-0-beta-22}
* The `/app/info` and `/license/info` endpoints now return additional app and license info, respectively.
* Updates the SDK's support bundle spec to extract license, app, history, and release information with an exec collector.

## 1.0.0-Beta.21

Released on June 6, 2024

### Bug fixes {#bug-fixes-1-0-0-beta-21}
* Fixes an issue where the replicated pod logs collector could fail in environments with namespace-restricted RBAC.

## 1.0.0-Beta.20

Released on May 14, 2024

### Bug fixes {#bug-fixes-1-0-0-beta-20}
* Fixes an issue where the namespace fields in the support bundle spec were not quoted, which caused the linter to show schema warnings.

## 1.0.0-Beta.19

Released on April 26, 2024

### New features {#new-features-1-0-0-beta-19}
* Adds Supply-chain Levels for Software Artifacts (SLSA) generation for the Replicated SDK image.

   For example, you can run the following to validate the attestation for the SDK image:
   ```bash
   cosign download attestation replicated/replicated-sdk:VERSION | jq -r .payload | base64 -d | jq
   ```
   Where `VERSION` is the target version of the SDK.

   You can also search Sigstor using Rekor at https://search.sigstore.dev/

## 1.0.0-Beta.18

Released on April 26, 2024

### Improvements {#improvements-1-0-0-beta-18}
* Updates the Replicated SDK image to resolve CVE-2024-2961 with high severity, and CVE-2023-6237, CVE-2024-24557, and CVE-2023-45288 with medium severity.

## 1.0.0-Beta.17

Released on April 8, 2024

### New features {#new-features-1-0-0-beta-17}
* Adds a new [`POST /app/instance-tags`](/reference/replicated-sdk-apis#post-appinstance-tags) endpoint that allows an application to programmatically send instance tags to the vendor portal.

## 1.0.0-Beta.16

Released on February 19, 2024

### New features {#new-features-1-0-0-beta-16}
* Adds support for running the SDK on ARM64 nodes.

## 1.0.0-Beta.15

Released on February 15, 2024

### Improvements {#improvements-1-0-0-beta-15}
* Upgrades the helm.sh/helm/v3 go module to 3.14.0 to resolve GHSA-7ww5-4wqc-m92c and GHSA-45x7-px36-x8w8 with medium severity.
* Upgrades the go version used to build the Replicated SDK to 1.21.7 to resolve CVE-2023-45285, CVE-2023-44487, CVE-2023-39325, and CVE-2023-39323 with high severity, and CVE-2023-39326, CVE-2023-39319, and CVE-2023-39318 with medium severity.

## 1.0.0-Beta.14

Released on February 5, 2024

### Improvements {#improvements-1-0-0-beta-14}
* Adds `fsGroup` and `supplementalGroups` to the default PodSecurityContext for the Replicated SDK deployment.

## 1.0.0-Beta.13

Released on January 2, 2024

### Improvements {#improvements-1-0-0-beta-13}
* Upgrades the helm.sh/helm/v3 go module to v3.13.3 to resolve CVE-2023-39325 and GHSA-m425-mq94-257g with high severity and CVE-2023-44487 and GHSA-jq35-85cj-fj4p with medium severity.

## 1.0.0-Beta.12

Released on November 6, 2023

### New features {#new-features-1-0-0-beta-12}
* Adds support for custom metrics in air gapped installs.

## 1.0.0-Beta.11

Released on October 30, 2023

### New features {#new-features-1-0-0-beta-11}
* Adds support for running in air gapped mode.
* Renames the `images.replicated` Helm value to `images.replicated-sdk`.

## 1.0.0-Beta.10

Released on October 13, 2023

### Improvements {#improvements-1-0-0-beta-10}
* Adds support for adding custom tolerations to the SDK deployment via the `tolerations` value.
* Status informers will no longer be automatically generated if the user explicitly passes an empty array for the `statusInformers` value.

### Bug fixes {#bug-fixes-1-0-0-beta-10}
* Fixes a bug that caused no status code to be returned from the custom metrics API requests.

## 1.0.0-Beta.9

Released on October 6, 2023

### Improvements {#improvements-1-0-0-beta-9}
* Adds support for setting additional environment variables in the replicated deployment via the `extraEnv` value.
* Updates the helm.sh/helm/v3 go module to v3.13.0 to resolve GHSA-6xv5-86q9-7xr8 with medium severity.

### Bug fixes {#bug-fixes-1-0-0-beta-9}
* Fixes an issue where data returned from API endpoints and instance reporting was outdated after a chart was upgraded.

## 1.0.0-Beta.8

Released on September 19, 2023

### Bug fixes {#bug-fixes-1-0-0-beta-8}
* Fixes an issue where the `replicated` Pod/API failed to come up due to the inability to generate status informers if the application contains empty YAML documents, or documents that only have comments.

## 1.0.0-Beta.7

Released on September 15, 2023

### Improvements {#improvements-1-0-0-beta-7}
* The [custom metrics](/vendor/custom-metrics#configure-custom-metrics) API no longer requires authorization header.

## 1.0.0-Beta.6

Released on September 7, 2023

### New features {#new-features-1-0-0-beta-6}

Renames the SDK's Kubernetes resources and the library SDK chart from `replicated-sdk` to `replicated` to better align with standard SDK naming conventions.

The `replicated-sdk` naming convention is still supported and existing integrations can continue to use `replicated-sdk` as the name of the SDK Kubernetes resources and SDK chart name. However, Replicated recommends that new integrations use the `replicated` naming convention.

To update the naming convention of an existing integration from `replicated-sdk` to `replicated`, do the following before you upgrade to 1.0.0-beta.6 to avoid breaking changes:

* Update the dependencies entry for the SDK in the parent chart:

   ```yaml
   dependencies:
   - name: replicated
     repository: oci://registry.replicated.com/library
     version: 1.0.0-beta.6
   ```

* Update any requests to the SDK service in the cluster to use `replicated:3000` instead of `replicated-sdk:3000`.

* Update any automation that references the installation command for integration mode to `helm install replicated oci://registry.replicated.com/library/replicated --version 1.0.0-beta.6`.

* If the SDK's values are modified in the `values.yaml` file of the parent chart, change the field name for the SDK subchart in the `values.yaml` file from `replicated-sdk` to `replicated`.

* Change the field name of any values that are provided at runtime to the SDK from `replicated-sdk` to `replicated`. For example, `--set replicated.integration.enabled=false`.

For more information, see [About the Replicated SDK](/vendor/replicated-sdk-overview).

## 1.0.0-Beta.5

Released on September 1, 2023

### New features {#new-features-1-0-0-beta-5}
* Adds support for sending [custom application metrics](/vendor/custom-metrics) via the `/api/v1/app/custom-metrics` endpoint.
* Adds support for installing the Helm chart via `helm template` then `kubectl apply` the generated manifests. Limitations to installing with this approach include:
  - The [app history endpoint](/reference/replicated-sdk-apis#get-apphistory) will always return an empty array because there is no Helm history in the cluster.
  - Status informers will not be automatically generated and would have to be provided via the [replicated-sdk.statusInformers](/vendor/insights-app-status#helm-cli-installations) Helm value.

## 0.0.1-Beta.4

Released on August 17, 2023

### New features {#new-features-0-0-1-beta-4}
* Adds support for OpenShift clusters.

### Improvements {#improvements-0-0-1-beta-4}
* Application updates returned by the `/api/v1/app/updates` endpoint show in order from newest to oldest.

## 0.0.1-Beta.3

Released on August 11, 2023

### Bug fixes {#bug-fixes-0-0-1-beta-3}
* Fixes an issue where generating a support bundle failed when using the Replicated SDK support bundle Secret in the Helm chart. The failure occurred due to a syntax issue where the `selector` field expected an array of strings instead of a map.

## 0.0.1-Beta.2

Released on August 4, 2023

### New features {#new-features-0-0-1-beta-2}
* Includes the application status as part of the [/app/info](/reference/replicated-sdk-apis#get-appinfo) endpoint response.

### Improvements {#improvements-0-0-1-beta-2}
* The replicated-sdk image is now built using a distroless base image from Chainguard, which significantly reduces the overall size and attack surface.

## 0.0.1-Beta.1

Released on July 28, 2023

### Improvements {#improvements-0-0-1-beta-1}
* Renames the SDK's Kubernetes resources and the library SDK chart from `replicated` to `replicated-sdk` to distinguish them from other replicated components.
