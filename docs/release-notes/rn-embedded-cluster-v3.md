---
toc_max_heading_level: 2
pagination_next: null
pagination_prev: null
---

# Embedded Cluster v3 release notes

This topic contains release notes for the [Replicated Embedded Cluster v3](/embedded-cluster/v3/embedded-overview) installer. The release notes list new features, improvements, bug fixes, known issues, and breaking changes.

Additionally, these release notes list the versions of Kubernetes that are available with each version of Embedded Cluster.

<!--RELEASE_NOTES_PLACEHOLDER-->

## 3.25.5<span data-release-version="3.25.5" />

Released on December 31, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.25.5+k8s-1.37</td>
    <td id="center">3.25.5+k8s-1.36</td>
    <td id="center">3.25.5+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### Bug Fixes {#bug-fixes-3-25-5}
* Embedded Cluster now stores authenticated proxy URLs for the Replicated SDK in a Kubernetes Secret.

## 3.25.4<span data-release-version="3.25.4" />

Released on December 24, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.25.4+k8s-1.37</td>
    <td id="center">3.25.4+k8s-1.36</td>
    <td id="center">3.25.4+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### Improvements {#improvements-3-25-4}
* Updates the SeaweedFS Helm chart to 4.59.0 (SeaweedFS 4.59), the OpenEBS Helm chart to 4.6.2, and the bundled registry to 3.1.2.

### Bug Fixes {#bug-fixes-3-25-4}
* Select **Disable S3 checksums** in Disaster Recovery or the restore wizard if your S3-compatible storage rejects uploads with checksums.
* Fixed a bug where application preflights ran on the host instead of inside the Kubernetes cluster.

## 3.25.3<span data-release-version="3.25.3" />

Released on December 23, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.25.3+k8s-1.37</td>
    <td id="center">3.25.3+k8s-1.36</td>
    <td id="center">3.25.3+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### Bug Fixes {#bug-fixes-3-25-3}
* Upgrades from Embedded Cluster v2 to v3 check every controller and worker for cgroup v2 before conversion. If any node uses cgroup v1 or cannot be verified, the upgrade stops and identifies the affected node.

## 3.25.2<span data-release-version="3.25.2" />

Released on December 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.25.2+k8s-1.37</td>
    <td id="center">3.25.2+k8s-1.36</td>
    <td id="center">3.25.2+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-25-2}
* Added the `run-app-preflights` command, which reruns the deployed version's application preflight checks and prints the results as text or JSON.

### Improvements {#improvements-3-25-2}
* The Admin Console and headless installs and upgrades now show which application preflight check is running.
* Version history now shows the application preflight outcome for each version.
* Rerunning application preflight checks for the currently deployed version now reports the results to the Vendor Portal.
* Embedded Cluster v3 support bundles now include application preflight outcomes and detailed check results.

### Bug Fixes {#bug-fixes-3-25-2}
* Fixes PersistentVolumes on `openebs-hostpath` staying Released after their PVC is deleted, which left their data on the host.

## 3.25.1<span data-release-version="3.25.1" />

Released on December 14, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.25.1+k8s-1.37</td>
    <td id="center">3.25.1+k8s-1.36</td>
    <td id="center">3.25.1+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### Improvements {#improvements-3-25-1}
* Improves Admin Console speed and reduces load on primary nodes.

## 3.25.0<span data-release-version="3.25.0" />

Released on December 12, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.25.0+k8s-1.37</td>
    <td id="center">3.25.0+k8s-1.36</td>
    <td id="center">3.25.0+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-25-0}
* Adds ability to view Release notes for each version on the Versions page.
* Adds ability to view and rerun Application Preflight checks for each version on the Versions page.
* Adds ability to view Config options applied to each version on the Versions page.

### Bug Fixes {#bug-fixes-3-25-0}
* Fixes license type display in Admin Console.
* Fixes a bug that prevented replacing Community licenses in headless mode.

## 3.24.0<span data-release-version="3.24.0" />

Released on December 8, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.24.0+k8s-1.37</td>
    <td id="center">3.24.0+k8s-1.36</td>
    <td id="center">3.24.0+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-24-0}
* Adds support for rotating Service Account tokens.
* Adds support for moving instances on Community licenses to non-Community licenses.

### Bug Fixes {#bug-fixes-3-24-0}
* Hidden license fields are no longer shown on the License page in Admin Console.

## 3.23.0<span data-release-version="3.23.0" />

Released on December 4, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.23.0+k8s-1.37</td>
    <td id="center">3.23.0+k8s-1.36</td>
    <td id="center">3.23.0+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-23-0}
* Adds ability to skip preflight checks while they are running.

### Improvements {#improvements-3-23-0}
* When upgrading an application, user is now directed to upgrade controller nodes before upgrading worker nodes.

### Bug Fixes {#bug-fixes-3-23-0}
* Fixes a bug that caused the same application Preflight check to run and displayed multiple times, once per Helm chart.
* Fixed a bug that caused signature to be not included in `global.replicated.licenseFields` entries.

## 3.22.1<span data-release-version="3.22.1" />

Released on December 2, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.22.1+k8s-1.37</td>
    <td id="center">3.22.1+k8s-1.36</td>
    <td id="center">3.22.1+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### Bug Fixes {#bug-fixes-3-22-1}
* Fixes a bug that could cause image pull error for images that use `index.docker.io` in the name.

## 3.22.0<span data-release-version="3.22.0" />

Released on December 1, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.22.0+k8s-1.37</td>
    <td id="center">3.22.0+k8s-1.36</td>
    <td id="center">3.22.0+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-22-0}
* Adds ability to review Preflight Checks and ability to see deployment progress when deploying configuration changes.
* Host preflight templates now support IsInstall and IsUpgrade values to control when checks run.

### Improvements {#improvements-3-22-0}
* Shows when no app preflight checks run and logs warnings for skipped v1beta2 specs during installation and upgrades.
* Host preflight check results are now included in support bundles.

### Bug Fixes {#bug-fixes-3-22-0}
* Fixes an issue where rebooting a node during an application upgrade could leave the Helm release stuck in `pending-upgrade`.
* Fixes a bug that caused Replicated SDK pods to be deployed with namespace scoped instead of cluster scoped access.
* Fixes a bug that prevented Preflight status from being reported to Vendor Portal.
* Fixes a bug that could result in SupportBundle spec defined on release level to be ignored.

## 3.21.0<span data-release-version="3.21.0" />

Released on November 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.21.0+k8s-1.37</td>
    <td id="center">3.21.0+k8s-1.36</td>
    <td id="center">3.21.0+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-21-0}
* v2 to v3 upgrades now check inputs, release compatibility, required bundles, and primary-host requirements before converting the installation.
* Cgroup v2 requirement failures can no longer be bypassed.
* Adds `--node` parameter to allow creating correct cluster topology before deploying the application.

### Improvements {#improvements-3-21-0}
* Upgrade errors after v2 conversion now explain that the installation is already on v3.

### Bug Fixes {#bug-fixes-3-21-0}
* Fixes a bug that causes Embedded Cluster v2 to v3 upgrade to fail in headless mode on multi-node clusters.
* Fixed standalone host preflights to select upgrade checks on existing Embedded Cluster v2 nodes and distinguish installer-managed kernel settings from blocking failures.

## 3.20.1

Released on November 17, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.20.1+k8s-1.37</td>
    <td id="center">3.20.1+k8s-1.36</td>
    <td id="center">3.20.1+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-20-1}
* Adds support for running host preflight checks independently with `install run-preflights` and `join run-preflights`. This allows checking host requirements before installation or upgrade from kURL or Embedded Cluster v2.

### Bug Fixes {#bug-fixes-3-20-1}
* Fixed restore bootstrap continuing after cancellation.
* Fixes a bug that could prevent user from generating support bundle if Kubernetes API is not available.
* Bundled fio so host preflight disk-performance checks no longer require it to be installed separately.
* Fixes a bug that would prevent users from generating and downloading support bundles when Kubernetes API is not available.
* Fixes a bug that could prevent support bundle download via a load balancer in front of multiple controllers.

## 3.20.0

Released on November 16, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.20.0+k8s-1.37</td>
    <td id="center">3.20.0+k8s-1.36</td>
    <td id="center">3.20.0+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### Improvements {#improvements-3-20-0}
* Improves security posture by moving the majority of sensitive data from file system to Kubernetes Secrets.
* Removed fixed installation time limits and replaced the release download timeout with inactivity detection.

### Bug Fixes {#bug-fixes-3-20-0}
* Fixes a bug that could cause a node to use the wrong profile name or a profile name that does not exist, making the node transition into the `NotReady` state.
* Fixes a bug that caused release notes formatted with markdown to be shown as a plain blob of text.
* Fixes permissions on the `/etc/k0s/containerd.d/embedded-registry.toml` file to be 0600.
* Fixed upgrades leaving outdated k0s disabled-component flags on existing controllers.
* Fixes bugs that would cause inconsistent behavior in UI during upgrades when running Admin Console in High Availability configuration behind a load balancer.

## 3.19.1-beta.1

Released on November 9, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.19.1-beta.1+k8s-1.37</td>
    <td id="center">3.19.1-beta.1+k8s-1.36</td>
    <td id="center">3.19.1-beta.1+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>

### Improvements {#improvements-3-19-1-beta-1}
* Makes the support bundle tile full width when the application does not define any links.

### Bug Fixes {#bug-fixes-3-19-1-beta-1}
* Creates `/var/lib/ec/kubelet` as a symlink pointing to `/var/lib/embedded-cluster/k0s/kubelet` when migrating from Embedded Cluster v2 to v3 for forward compatibility.
* Migrates containerd configuration files from version 2 to version 3 when upgrading from Kubernetes 1.35 to 1.36, which use containerd v1 and v2, respectively.
* Disables the Back button on installation setup and configuration pages while forms are loading or settings are being applied.
* Fixed installation and upgrade failures when an application chart renders no Kubernetes resources.
* Fixed support bundles exposing license IDs and installer passwords from captured command lines.

## 3.19.0-beta.1

Released on November 3, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.19.0-beta.1+k8s-1.37</td>
    <td id="center">3.19.0-beta.1+k8s-1.36</td>
    <td id="center">3.19.0-beta.1+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
  </tr>
</table>
### New Features {#new-features-3-19-0-beta-1}
* Adds support for Kubernetes 1.37 and drops support for 1.34.

### Bug Fixes {#bug-fixes-3-19-0-beta-1}
* Fixed multi-node air gap upgrades failing when using a Bring Your Own (BYO) registry.
* Installation and restore now report a clear error when the data directory contains non-ASCII characters, instead of failing later during Kubernetes startup.
* Fixes a bug that could result in Helm release to not be tracked by Embedded Cluster v3 after migrating from v2.

## 3.18.1-beta.1

Released on November 2, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.18.1-beta.1+k8s-1.36</td>
    <td id="center">3.18.1-beta.1+k8s-1.35</td>
    <td id="center">3.18.1-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.5</td>
    <td id="center">1.35.8</td>
    <td id="center">1.34.11</td>
  </tr>
</table>
### Improvements {#improvements-3-18-1-beta-1}
* Updated the default bundled Kubernetes to patch release 1.36.5 (k0s v1.36.5+k0s.0).

### Bug Fixes {#bug-fixes-3-18-1-beta-1}
* Fixes a bug that could leave `local-artifact-mirror` system service running after Embedded Cluster v2 to v3 migration.
* Fixed console startup failures showing an unexplained error number instead of a readable message and retry option.
* Fixes a bug that could cause console to not be available on some controller nodes.

## 3.18.0-beta.1

Released on October 30, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.18.0-beta.1+k8s-1.36</td>
    <td id="center">3.18.0-beta.1+k8s-1.35</td>
    <td id="center">3.18.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.4</td>
    <td id="center">1.35.8</td>
    <td id="center">1.34.11</td>
  </tr>
</table>
### New Features {#new-features-3-18-0-beta-1}
* Adds support for adding a custom root CA when configuring S3 compatible backup location.

### Improvements {#improvements-3-18-0-beta-1}
* When upgrading multi-node Embedded Cluster v2 to v3, user is no longer required to copy upgrade bundles manually between nodes.

### Bug Fixes {#bug-fixes-3-18-0-beta-1}
* Fixes a bug that could cause Velero configuration to be lost during Embedded Cluster v2 to v3 migration.
* Fixed the OpenEBS provisioner health check to correctly detect an unhealthy provisioner.
* Fixes a bug that could cause the config diff page to show an error.
* Fixed application preflight checks packaged inside Helm charts being skipped during installation and upgrades.
* Fixed join and upgrade bundles being readable by other users on the host where they were created.

## 3.17.0-beta.1

Released on October 29, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.17.0-beta.1+k8s-1.36</td>
    <td id="center">3.17.0-beta.1+k8s-1.35</td>
    <td id="center">3.17.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.4</td>
    <td id="center">1.35.8</td>
    <td id="center">1.34.11</td>
  </tr>
</table>
### New Features {#new-features-3-17-0-beta-1}
* Adds ability to view version history in the Admin Console.
* Adds support for wildcard (`*`) in the additionalNamespaces list.

### Improvements {#improvements-3-17-0-beta-1}
* Removes daemon and console services from ports 30080 and 30081 and replaces them with a unified service on port 30000.
* Clarified why upgrades that skip Kubernetes versions are blocked and how to resolve them in Embedded Cluster.

### Bug Fixes {#bug-fixes-3-17-0-beta-1}
* New Embedded Cluster installations store pod logs under the configured data directory instead of /var/log/pods.
* Fixed airgap installation help to show the correct bundle location.
* The installer now reports missing bundles before making changes.
* Fixed missing app preflight error details and warnings in the upgrade wizard.
* Fixes a bug that allowed application using unknown template functions to install instead of failing.

## 3.16.0-beta.1

Released on October 23, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.16.0-beta.1+k8s-1.36</td>
    <td id="center">3.16.0-beta.1+k8s-1.35</td>
    <td id="center">3.16.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.4</td>
    <td id="center">1.35.8</td>
    <td id="center">1.34.11</td>
  </tr>
</table>

### New features {#new-features-3-16-0-beta-1}
* Adds support for KOTS template functions which can be used by applications that support KOTS and Embedded Cluster installations. See [KOTS template functions](/embedded-cluster/v3/template-functions#kots-template-functions) for the list of added functions and their behavior in Embedded Cluster.
* Upgrades now apply a release's new config `default` values to any field the end user hasn't set, matching KOTS. This applies to installations created on 3.16.0-beta.1 or later and to installations migrated from Embedded Cluster v2. Installations created on an earlier v3 version keep their saved defaults until the end user clears the field.
* `RandomString` in a config `default` now generates a new value each time instead of being saved once. If your application keeps a generated value, such as a password, in `default`, move it to `value` so it persists.

## 3.15.3-beta.1

Released on October 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.15.3-beta.1+k8s-1.36</td>
    <td id="center">3.15.3-beta.1+k8s-1.35</td>
    <td id="center">3.15.3-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.4</td>
    <td id="center">1.35.8</td>
    <td id="center">1.34.11</td>
  </tr>
</table>

### Improvements {#improvements-3-15-3-beta-1}
* Updated bundled Kubernetes to patch releases 1.36.4, 1.35.8, and 1.34.11.

### Bug fixes {#bug-fixes-3-15-3-beta-1}
* Resetting a controller node no longer assumes the node was removed from etcd when reset cannot read the etcd member list. Reset now warns that it could not confirm the removal and shows the `remove-node` command to run from a remaining controller to remove any stale etcd member.
* Fixed installs failing when a chart uses a resource kind whose CRD is installed by an earlier chart. This issue was introduced in 3.12.0-beta.1.

## 3.15.2-beta.1

Released on October 20, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.15.2-beta.1+k8s-1.36</td>
    <td id="center">3.15.2-beta.1+k8s-1.35</td>
    <td id="center">3.15.2-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### Improvements {#improvements-3-15-2-beta-1}
* Adds `Schedules` to the saved Velero config so existing schedules are also restored with the cluster.
* Excludes infrastructure namespaces, which are created outside of the restore process, from backups.

### Bug fixes {#bug-fixes-3-15-2-beta-1}
* Fixed Embedded Cluster skipping HelmCharts when multiple charts were defined in one YAML file or an unsupported API version was used. Unsupported versions now report an error.

## 3.15.1-beta.1

Released on October 19, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.15.1-beta.1+k8s-1.36</td>
    <td id="center">3.15.1-beta.1+k8s-1.35</td>
    <td id="center">3.15.1-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### Improvements {#improvements-3-15-1-beta-1}
* Velero plugin configuration for S3 backups no longer needs to be included in Velero's HelmChart spec.

### Bug fixes {#bug-fixes-3-15-1-beta-1}
* Fixes stalled pod traffic between nodes on networks with an MTU below 1500 by sizing the Calico overlay MTU to the host network interface at install.

## 3.15.0-beta.1

Released on October 17, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.15.0-beta.1+k8s-1.36</td>
    <td id="center">3.15.0-beta.1+k8s-1.35</td>
    <td id="center">3.15.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### New features {#new-features-3-15-0}

* Adds support for Backup and Restore custom resources in application specs.
* Configure web identity for S3 backups through the Disaster recovery page and restore wizard, including a custom service account issuer and public OIDC discovery endpoints.
* Adds support for cluster management in Admin Console.
* Adds ability to update config and redeploy the app from Admin Console.
* Adds ability to view and update license in Admin Console.

### Improvements {#improvements-3-15-0}

* Added NODE_MANAGEMENT.md guide documenting single-node and multi-node node removal workflows, including quorum implications and handling unreachable nodes.

### Bug fixes {#bug-fixes-3-15-0}

* Improved error messages for reset and remove-node commands to clarify when to run which command and from which node.
* Clarified --force flag behavior: reset --force only skips confirmation (never bypasses etcd safety check), while remove-node --force bypasses quorum check (but never applies to self-removal).
* Fix unreadable text in disaster recovery and restore screens.
* Fixed application installation and upgrades failing because application workloads were not ready within Embedded Cluster timeout.
* Fixed sensitive credentials appearing unredacted in host support bundles.

## 3.14.0-beta.1

Released on October 5, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.14.0-beta.1+k8s-1.36</td>
    <td id="center">3.14.0-beta.1+k8s-1.35</td>
    <td id="center">3.14.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### New features {#new-features-3-14-0}

* Adds backup and restore orchestration directly to Embedded Cluster using application-packaged Velero. This replaces the prototype disaster recovery extension and its recovery keys; backups from the prototype are not compatible with the new workflow.
* Adds external NFS backup destinations through a dedicated SeaweedFS service, supporting either an NFS export or an existing NFS-mounted host directory.
* Adds backup and restore support for air gap installations, including bootstrapping the internal registry and loading recovery images before restoring the application.
* Automatically rewrites image references in rendered Helm pod specifications, including subcharts, hooks, and init containers, for air gap and bring-your-own registries. Online installations use release image metadata to proxy eligible private images. Images in custom fields or scripts still require explicit template functions.

### Improvements {#improvements-3-14-0}

* Preserves saved installation settings during restore, including the network CIDR, data directory, and API port, while allowing explicit replacement values. Host-specific settings such as proxy configuration and TLS certificates can be supplied for the replacement environment.
* Publishes keyless Sigstore signatures for installer binaries and release archives, SLSA build provenance, and a signed source-dependency SBOM. For verification instructions, see [Verify Embedded Cluster v3 release files](/vendor/embedded-cluster-v3-release-files-validating).
* Shows support bundle guidance when installation of the Kubernetes runtime fails or an upgrade encounters an error, helping operators collect diagnostics before attempting recovery.

### Bug fixes {#bug-fixes-3-14-0}

* Applies application-provided redactor specifications to support bundles, including redactor templates that reference application configuration.
* Resumes failed application preflight checks after a configuration correction without repeating completed host checks and infrastructure installation.
* Applies values supplied through `--config-values` even when the configuration item's `when` condition hides it.
* Reports configuration input that cannot be applied instead of silently discarding it, and detects references to undefined configuration items. Preserves uploaded file contents when only the filename changes.
* Waits for replacement hosts to become ready before installing infrastructure during a multi-node restore.
* Fixes `restore --headless` to support the complete restore workflow.

## 3.13.0-beta.1

Released on September 16, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.13.0-beta.1+k8s-1.36</td>
    <td id="center">3.13.0-beta.1+k8s-1.35</td>
    <td id="center">3.13.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### New features {#new-features-3-13-0}

* Adds a Disaster Recovery entry to the Admin Console for applications that include the lifecycle disaster recovery extension.
* Displays application health reported by the Replicated SDK on the installation and upgrade completion screens and in the Admin Console.

### Improvements {#improvements-3-13-0}

* Displays join command expiration in the UI and reports expired join tokens with instructions to generate a new bundle, instead of returning an authentication error or timing out.

### Bug fixes {#bug-fixes-3-13-0}

* Prevents `reset` from hanging indefinitely when the container runtime stops responding. Reset times out the stalled Kubernetes cleanup and continues host teardown.
* Allows operators to bypass eligible failed preflight checks in the install and upgrade UI without setting CLI flags. Checks that fail to execute cannot be bypassed.
* Honors strict preflight failures when the preflight result marks them as required, preventing bypass through either the UI or headless flags.
* Resets the support bundle Share button for each newly generated bundle so that an unshared bundle is not incorrectly marked as sent.
* Returns users to the correct installation step after login and prevents configuration changes to an already deployed revision from being saved for a later upgrade.
* Stops worker reset from attempting to delete its own Kubernetes Node object without permission. Remove the node from a controller using `remove-node`.
* Makes `kubectl` available in the debug shell on newly joined nodes.
* Adds periodic cleanup of SeaweedFS change logs and abandoned registry uploads. Existing accumulated storage still requires a one-time manual purge and vacuum to reclaim disk space.

## 3.12.0-beta.1

Released on August 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.12.0-beta.1+k8s-1.36</td>
    <td id="center">3.12.0-beta.1+k8s-1.35</td>
    <td id="center">3.12.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-3-12-0}

* Tightens the permissions on the license file, which is now written as `0600` instead of `0644`. Upgrading updates the permissions on existing installations.

## 3.11.1-beta.1

Released on August 11, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.11.1-beta.1+k8s-1.36</td>
    <td id="center">3.11.1-beta.1+k8s-1.35</td>
    <td id="center">3.11.1-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-3-11-1}

* Fixes config validation so that a required item that is hidden (`hidden: true`) no longer fails with an error when left empty.

## 3.11.0-beta.1

Released on August 10, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.11.0-beta.1+k8s-1.36</td>
    <td id="center">3.11.0-beta.1+k8s-1.35</td>
    <td id="center">3.11.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.3</td>
    <td id="center">1.35.7</td>
    <td id="center">1.34.10</td>
  </tr>
</table>

### New features {#new-features-3-11-0}

* Adds the `KubernetesVersion`, `KubernetesMajorVersion`, and `KubernetesMinorVersion` template functions, matching the existing KOTS functions of the same name.
* Adds a `--force` flag to `upgrade` and `node upgrade` to bypass the new safeguard that refuses to start an upgrade while a previous one on the same target is still incomplete.

### Improvements {#improvements-3-11-0}

* Replaces Kubernetes jargon with plain, customer-facing language throughout the install and upgrade wizards and headless CLI output (for example, node becomes host, controller becomes primary host, and worker becomes secondary host).
* Uses "upgrade" instead of "migration" in the v2-to-v3 upgrade CLI output, matching the docs terminology.
* Bumps bundled Kubernetes component versions (k0s, kube-proxy, calico, CoreDNS, and metrics-server) to clear CVEs.

### Bug fixes {#bug-fixes-3-11-0}

* Fixes install so that it can resume after being interrupted at any phase (for example, by Ctrl+C, a crash, or a host reboot). Rerunning `install` with the same arguments now picks up where it left off instead of requiring a destructive reset and reinstall.

## 3.10.0-beta.1

Released on July 10, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.10.0-beta.1+k8s-1.36</td>
    <td id="center">3.10.0-beta.1+k8s-1.35</td>
    <td id="center">3.10.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.1</td>
    <td id="center">1.35.4</td>
    <td id="center">1.34.8</td>
  </tr>
</table>

### Improvements {#improvements-3-10-0-beta-1}

* Blocks install on nodes that already have an Embedded Cluster v2 installation, directing users to run `upgrade` instead.
* Adds a host preflight that fails install when the node hostname exceeds 54 characters, preventing an etcd member label overflow that previously crashlooped the controller with no clear signal.

### Bug fixes {#bug-fixes-3-10-0-beta-1}

* Fixes an issue where an interactive upgrade failed with a port conflict error when the persistent admin console was already running. The console now drives the upgrade instead.
* Fixes the config UI so that a dropdown's default value hint shows the option's title instead of its underlying name.
* Fixes v2-to-v3 upgrade to regenerate the TLS certificate when the v2 console's hostname is an in-cluster service name, instead of carrying forward a cert for an unreachable address.
* Fixes an error that blocked install, upgrade, and v2-to-v3 upgrade when a release did not include a kots.io/v1beta1 Application manifest.
* Fixes an error that blocked install, upgrade, and v2-to-v3 upgrade when a release did not include a kots.io/v1beta1 Config manifest.

## 3.9.0-beta.1

Released on June 22, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.9.0-beta.1+k8s-1.36</td>
    <td id="center">3.9.0-beta.1+k8s-1.35</td>
    <td id="center">3.9.0-beta.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.1</td>
    <td id="center">1.35.4</td>
    <td id="center">1.34.14</td>
  </tr>
</table>

### New features {#new-features-3-9-0-beta-1}

* Adds support for Kubernetes 1.36 and removes support for Kubernetes 1.33.

### Improvements {#improvements-3-9-0-beta-1}

* Adds host support bundle collectors and analyzers that detect when endpoint security tools, such as CrowdStrike Falcon and Illumio VEN, have flushed the iptables rules that cluster networking depends on.
* Renders app preflight specs through Helm so that chart value defaults, template helpers, and `.Chart.Name` conditionals resolve the same way they do at install time.
* Tightens host preflights to require a 4.5 or later Linux kernel and cgroup v2 on Kubernetes 1.35 and later. Hosts that do not meet these requirements no longer pass preflight.

## 3.8.0-beta.1

Released on June 15, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.8.0-beta.1+k8s-1.35</td>
    <td id="center">3.8.0-beta.1+k8s-1.34</td>
    <td id="center">3.8.0-beta.1+k8s-1.33</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.35.4</td>
    <td id="center">1.34.7</td>
    <td id="center">1.33.11</td>
  </tr>
</table>

### New features {#new-features-3-8-0-beta-1}

* Adds support for Kubernetes 1.35 and removes support for Kubernetes 1.32.

### Improvements {#improvements-3-8-0-beta-1}

* Ties the app install and upgrade progress bar to per-chart status.

### Bug fixes {#bug-fixes-3-8-0-beta-1}

* Fixes an issue where resetting a node with the persistent admin console installed could cause subsequent installs on that node to fail.

## 3.7.0-beta.1

Released on June 11, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.7.0-beta.1+k8s-1.34</td>
    <td id="center">3.7.0-beta.1+k8s-1.33</td>
    <td id="center">3.7.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-7-0-beta-1}

* Adds the ability to upload a generated support bundle directly to the Vendor Portal from the [persistent admin console](/embedded-cluster/v3/embedded-persistent-console), eliminating the need to download and share the bundle manually. For more information, see [Upload to the vendor portal](/embedded-cluster/v3/embedded-persistent-console#upload-to-the-vendor-portal-beta).

## 3.6.0-beta.1

Released on June 10, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.6.0-beta.1+k8s-1.34</td>
    <td id="center">3.6.0-beta.1+k8s-1.33</td>
    <td id="center">3.6.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-6-0-beta-1}

* Adds the ability to declare Kubernetes node taints on a custom role. Every node that carries the role receives the taints automatically at install or join time. For more information, see [roles](/embedded-cluster/v3/embedded-config#roles) in _Embedded Cluster Config_.

## 3.5.0-beta.1

Released on June 10, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.5.0-beta.1+k8s-1.34</td>
    <td id="center">3.5.0-beta.1+k8s-1.33</td>
    <td id="center">3.5.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-5-0-beta-1}

* Adds the ability to generate and download a support bundle from the [persistent admin console](/embedded-cluster/v3/embedded-persistent-console), without SSH access to the controller.

### Improvements {#improvements-3-5-0-beta-1}

* Reduces dashboard clutter when many releases are available: the **Available updates** panel now shows only the 3 most recent, with a **Show all** toggle for the rest.

### Bug fixes {#bug-fixes-3-5-0-beta-1}

* Fixes a gateway timeout that could occur when uploading large airgap releases through the persistent admin console.

## 3.4.0-beta.1

Released on June 9, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.4.0-beta.1+k8s-1.34</td>
    <td id="center">3.4.0-beta.1+k8s-1.33</td>
    <td id="center">3.4.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-4-0-beta-1}

* Adds air gap support to the [persistent admin console](/embedded-cluster/v3/embedded-persistent-console). Release archives can be uploaded directly through the dashboard and applied without SSH access to the controller. Uploads are resumable across browser sessions, and the currently-installed release can be re-uploaded to update its bundled license or restore a missing copy needed for redeploy.

### Improvements {#improvements-3-4-0-beta-1}

* Aligns the Replicated SDK's `dockerconfigjson` with the active registry mode. When a Bring Your Own (BYO) registry is configured, the secret now carries credentials keyed by the BYO registry host instead of the unused `proxy.replicated.com` and `registry.replicated.com` defaults.

### Bug fixes {#bug-fixes-3-4-0-beta-1}

* Forwards the host CA bundle ConfigMap and native proxy values to the Replicated SDK chart so the SDK can communicate with `replicated.app` through a MITM proxy. Previously only proxy environment variables were passed, causing TLS verification failures when the SDK contacted `replicated.app`.

## 3.3.2-beta.1

Released on June 4, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.3.2-beta.1+k8s-1.34</td>
    <td id="center">3.3.2-beta.1+k8s-1.33</td>
    <td id="center">3.3.2-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-3-2-beta-1}

* Adds support for changing the Bring Your Own (BYO) registry configuration on upgrade. The `upgrade` command now accepts the `--registry`, `--registry-username`, `--registry-password`, `--registry-ca-cert`, `--registry-tls-cert`, and `--registry-tls-key` flags. Flags use patch semantics: omit to keep the existing value, pass a new value to update, or pass an empty string (for example, `--registry=""`) to clear. Passing `--registry=""` reverts the cluster to the default registry mode.

### Bug fixes {#bug-fixes-3-3-2-beta-1}

* Updates the installer landing page login button text to match the operation mode: **Continue** for the persistent admin console and **Continue to Upgrade** for upgrades. Install mode is unchanged.

## 3.3.1-beta.1

Released on June 3, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.3.1-beta.1+k8s-1.34</td>
    <td id="center">3.3.1-beta.1+k8s-1.33</td>
    <td id="center">3.3.1-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-3-3-1-beta-1}

* Fixes the persistent admin console landing page, which was incorrectly framed as the "Upgrade Wizard." When the console is enabled, the page now reads "Admin Console" with console-appropriate "What's Next" steps.
* Allows retrying an upgrade when the target version is itself listed as a required release and matches the currently-incomplete revision. The previous behavior incorrectly blocked the retry with a "must install X before X" error.
* Removes an invalid `journalctl` troubleshooting tip from the host-unreachable warning on the upgrade preparation screen. The tip was rendering the application's display name instead of its slug, producing an unusable command.

## 3.3.0-beta.1

Released on June 2, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.3.0-beta.1+k8s-1.34</td>
    <td id="center">3.3.0-beta.1+k8s-1.33</td>
    <td id="center">3.3.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-3-0-beta-1}

* Adds the [persistent admin console](/embedded-cluster/v3/embedded-persistent-console), an opt-in, always-on web UI for browser-driven upgrades and operations. Enable it by running `console install` on a controller after installation.

## 3.2.3-beta.1

Released on June 1, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.2.3-beta.1+k8s-1.34</td>
    <td id="center">3.2.3-beta.1+k8s-1.33</td>
    <td id="center">3.2.3-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-3-2-3-beta-1}

* Fixes a failure in the `Lookup` template function when the kubeconfig has not yet been created on the node. `Lookup` now returns an empty map in that case instead of erroring.

## 3.2.2-beta.1

Released on June 1, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.2.2-beta.1+k8s-1.34</td>
    <td id="center">3.2.2-beta.1+k8s-1.33</td>
    <td id="center">3.2.2-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-2-2-beta-1}

* Adds support for the KOTS `Lookup` template function, which queries resources in the running cluster from templates.

### Improvements {#improvements-3-2-2-beta-1}

* Skips the airgap `images.tar` preload when a Bring Your Own (BYO) registry is configured.

## 3.2.1-beta.1

Released on May 23, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.2.1-beta.1+k8s-1.34</td>
    <td id="center">3.2.1-beta.1+k8s-1.33</td>
    <td id="center">3.2.1-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### Improvements {#improvements-3-2-1-beta-1}

* Pins the cluster TLS certificate's public key in the node-join `curl` command so the join bundle download cannot be intercepted by an attacker on the network path.

## 3.2.0-beta.1

Released on May 22, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.2.0-beta.1+k8s-1.34</td>
    <td id="center">3.2.0-beta.1+k8s-1.33</td>
    <td id="center">3.2.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-2-0-beta-1}

* Automates multi-node upgrades. All remote nodes are upgraded as part of a single cluster upgrade, removing the per-node CLI commands required in earlier versions. Clusters with any node older than 3.2.0-beta.1 fall back to the manual upgrade flow automatically.
* Adds TLS client certificate (mTLS) authentication for Bring Your Own (BYO) registries with the `--registry-tls-cert` and `--registry-tls-key` install flags.

## 3.1.0-beta.1

Released on May 19, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.1.0-beta.1+k8s-1.34</td>
    <td id="center">3.1.0-beta.1+k8s-1.33</td>
    <td id="center">3.1.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-1-0-beta-1}

* Adds support for vendor-defined custom node roles. Roles are declared in the EC config with associated labels, and one or more roles can be assigned to a node at install or join time. See [roles](/embedded-cluster/v3/embedded-config#roles) in _Embedded Cluster Config_.
* Adds an external HTTP API on port 30081 (configurable with `--api-port`) for headless installs, programmatic node joins, and cluster-state polling. See [External API](/embedded-cluster/v3/embedded-cluster-external-api).
* Adds Bring Your Own (BYO) registry support during install.
* Allows joining new nodes to the cluster during an upgrade.
* Adds nftables support for Linux kernel 6.17+.

### Improvements {#improvements-3-1-0-beta-1}

* Unifies runtime suppression of when-gated and readonly config items.
* Applies templating to status informers.

### Bug fixes {#bug-fixes-3-1-0-beta-1}

* Adds detection of orphaned containerd tmpmounts to upgrade preflights.
* Verifies the installer UI port is free before prompting on install or upgrade.

## 3.0.0-beta.4

Released on April 30, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.0.0-beta.4+k8s-1.34</td>
    <td id="center">3.0.0-beta.4+k8s-1.33</td>
    <td id="center">3.0.0-beta.4+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-0-0-beta-4}

* Adds SELinux analyzer to host support bundle.

### Improvements {#improvements-3-0-0-beta-4}

* Runs app preflights during upgrades.
* Validates client-side regex on the config screen of the install and upgrade wizards.

### Bug fixes {#bug-fixes-3-0-0-beta-4}

* Fixes an issue where the "continue" modal on the "Add Nodes" page had a black overlay.
* Respects readonly config fields in the UI.
* Redirects embedded web server output to `/var/log//web.log`.
* Fixes missing version on the Embedded Cluster upgrade completion screen.
* Clears install and upgrade errors when retrying.
* Sets default Kubernetes CLI namespace for the `shell` command.
* Supports Helm `alias` field for Replicated SDK dependency renaming.
* Resolves air gap image reference mismatch bugs.


## 3.0.0-beta.2

Released on April 17, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.0.0-beta.2+k8s-1.34</td>
    <td id="center">3.0.0-beta.2+k8s-1.33</td>
    <td id="center">3.0.0-beta.2+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-3-0-0-beta-2}

* Persists config values on headless install without `--config-values`.

## 3.0.0-beta.1

Released on April 15, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">3.0.0-beta.1+k8s-1.34</td>
    <td id="center">3.0.0-beta.1+k8s-1.33</td>
    <td id="center">3.0.0-beta.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
</table>

### New features {#new-features-3-0-0-beta-1}

* Simplifies image template functions. See [Embedded Cluster template functions](/embedded-cluster/v3/template-functions).
