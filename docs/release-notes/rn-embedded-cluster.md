---
toc_max_heading_level: 2
pagination_next: null
pagination_prev: null
---

# Embedded Cluster v2 release notes

This topic contains release notes for the [Replicated Embedded Cluster v2](/embedded-cluster/v2/embedded-overview) installer. The release notes list new features, improvements, bug fixes, known issues, and breaking changes.

Additionally, these release notes list the versions of Kubernetes and Replicated KOTS that are available with each version of Embedded Cluster.

<!--RELEASE_NOTES_PLACEHOLDER-->

## 2.20.5<span data-release-version="2.20.5" />

Released on December 23, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.20.5+k8s-1.37</td>
    <td id="center">2.20.5+k8s-1.36</td>
    <td id="center">2.20.5+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.4</td>
    <td id="center">1.36.8</td>
    <td id="center">1.35.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.134.8</td>
  </tr>
</table>
### Bug Fixes {#bug-fixes-2-20-5}
* Fixed an issue where support bundle collection ignored `builtinRedactors.excludeFiles` in Redactors discovered in labeled Secrets and ConfigMaps.
* Embedded Cluster checks every node for cgroup v2 before upgrading to Kubernetes 1.35 or later. If a node uses cgroup v1 or cannot be verified, the upgrade stops and identifies the affected node.

## 2.20.4<span data-release-version="2.20.4" />

Released on December 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.20.4+k8s-1.37</td>
    <td id="center">2.20.4+k8s-1.36</td>
    <td id="center">2.20.4+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.3</td>
    <td id="center">1.36.7</td>
    <td id="center">1.35.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.134.7</td>
  </tr>
</table>
### Bug Fixes {#bug-fixes-2-20-4}
* Fixes PersistentVolumes on `openebs-hostpath` staying Released after their PVC is deleted, which left their data on the host.

## 2.20.3<span data-release-version="2.20.3" />

Released on December 4, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.20.3+k8s-1.37</td>
    <td id="center">2.20.3+k8s-1.36</td>
    <td id="center">2.20.3+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.2</td>
    <td id="center">1.36.6</td>
    <td id="center">1.35.10</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.134.5</td>
  </tr>
</table>

### Improvements {#improvements-2-20-3}

* Updates KOTS to 1.134.5, SeaweedFS to 4.56.0, Velero to 1.18.5, the Velero AWS plugin to 1.14.5, and the Troubleshoot CLI to 0.134.5.
* Updates the k0s container images, as well as internal dependencies.

## 2.20.2<span data-release-version="2.20.2" />

Released on November 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.20.2+k8s-1.37</td>
    <td id="center">2.20.2+k8s-1.36</td>
    <td id="center">2.20.2+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.2</td>
    <td id="center">1.36.6</td>
    <td id="center">1.35.10</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.134.4</td>
  </tr>
</table>

### Improvements {#improvements-2-20-2}

* Updates KOTS to 1.134.4, SeaweedFS to 4.54.0, the Velero Helm chart to 12.2.5, and the Helm CLI to 4.3.2.
* Updates k0s, OpenEBS, Velero, and registry container images, as well as internal dependencies.

## 2.20.1

Released on November 11, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.20.1+k8s-1.37</td>
    <td id="center">2.20.1+k8s-1.36</td>
    <td id="center">2.20.1+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.2</td>
    <td id="center">1.36.6</td>
    <td id="center">1.35.10</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.134.2</td>
  </tr>
</table>

### Improvements {#improvements-2-20-1}

* Updates Kubernetes to 1.37.2, 1.36.6, and 1.35.10.
* Updates KOTS to 1.134.2.
* Updates SeaweedFS to 4.53.0 and the Velero Helm chart to 12.2.4.
* Updates the k0s container images.
* Updates the Troubleshoot CLI to 0.134.4 and the Helm CLI to 4.3.1.

### Bug Fixes {#bug-fixes-2-20-1}

* Fixes upgrades stalling when Calico networking is temporarily unavailable during a Kubernetes upgrade.

## 2.20.0

Released on November 4, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.20.0+k8s-1.37</td>
    <td id="center">2.20.0+k8s-1.36</td>
    <td id="center">2.20.0+k8s-1.35</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.37.1</td>
    <td id="center">1.36.4</td>
    <td id="center">1.35.8</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.134.1</td>
  </tr>
</table>
### New Features {#new-features-2-20-0}
* Adds support for k8s 1.37 and drops support for 1.34.

### Bug Fixes {#bug-fixes-2-20-0}
* Resetting a controller node now warns when it can't confirm the node was removed from etcd, and shows the command to remove the stale member from a surviving controller.
* Resetting a controller node no longer hangs indefinitely when etcd has lost quorum.

## 2.19.16

Released on October 29, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.16+k8s-1.36</td>
    <td id="center">2.19.16+k8s-1.35</td>
    <td id="center">2.19.16+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.4</td>
    <td id="center">1.35.8</td>
    <td id="center">1.34.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.134.0</td>
  </tr>
</table>

### Improvements {#improvements-2-19-16}

* Updates KOTS to 1.134.0.
* Updates SeaweedFS to 4.51.0.
* Updates the OpenEBS Helm chart to 4.6.2 and the Velero Helm chart to 12.2.1.
* Updates the OpenEBS, Velero, Velero AWS plugin, and registry container images.
* Updates internal dependencies, including the Troubleshoot Go library to 0.134.2, the Helm Go library to 3.22.1, and the ORAS Go library to 2.6.4.

## 2.19.15

Released on October 20, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.15+k8s-1.36</td>
    <td id="center">2.19.15+k8s-1.35</td>
    <td id="center">2.19.15+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.4</td>
    <td id="center">1.35.8</td>
    <td id="center">1.34.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.132.0-ec.4</td>
  </tr>
</table>

### Improvements {#improvements-2-19-15}
* Updates Kubernetes to 1.36.4, 1.35.8, and 1.34.11.
* Updates KOTS to 1.132.0-ec.4.
* Updates Velero to 1.18.4 and the Velero AWS plugin to 1.14.4.
* Updates SeaweedFS to 4.48.0.
* Updates the k0s container images.

### Bug Fixes {#bug-fixes-2-19-15}
* Fixes stalled pod traffic between nodes on networks with an MTU below 1500 by sizing the Calico overlay MTU to the host network interface at install.
* Fixes truncated image layers after a transient storage error during the registry data migration for high availability.

## 2.19.14

Released on September 25, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.14+k8s-1.36</td>
    <td id="center">2.19.14+k8s-1.35</td>
    <td id="center">2.19.14+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.132.0-ec.1</td>
  </tr>
</table>

### Improvements {#improvements-2-19-14}
* Updates Velero to 1.18.3 and the Velero AWS plugin to 1.14.3.
* Updates KOTS to 1.132.0-ec.1.
* Updates the k0s, OpenEBS, SeaweedFS, and registry container images.

### Bug Fixes {#bug-fixes-2-19-14}
* Fixed an issue where `unsupportedOverrides` from the end user configuration were ignored during disaster recovery restores.
* Fixed an issue where a restore could fail if the registry Service was not ready when images were pushed.

## 2.19.13

Released on September 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.13+k8s-1.36</td>
    <td id="center">2.19.13+k8s-1.35</td>
    <td id="center">2.19.13+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.132.0</td>
  </tr>
</table>

### Bug Fixes {#bug-fixes-2-19-13}
* Host preflight checks marked as strict can no longer be bypassed with --ignore-host-preflights.

## 2.19.12

Released on September 20, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.12+k8s-1.36</td>
    <td id="center">2.19.12+k8s-1.35</td>
    <td id="center">2.19.12+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.132.0</td>
  </tr>
</table>

### Bug Fixes {#bug-fixes-2-19-12}
* Fixed the Embedded Cluster operator version to include the required `v` prefix.

## 2.19.11

Released on September 20, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.11+k8s-1.36</td>
    <td id="center">2.19.11+k8s-1.35</td>
    <td id="center">2.19.11+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.132.0</td>
  </tr>
</table>

### Improvements {#improvements-2-19-11}
* Updated the Go toolchain to 1.27.1 to address CVE-2026-39821 in EC-built binaries.
* Updates KOTS to 1.132.0.
* Updates the k0s and registry container images.

## 2.19.10

Released on September 18, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.10+k8s-1.36</td>
    <td id="center">2.19.10+k8s-1.35</td>
    <td id="center">2.19.10+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.131.8</td>
  </tr>
</table>

### Improvements {#improvements-2-19-10}
* Resolves CVE-2026-56855, CVE-2026-78662, CVE-2026-84303, CVE-2026-84304, CVE-2026-84445.

### Bug Fixes {#bug-fixes-2-19-10}
* Fixed an issue where the SeaweedFS filer metadata change log grew unbounded on high availability installations, eventually causing disk pressure on controller nodes. Maintenance scripts now purge change log entries older than 7 days.
* Fixed an issue where multipart upload fragments from interrupted registry image pushes accumulated indefinitely in SeaweedFS on high availability installations. Maintenance scripts now clean up abandoned uploads older than 24 hours.

## 2.19.9

Released on September 10, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.9+k8s-1.36</td>
    <td id="center">2.19.9+k8s-1.35</td>
    <td id="center">2.19.9+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.131.8</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-2-19-9}
* New installations with custom worker profiles now preserve the Embedded Cluster pod log directory unless the profile explicitly sets a different location.

## 2.19.8

Released on September 6, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.8+k8s-1.36</td>
    <td id="center">2.19.8+k8s-1.35</td>
    <td id="center">2.19.8+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.131.6</td>
  </tr>
</table>

### Improvements {#improvements-2-19-8}
* Air-gapped disaster recovery backups are now faster and smaller by excluding registry data that can be reconstructed from the air gap bundle during restore.

## 2.19.7

Released on August 26, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.7+k8s-1.36</td>
    <td id="center">2.19.7+k8s-1.35</td>
    <td id="center">2.19.7+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.131.6</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-2-19-7}
* Reset no longer hangs indefinitely when the container runtime stops responding. If k0s cannot complete its own teardown, reset now bounds the wait, records what it was stuck on, and cleans up the mounts, processes and services itself.

## 2.19.6

Released on August 25, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.6+k8s-1.36</td>
    <td id="center">2.19.6+k8s-1.35</td>
    <td id="center">2.19.6+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.131.5</td>
  </tr>
</table>

### Improvements {#improvements-2-19-6}
* Updates Troubleshoot to v0.133.0.
* Updates the SeaweedFS 4.44.0 container images.
* Updates the OpenEBS 4.5.1 container images.
* Updates the Velero 1.18.2 container images.

## 2.19.5

Released on August 24, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.5+k8s-1.36</td>
    <td id="center">2.19.5+k8s-1.35</td>
    <td id="center">2.19.5+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.131.5</td>
  </tr>
</table>

### Improvements {#improvements-2-19-5}
* Updates KOTS to 1.131.5.
* Updates OpenEBS to 4.5.1.
* Updates SeaweedFS to 4.44.0.

## 2.19.4

Released on August 10, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.4+k8s-1.36</td>
    <td id="center">2.19.4+k8s-1.35</td>
    <td id="center">2.19.4+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.9</td>
  </tr>
</table>

### Improvements {#improvements-2-19-4}
* Addresses a HIGH severity vulnerability ([CVE-2026-49478](https://nvd.nist.gov/vuln/detail/CVE-2026-49478)) in `sigstore/fulcio`.

### Bug fixes {#bug-fixes-2-19-4}
* Fixes an issue where output from `k0s stop` and `k0s reset` was buffered until the command exited, so interrupted or long-running calls left no trace in the logs.

## 2.19.3

Released on July 21, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.3+k8s-1.36</td>
    <td id="center">2.19.3+k8s-1.35</td>
    <td id="center">2.19.3+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.8</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-2-19-3}
* Fixes an issue where updating the registry secret during an upgrade could fail with an `AlreadyOwnedError` if the secret was previously owned by an Installation that had since become obsolete.

## 2.19.2

Released on July 7, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.2+k8s-1.36</td>
    <td id="center">2.19.2+k8s-1.35</td>
    <td id="center">2.19.2+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.2</td>
    <td id="center">1.35.6</td>
    <td id="center">1.34.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.4</td>
  </tr>
</table>

### Improvements {#improvements-2-19-2}
* Adds a host preflight that fails the install when the node hostname is 55 characters or longer. Longer hostnames overflow the 63-character Kubernetes label limit that k0s uses for etcd members, which previously caused the installation to fail without a clear cause.
* Updates Velero to version 1.18.2.

### Bug fixes {#bug-fixes-2-19-2}
* Fixes an issue where a node reset could leave behind stale files and systemd unit files when `k0s stop` failed, which could block subsequent installations on the host.

## 2.19.1

Released on June 24, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.19.1+k8s-1.36</td>
    <td id="center">2.19.1+k8s-1.35</td>
    <td id="center">2.19.1+k8s-1.34</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.36.1</td>
    <td id="center">1.35.5</td>
    <td id="center">1.34.8</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.4</td>
  </tr>
</table>

### New features {#new-features-2-19-1}
* Adds support for Kubernetes 1.36 and removes support for Kubernetes 1.33.

### Improvements {#improvements-2-19-1}
* Tightens host preflights to require Linux kernel 4.5 or later and cgroup v2 on Kubernetes 1.35 and later. Hosts that do not meet these requirements no longer pass preflight.

### Bug fixes {#bug-fixes-2-19-1}
* Adds a user-agent header to all API calls to the Replicated platform so that version-filtered responses, such as the list of available releases, are returned correctly.

## 2.18.1

Released on May 19, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.18.1+k8s-1.35</td>
    <td id="center">2.18.1+k8s-1.34</td>
    <td id="center">2.18.1+k8s-1.33</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.35.4</td>
    <td id="center">1.34.7</td>
    <td id="center">1.33.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.4</td>
  </tr>
</table>

### New features {#new-features-2-18-1}
* Adds support for Kubernetes 1.35 and removes support for Kubernetes 1.32. If you are using a version of Embedded Cluster with Kubernetes 1.32, upgrade your Embedded Cluster Config to 2.18.1+k8s-1.33 or 2.18.1+k8s-1.34 before upgrading to 2.18.1+k8s-1.35. Kubernetes does not support upgrading by more than one minor version at a time.
* Adds nftables support for Linux kernel 6.17+.

## 2.17.1

Released on May 5, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.17.1+k8s-1.34</td>
    <td id="center">2.17.1+k8s-1.33</td>
    <td id="center">2.17.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.6</td>
    <td id="center">1.33.10</td>
    <td id="center">1.32.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.2</td>
  </tr>
</table>

### Improvements {#improvements-2-17-1}
* Updates KOTS to 1.130.2.
* Updates SeaweedFS to 4.23.0.
* Updates Troubleshoot to v0.128.1.
* Updates Kubernetes component images across supported versions.
* Addresses a HIGH severity denial of service vulnerability ([CVE-2026-35469](https://nvd.nist.gov/vuln/detail/CVE-2026-35469)) in `moby/spdystream`.

## 2.17.0

Released on April 22, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.17.0+k8s-1.34</td>
    <td id="center">2.17.0+k8s-1.33</td>
    <td id="center">2.17.0+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.6</td>
    <td id="center">1.33.10</td>
    <td id="center">1.32.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.0-ec.1</td>
  </tr>
</table>

### New features {#new-features-2-17-0}
* Adds sysctl collectors and analyzers to the host support bundle to help diagnose networking and filesystem issues.

### Improvements {#improvements-2-17-0}
* Updates SeaweedFS to 4.21.0.
* Updates Troubleshoot to v0.127.1.
* Updates kube-proxy component images across supported versions.

## 2.16.0

Released on April 10, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.16.0+k8s-1.34</td>
    <td id="center">2.16.0+k8s-1.33</td>
    <td id="center">2.16.0+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.6</td>
    <td id="center">1.33.10</td>
    <td id="center">1.32.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.130.0-ec.1</td>
  </tr>
</table>

### Improvements {#improvements-2-16-0}
* Updates SeaweedFS to 4.18.0.
* Updates Velero to v1.18.0.
* Updates Troubleshoot to v0.126.0.

### Bug fixes {#bug-fixes-2-16-0}
* Fixes an issue that causes kube-proxy to fall back to single stack networking in dual-stack mode.
* Fixed a race condition where restore could fail on the first attempt if Velero hadn't finished syncing all backup metadata from S3.

## 2.15.0

Released on March 26, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.15.0+k8s-1.34</td>
    <td id="center">2.15.0+k8s-1.33</td>
    <td id="center">2.15.0+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.6</td>
    <td id="center">1.33.10</td>
    <td id="center">1.32.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.4-ec.3</td>
  </tr>
</table>

### New features {#new-features-2-15-0}
* Migrates Helm to version 4.

### Improvements {#improvements-2-15-0}
* Updates Kubernetes to 1.34.6 and 1.33.10 across the supported versions.

### Bug fixes {#bug-fixes-2-15-0}
* Fixes an issue in high availability (HA) installations where the registry could fail due to missing shared HTTP secret or stale bucket hooks.
* Fixes an issue where adding a Helm repository was attempted during air gap installations, causing failures.

## 2.14.1

Released on March 16, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.14.1+k8s-1.34</td>
    <td id="center">2.14.1+k8s-1.33</td>
    <td id="center">2.14.1+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.5</td>
    <td id="center">1.33.9</td>
    <td id="center">1.32.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.4</td>
  </tr>
</table>

### Improvements {#improvements-2-14-1}
* Updates SeaweedFS to 4.17.0.
* Updates Kubernetes to 1.34.5, 1.33.9, and 1.32.13 across all supported versions.

### Bug fixes {#bug-fixes-2-14-1}
* Fixes an issue where air gap upgrades could fail because the local artifact mirror image was pulled from the internet instead of the local registry.

## 2.14.0

Released on March 11, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.14.0+k8s-1.34</td>
    <td id="center">2.14.0+k8s-1.33</td>
    <td id="center">2.14.0+k8s-1.32</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.34.4</td>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.4-ec.0</td>
  </tr>
</table>

### New features {#new-features-2-14-0}
* Adds support for Kubernetes 1.34 and removes support for Kubernetes 1.31. If you are using a version of Embedded Cluster with Kubernetes 1.31, upgrade your Embedded Cluster Config to 2.14.0+k8s-1.32 before upgrading to 2.14.0+k8s-1.33 or 2.14.0+k8s-1.34. Kubernetes does not support upgrading by more than one minor version at a time.

### Improvements {#improvements-2-14-0}
* Updates Kubernetes component images (CoreDNS, Calico, kube-proxy, metrics-server) across all supported versions.

## 2.13.5

Released on February 27, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.13.5+k8s-1.33</td>
    <td id="center">2.13.5+k8s-1.32</td>
    <td id="center">2.13.5+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.8</td>
    <td id="center">1.32.12</td>
    <td id="center">1.31.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.4</td>
  </tr>
</table>

### Improvements {#improvements-2-13-5}
* Updates the host support bundle to detect additional security products and increase the process list width to improve troubleshooting visibility.

### Bug fixes {#bug-fixes-2-13-5}
* Updates Go to 1.25.7 to address multiple CVEs, including a critical severity vulnerability ([CVE-2025-68121](https://nvd.nist.gov/vuln/detail/CVE-2025-68121)) in `crypto/tls` and several high severity vulnerabilities in `net/url`, `crypto/x509`, `cmd/go`, and `cgo`.
* Fixes an issue where pulling container images that use zstd compression without annotations could fail.

## 2.13.4

Released on February 13, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.13.4+k8s-1.33</td>
    <td id="center">2.13.4+k8s-1.32</td>
    <td id="center">2.13.4+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.6</td>
    <td id="center">1.32.10</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.3</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-2-13-4}
* Fixes an issue where `REPLICATED_APP_ENDPOINT` was introduced as a mandatory environment variable in Embedded Cluster 2.2.0. This caused upgrades from earlier versions of Embedded Cluster to fail because they did not have this variable.

## 2.13.3

Released on January 14, 2026

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.13.3+k8s-1.33</td>
    <td id="center">2.13.3+k8s-1.32</td>
    <td id="center">2.13.3+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.6</td>
    <td id="center">1.32.10</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.2</td>
  </tr>
</table>

### New features {#new-features-2-13-3}
* Adds the ability to override CPU and memory requests and limits for kotsadm and rqlite through [unsupportedOverrides](/embedded-cluster/v3/embedded-config#unsupportedoverrides) in the Embedded Cluster config.

### Bug fixes {#bug-fixes-2-13-3}
* Fixes an issue introduced in 2.13.1 and 2.13.2 where application upgrades could fail due to Helm v4’s default server-side apply by pinning to Helm v3 for compatibility.

## 2.13.2

Released on December 17, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.13.2+k8s-1.33</td>
    <td id="center">2.13.2+k8s-1.32</td>
    <td id="center">2.13.2+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.6</td>
    <td id="center">1.32.10</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.1-ec.2</td>
  </tr>
</table>

### Improvements {#improvements-2-13-2}
* Add a new `<installer> admin-console update-tls` CLI subcommand to update Admin Console TLS certificate and key.

### Bug fixes {#bug-fixes-2-13-2}
* Removes limits from the Embedded Cluster operator pod which were leading to upgrade failures.

## 2.13.0

Released on December 9, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.13.0+k8s-1.33</td>
    <td id="center">2.13.0+k8s-1.32</td>
    <td id="center">2.13.0+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.6</td>
    <td id="center">1.32.10</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.129.1</td>
  </tr>
</table>

### New features {#new-features-2-13-0}
* Adds the ability to configure custom Velero plugins through the Embedded Cluster config specification.

### Improvements {#improvements-2-13-0}
* Disables outbound traffic attempts from k0s to `updates.k0sproject.io` on installations that use Kubernetes 1.32 or later.

### Bug fixes {#bug-fixes-2-13-0}
* Fixes an issue where YAML files with a leading document separator fail to parse.
* Fixes an issue where preflight checks fail when only IPv6 nameservers are configured in resolv.conf.
* Fixes an issue where switching channels and syncing the license while installing an application update will skip upgrading the infrastructure, causing k0s and extensions to remain outdated.

## 2.12.0

Released on October 30, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.12.0+k8s-1.33</td>
    <td id="center">2.12.0+k8s-1.32</td>
    <td id="center">2.12.0+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.4</td>
    <td id="center">1.32.8</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td colspan="3" id="center">1.128.3</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-2-12-0}
* Fixes instability in the highly available registry used for HA air gap installations, which was caused by flakiness in SeaweedFS Raft.
* Fixes an issue where multi-document YAML files were not parsed correctly, which led to resources not being recognized in the release.

## 2.11.3

Released on October 1, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.11.3+k8s-1.33</td>
    <td id="center">2.11.3+k8s-1.32</td>
    <td id="center">2.11.3+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.4</td>
    <td id="center">1.32.8</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center">1.128.2</td>
  </tr>
</table>

### Improvements {#improvements-2-11-3}
* Upgrade Jobs and Pods are now deleted on successful upgrade.

### Bug fixes {#bug-fixes-2-11-3}
* Fixes issues with hostname inconsistencies that could cause upgrades to fail or prevent nodes from booting up after restart.
* Fixes an issue that can cause upgrades to fail with the error `serviceaccounts "openebs-pre-upgrade-hook" already exists` when upgrading OpenEBS.
* Fixes an issue that can cause multi-controller clusters to fail to upgrade to Kubernetes 1.31, requiring a restart of the k0scontroller service.

## 2.11.2

Released on September 12, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.11.2+k8s-1.33</td>
    <td id="center">2.11.2+k8s-1.32</td>
    <td id="center">2.11.2+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.4</td>
    <td id="center">1.32.8</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center">1.128.1</td>
  </tr>
</table>

### Improvements {#improvements-2-11-2}
* Adds a 10 second timeout to the `registryImages` collector to fix an issue that caused support bundles and preflight checks to take a very long time.

### Bug fixes {#bug-fixes-2-11-2}
* Fixes an issue where license field signatures were not injected into a Helm chart's global values at `global.replicated.licenseFields` in air gap installations.

## 2.11.1

Released on September 8, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.11.1+k8s-1.33</td>
    <td id="center">2.11.1+k8s-1.32</td>
    <td id="center">2.11.1+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.4</td>
    <td id="center">1.32.8</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center">1.128.0</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-2-11-1}
* Fixes an issue that caused upgrades for air gap high availability installs to fail when upgrading from Embedded Cluster versions prior to 2.7.3. The upgrade process now properly scales SeaweedFS to run in high availability mode within existing HA clusters.

## 2.11.0

Released on August 28, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.11.0+k8s-1.33</td>
    <td id="center">2.11.0+k8s-1.32</td>
    <td id="center">2.11.0+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.4</td>
    <td id="center">1.32.8</td>
    <td id="center">1.31.12</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.127.2</td>
  </tr>
</table>

### Improvements {#improvements-2-11-0}
* Adds `--tls-cert` and `--tls-key` flags to let users secure the Admin Console during headless installations. Previously, users could deploy the app from the CLI, but they still had to go through the installation workflow when loading the Admin Console for the first time in order to upload certificate files.
* Adds `--ignore-app-preflights` flag to allow skipping vendor-supplied preflight checks with failures or warnings during installation. Previously, preflight warnings and failures prevented headless installations from proceeding. Users can now rerun and skip these preflights.

## 2.10.0

Released on August 19, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.10.0+k8s-1.33</td>
    <td id="center">2.10.0+k8s-1.32</td>
    <td id="center">2.10.0+k8s-1.31</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.33.3</td>
    <td id="center">1.32.7</td>
    <td id="center">1.31.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.126.0</td>
  </tr>
</table>

### New features {#new-features-2-10-0}
* Adds support for Kubernetes 1.33 and drops support for Kubernetes 1.30. Vendors using 1.30 need to upgrade to 1.31. Kubernetes does not support upgrading by more than one minor version at a time, so it's important to move to the next minor version of Kubernetes rather than skipping to the latest.

### Bug fixes {#bug-fixes-2-10-0}
* Fixes an issue where installations failed to parse release data if HelmChart custom resources contained template functions in non-string fields before being rendered.

## 2.9.0

Released on August 18, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.9.0+k8s-1.32</td>
    <td id="center">2.9.0+k8s-1.31</td>
    <td id="center">2.9.0+k8s-1.30</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.32.7</td>
    <td id="center">1.31.11</td>
    <td id="center">1.30.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.125.2</td>
  </tr>
</table>

### New features {#new-features-2-9-0}
* Adds support for Kubernetes 1.32 and drops support for Kubernetes 1.29. Vendors using 1.29 need to upgrade to 1.30. Kubernetes does not support upgrading by more than one minor version at a time, so it's important to move to the next minor version of Kubernetes rather than skipping to the latest.
* Users are now prevented from trying to upgrade by more than one minor version of Kubernetes at a time. If the Kubernetes version specified in an available update is more than one minor version ahead of the currently deployed Kubernetes version, the deploy button is disabled for that version, and a tooltip informs the user that they must upgrade to an intermediate version first.

### Bug fixes {#bug-fixes-2-9-0}
* Fixes an issue where the `--network-interface` flag wasn't respected when joining a node.

## 2.8.1

Released on August 6, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.8.1+k8s-1.31</td>
    <td id="center">2.8.1+k8s-1.30</td>
    <td id="center">2.8.1+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.31.11</td>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.125.2</td>
  </tr>
</table>

### Improvements {#improvements-2-8-1}
* Upgrades KOTS to 1.125.2

## 2.8.0

Released on August 1, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.8.0+k8s-1.31</td>
    <td id="center">2.8.0+k8s-1.30</td>
    <td id="center">2.8.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.31.8</td>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.125.1</td>
  </tr>
</table>

### Improvements {#improvements-2-8-0}
* Adds host preflight checks to ensure nodes have sufficient storage to perform airgap installations when installing a new node and when joining nodes to an existing cluster.
* Enables Embedded Cluster to install in SELinux environments, including SELinux in enforcing mode, by setting appropriate SELinux file contexts on the bin directory and restoring SELinux contexts for the data directory after creation. This removes the preflight added in 2.1.0 that previously required that SELinux not be in enforcing mode.

## 2.7.4

Released on July 29, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.7.4+k8s-1.31</td>
    <td id="center">2.7.4+k8s-1.30</td>
    <td id="center">2.7.4+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.31.8</td>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.125.0</td>
  </tr>
</table>

### Improvements {#improvements-2-7-4}
* Upgrades Troubleshoot to v0.121.2

## 2.7.3

Released on July 22, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.7.3+k8s-1.31</td>
    <td id="center">2.7.3+k8s-1.30</td>
    <td id="center">2.7.3+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.31.8</td>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.124.18</td>
  </tr>
</table>

### Improvements {#improvements-2-7-3}
* Addresses CVE-2024-45337, CVE-2025-22869, CVE-2025-22871, and CVE-2025-22874.

### Bug fixes {#bug-fixes-2-7-3}
* Fixes seaweedfs-master to run with 3 replicas for true high availability, resolving registry backend failures during node outages in HA deployments.

## 2.7.2

Released on July 11, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.7.2+k8s-1.31</td>
    <td id="center">2.7.2+k8s-1.30</td>
    <td id="center">2.7.2+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.31.8</td>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.124.18</td>
  </tr>
</table>

### Improvements {#improvements-2-7-2}
* Addresses CVE-2025-53547, CVE-2025-22870, and CVE-2025-22872.

## 2.7.1

Released on July 2, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.7.1+k8s-1.31</td>
    <td id="center">2.7.1+k8s-1.30</td>
    <td id="center">2.7.1+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.31.8</td>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.124.18</td>
  </tr>
</table>

### Improvements {#improvements-2-7-1}
* Improves the default host support bundle generated by `./APP_SLUG support-bundle` with better diagnostics for different installation scenarios (such as air gap or proxy installations) and additional network diagnostics collecion. For more information, see [About the Default Embedded Cluster Support Bundle Spec](/embedded-cluster/v3/embedded-troubleshooting#about-the-default-embedded-cluster-support-bundle-spec).
* Updates the Embedded Cluster CLI help menu to use the applciation name instead of the binary name (for example, "Manage the Wordpress Enterprise Admin Console" instead of "Manage the wordpress-enterprise Admin Console").
* Adds a preflight check to block XFS filesystems with `ftype=0` (`d_type` disabled), which are incompatible with the container runtime.

## 2.6.0

Released on June 5, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.6.0+k8s-1.31</td>
    <td id="center">2.6.0+k8s-1.30</td>
    <td id="center">2.6.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.31.8</td>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="3">1.124.17</td>
  </tr>
</table>


### New features {#new-features-2-6-0}
* Adds support for Kubernetes 1.31.

### Improvements {#improvements-2-6-0}
* Improves support for private certificate authorities (CA). During the installation process, the installer will detect the system CA bundle on the host. This CA bundle will be mounted into all Embedded Cluster components that require trust validation, such as KOTS, Velero, and any supporting Pods. This means that the [PrivateCACert template function](https://docs.replicated.com/reference/template-functions-static-context#privatecacert) now returns the name of a the ConfigMap that contains the CA trust store from the host.
* The `--private-ca` flag is now deprecated.
* Improves user input validation when the user is using the `--http-proxy` flag but not the `--https-proxy` flag.

## 2.4.0

Released on May 6, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.4.0+k8s-1.30</td>
    <td id="center">2.4.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.16</td>
  </tr>
</table>

### New features {#new-features-2-4-0}
* Multi-node and high availability clusters are generally available (GA).
   :::note
   Configuring node roles with the `roles` key is still beta.
   :::
* Adds the `join print-command` command, which prints the commands that can be run on nodes to join them to the cluster. This command allows users to access the required join commands from the CLI, rather than needing to go to the Admin Console UI. This is particularly useful for CLI-based and automated creation of multi-node clusters. For more information, see [Automate Controller Node Joins](/embedded-cluster/v3/embedded-manage-nodes#automate-node-joins) in _Manage Multi-Node Clusters with Embedded Cluster_.
* Adds support for the **Multi-node Cluster** license field, which allows you to choose whether a customer can install multi-node Embedded Clusters. If this license option is disabled, customers are not prompted to join nodes during the installation, and the **Add node** button is not present on the **Nodes** page. For more information, see [Built-In License Fields](/vendor/licenses-using-builtin-fields).

### Improvements {#improvements-2-4-0}
* Various improvements to the node join process:
  * The Embedded Cluster binary is hosted and served from the first node where Embedded Cluster was installed. This allows users to copy and paste commands from the Admin Console to download the binary and join new nodes.
  * The `--airgap-bundle` flag is deprecated for the `join` command because the air gap bundle is no longer needed to join nodes to the cluster. This eliminates the need to redownload the air gap bundle on each node before joining.
  * Ensures that the version of the binary used to join a node is the same version that is currently installed on other nodes.
  * When prompted to enable high availability while joining a third or more controller node, the default response is yes to encourage users to enable high availability.

  For more information about joining nodes, see [Manage Multi-Node Clusters with Embedded Cluster](/embedded-cluster/v3/embedded-manage-nodes#automate-node-joins).
* Adds support for configuring `--http-proxy`, `--https-proxy`, and `--no-proxy` for the `install` command through environment variables. The following environment variables can be used instead of the command line flags:
	* `http_proxy` or `HTTP_PROXY`
	* `https_proxy` or `HTTPS_PROXY`
	* `no_proxy` or `NO_PROXY`

  For more information, see [Embedded Cluster Install Options](/embedded-cluster/v3/embedded-cluster-install).

### Bug fixes {#bug-fixes-2-4-0}
* Fixes an issue that prevented a successful upgrade when a Helm extension was manually deleted or corrupted before the upgrade was attempted.
* Fixes an issue that prevented joining nodes after upgrading to a version that added [`workerProfiles`](/embedded-cluster/v3/embedded-config#configure-the-kubelet) in its `unsupportedOverrides` configuration.
* Fixes an issue where the `reset` command appeared to fail when parts of the installation were already cleaned up or were never successfully installed.

## 2.3.1

Released on April 8, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.3.1+k8s-1.30</td>
    <td id="center">2.3.1+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.12</td>
  </tr>
</table>

### Improvements {#improvements-2-3-1}
* When enabling high availability, Embedded Cluster will now wait until rqlite data for KOTS is fully synced to three nodes.

### Bug fixes {#bug-fixes-2-3-1}
* Fixes an issue where installation would fail if a worker profile was not specified in unsupported overrides.
* Fixes an issue that could cause upgrades to fail for clusters with more than seven nodes, because the upgrade job is rescheduled to different nodes too many times.

## 2.3.0 - Removed

:::important
Embedded Cluster 2.3.0 has been removed because new installations do not work unless a worker profile is specified in the Embedded Cluster Config under `unsupportedOverrides`. For more information, see [Configure the Kubelet with k0s Worker Profiles](/embedded-cluster/v3/embedded-config#configure-the-kubelet). Upgrades to 2.3.0 were not affected because worker profiles are not used on upgrades. New upgrades to 2.3.0 are not available. Any users that already upgraded can continue to use 2.3.0.
:::

Released on April 3, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.3.0+k8s-1.30</td>
    <td id="center">2.3.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.11</td>
  </tr>
</table>

### New features {#new-features-2-3-0}
* Adds support for high availability installations when adding a third controller node. If HA isn't yet enabled, users will be prompted to enable HA when adding the third or more controller node.
* Adds an "enable-ha" command for enabling high availability in clusters with three or more controller nodes. Although you are prompted to enable HA when adding nodes, this command can be used if you decline that prompt and later want to enable HA, or if your session is interrupted while HA is being enabled.
* For new installations, the control plane is now set up as highly available within the cluster, enabling the removal of controller nodes from multi-node clusters without affecting pod scheduling.
* Adds support for passing kubelet parameters to nodes by specifying a [k0s worker profile](https://docs.k0sproject.io/head/worker-node-config/#worker-profiles) in the k0s config in the `unsupportedOverrides.k0s` section of the Embedded Cluster config. Although `workerProfiles` is an array in the k0s config, Embedded Cluster will take the first worker profile in the array and apply it to all nodes in the cluster. This lets you modify the kubelet configuration on all nodes in the cluster.

### Improvements {#improvements-2-3-0}
* Host preflights are updated to check that port 7443 is available on the loopback interface of the host, rather than being available on all network interfaces.
* Stability improvements for enabling high availability when adding a third controller node.
* Ensures that Embedded Cluster components like the Admin Console and rqlite only run on controller nodes.
* Output from the `join` and `reset` commands no longer mentions "controller nodes," which is terminology users wouldn't be familiar with. The controller node role name is used if custom roles are defined in the Embedded Cluster Config.
* Adds `-y` as an alias for `--yes` in the `join` and `restore` commands.
* Debug logs of the installation will now include the Embedded Cluster and k0s versions.
* Adds support for installing on hosts where the hostname includes uppercase letters.

### Bug fixes {#bug-fixes-2-3-0}
* Fixes an issue where the UI continues to display the old Admin Console after an upgrade, which results in the previous version of the application showing as the currently deployed version.

## 2.2.0

Released on March 25, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.2.0+k8s-1.30</td>
    <td id="center">2.2.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.14</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.9</td>
  </tr>
</table>

### New features {#new-features-2-2-0}
* Adds support for using custom domains to alias the replicated.app and proxy.replicated.com endpoints in Embedded Cluster installations. To use custom domains, first add your custom domains in the Vendor Portal, then set `spec.domains.proxyRegistryDomain` and `spec.domains.replicatedAppDomain` in the Embedded Cluster Config. For more information, see [Configure Embedded Cluster to Use Custom Domains](/vendor/custom-domains-using#ec).
* Removes all calls to endpoints other than replicated.app and proxy.replicated.com (or the configured custom domains for these endpoints). This simplifies the process for enterprises to deploy Embedded Cluster by minimizing the number of endpoints to whitelist.

### Improvements {#improvements-2-2-0}
* Adds a host preflight to check that the data directory is executable.
* Adds the common cloud metadata service IP address (`169.254.169.254`) to the no_proxy list by default. This facilitates the detection of a machine's public IP address during installation so the Admin Console URL can be displayed.
* When joining a controller node, a warning is printed that explains how the user should not join another node until the controller joins successfully.
* The `join` command now waits for worker nodes to be ready before saying the join succeeded. Previously, `join` only waited when joining controllers.

## 2.1.3

Released on February 19, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.1.3+k8s-1.30</td>
    <td id="center">2.1.3+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.4</td>
  </tr>
</table>

### Improvements {#improvements-2-1-3}
* During `install` and `join`, permissions for the data directory are set to 755 to ensure successful operation.
* Adds a preflight check to verify execute permissions on the data directory and its parent directories. This prevents installation issues, including etcd permissions issues.
* The following kernel parameters are configured automatically: `fs.inotify.max_user_instances = 1024` and `fs.inotify.max_user_watches = 65536`.
* Adds a preflight check to ensure the following kernel parameters are set correctly: `fs.inotify.max_user_instances = 1024` and `fs.inotify.max_user_watches = 65536`.
* Surfaces better error messages during the installation if the node is not ready.

## 2.1.2

Released on February 19, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.1.2+k8s-1.30</td>
    <td id="center">2.1.2+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.4</td>
  </tr>
</table>

### Improvements {#improvements-2-1-2}
* The preflight check that ensures the system clock is synchronized no longer requires NTP to be active. This accommodates systems where the clock is managed by alternative protocols (e.g., PTP).
* If firewalld is enabled, it is now automatically configured at install time to allow required network traffic in the cluster.

### Bug fixes {#bug-fixes-2-1-1}
* Fixes host preflight failures for kernel modules in environments where kernel modules are built in.

## 2.1.1

Released on February 18, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.1.1+k8s-1.30</td>
    <td id="center">2.1.1+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.4</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-2-1-1}
* Installing now waits for the Local Artifact Mirror systemd service to be healthy before proceeding, and any errors are reported. Previously, the install appeared successful even if LAM failed to start.
* Fixes host preflight failures for kernel modules in environments where kernel modules are built in.

## 2.1.0

Released on February 14, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.1.0+k8s-1.30</td>
    <td id="center">2.1.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.4</td>
  </tr>
</table>

### Improvements {#improvements-2-1-0}
* The following kernel parameters are configured automatically: `net.ipv4.conf.all.forwarding = 1`, `net.ipv4.conf.default.forwarding = 1`, `net.bridge.bridge-nf-call-iptables = 1`, `net.ipv4.conf.default.rp_filter = 0`, and `net.ipv4.conf.all.rp_filter = 0`.
* The following kernel modules are configured automatically: `overlay`, `ip_tables`, `br_netfilter`, and `nf_conntrack`.
* Adds a preflight check to ensure the following kernel parameters are set correctly: `net.ipv4.conf.all.forwarding = 1`, `net.ipv4.conf.default.forwarding = 1`, `net.bridge.bridge-nf-call-iptables = 1`, `net.ipv4.conf.default.rp_filter = 0`, and `net.ipv4.conf.all.rp_filter = 0`.
* Adds a preflight check to ensure the `overlay`, `ip_tables`, `br_netfilter`, and `nf_conntrack` kernel modules were configured correctly.
* Adds a preflight check to ensure a node's IP address is not within the Pod and Service CIDR ranges that will be used by Kubernetes. If a conflict exists, a different CIDR block can be specified with `--cidr` or a different network interface can be specified with `--network-interface`.
* Adds a preflight check to ensure that SELinux is not running in enforcing mode.

:::note
This preflight requirement was removed in Embedded Cluster 2.8.0, which added support for installing in SELinux environments, including enforcing mode. See the [2.8.0 release notes](#improvements-2-8-0).
:::

### Bug fixes {#bug-fixes-2-1-0}
* Fixes an issue when installing on Amazon Linux 2 and other older Linux distributions that causes the installation to timeout waiting for storage to be ready.

## 2.0.0

Released on February 7, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">2.0.0+k8s-1.30</td>
    <td id="center">2.0.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.3</td>
  </tr>
</table>

### New features {#new-features-2-0-0}
* The 2.0 release of Embedded Cluster introduces architecture changes that improve the reliability of the upgrade process, particularly the upgrade of Helm extensions like the Admin Console, OpenEBS, and vendor-supplied Helm extensions. As part of these improvements, upgrades from Embedded Cluster versions earlier than 1.8 are not supported. Online instances running Embedded Cluster versions earlier than 1.8.0 must upgrade to an Embedded Cluster version from 1.8.0 to 1.22.0 before upgrading to 2.0.0. Air gap instances running Embedded Cluster versions earlier than 1.8.0 must upgrade to version 1.8.0 before upgrading to later versions, including 2.0.0. If you have customers running these earlier versions, Replicated recommends using a [required release](https://docs.replicated.com/vendor/releases-about#properties) to ensure your customers upgrade to a supported version first.

### Improvements {#improvements-2-0-0}
* If you don't provide a new Admin Console password to `admin-console reset-password`, you'll be prompted for one. This prevents the password from ending up in your terminal history.
* If there is no TTY (like in CI), the CLI suppresses repeated log lines when there is a spinner, making output more readable.

## 1.22.0

Released on January 24, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.22.0+k8s-1.30</td>
    <td id="center">1.22.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.9</td>
    <td id="center">1.29.13</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.124.0</td>
  </tr>
</table>

### New features {#new-features-1-22-0}
* Updates the disaster recovery alpha feature so that rather than having to apply specific labels to all the resources you want backed up, you now have full control over how your application is backed up and restored. Specifically, you now provide a Velero Backup resource and a Restore resource in your application release. These resources are used to back up and restore your application, separate from the Embedded Cluster infrastructure. For more information, see [Disaster Recovery for Embedded Cluster](/embedded-cluster/v2/embedded-disaster-recovery).

## 1.21.0

Released on January 22, 2025

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.21.0+k8s-1.30</td>
    <td id="center">1.21.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.6</td>
    <td id="center">1.29.10</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.123.1</td>
  </tr>
</table>

### New features {#new-features-1-21-0}
* The `--no-prompt` flag is deprecated and replaced with the `--yes` flag. `--no-prompt` will be removed in a future release.
* The `--skip-host-preflights` flag is deprecated and replaced with `--ignore-host-preflights`. When `--ignore-host-preflights` is passed, the host preflights are still executed, but the user is prompted and can choose to continue if failures occur. This new behavior ensures that users see any incompatibilities in their environment, while still enabling them to bypass failures if absolutely necessary. To ignore host preflight failures in automation, use both the `--ignore-host-preflights` and `--yes` flags to address the prompt for `--ignore-host-preflights`. `--skip-host-preflights` will be removed in a future release.

### Improvements {#improvements-1-21-0}
* Adds preflight checks to ensure nodes joining the cluster can communicate with all other nodes in the cluster on ports 6443, 9443, 2380, and 10250.
* Adds a preflight check to ensure that communication can occur between the Pod and Service CIDRs that Kubernetes will use. When this preflight fails, it's often because of a firewall configuration that blocks communication between the Pod and Service CIDRs.
* Adds a preflight check to ensure IP forwarding is enabled (`net.ipv4.ip_forward = 1`). Many machines have IP forwarding disabled by default. As of 1.19.0, Embedded Cluster uses a sysctl configuration file to enable IP forwarding, so this preflight should only fail if Embedded Cluster couldn't enable IP forwarding.
* Adds a preflight check to ensure that a nameserver is configured in `/etc/resolv.conf`.
* If a network interface is not specified with the `--network-interface` flag, Embedded Cluster will use improved logic to determine which interface to use.
* The license file is now stored in the data directory and is included in host support bundles.
* Host support bundles now include whether `/etc/resolv.conf` has at least one nameserver configured.
* Host support bundles now include  the output of `firewall-cmd --list-all`.
* Potentially sensitive CLI flag values are no longer included in metrics reporting.
* Usage and error messages have been improved for understandability.
* `kubernetes.default.svc.cluster.local` has been added as a Kubernetes API server SAN.

### Bug fixes {#bug-fixes-1-21-0}
* Support bundles now check that `modprobe`, `mount`, and `umount` exist in PATH rather than at hardcoded locations.
* Fixes an issue where `reset` commands run on partially-installed clusters could fail with errors like `no matches for kind "Installation"`.

## 1.19.0

Released on November 14, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.19.0+k8s-1.30</td>
    <td id="center">1.19.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.5</td>
    <td id="center">1.29.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.121.0</td>
  </tr>
</table>

### New features {#new-features-1-19-0}
* Adds preflight checks to ensure that the following kernel parameters are set: `net.ipv4.conf.default.arp_filter = 0`, `net.ipv4.conf.default.arp_ignore = 0`, `net.ipv4.conf.all.arp_filter = 0`, and `net.ipv4.conf.all.arp_ignore = 0`.
* The following kernel parameters will be written to `/etc/sysctl.d/99-embedded-cluster.conf` and configured automatically during installation: `net.ipv4.ip_forward = 1`, `net.ipv4.conf.default.arp_filter = 0`, `net.ipv4.conf.default.arp_ignore = 0`, `net.ipv4.conf.all.arp_filter = 0`, and `net.ipv4.conf.all.arp_ignore = 0`. An error will not occur if Embedded Cluster fails to set these kernel parameters at install time. Instead, the aforementioned preflight checks will instruct the user to set these parameters.

### Improvements {#improvements-1-19-0}
* If a user downloads an air gap bundle but attempts to install without it, the user will be instructed how to pass the air gap bundle to `install`. They will then be asked if they want to continue with an online installation anyway.

## 1.18.0

Released on November 8, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.18.0+k8s-1.30</td>
    <td id="center">1.18.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.5</td>
    <td id="center">1.29.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.120.3</td>
  </tr>
</table>

### New features {#new-features-1-18-0}
* Adds support for passing ConfigValues using the `--config-values` flag for the `install` command. This also enables automated installations of both Embedded Cluster and the application.

### Improvements {#improvements-1-18-0}
* When the Admin Console URL is printed at the end of the `install` command, it will now use the public IP address instead of the private IP address for AWS EC2 instances that use IMDSv2.
* During setup of the Admin Console when a self-signed certificate is used, the instructions are updated to better inform users how to ignore the warning on different browsers.

### Bug fixes {#bug-fixes-1-18-0}
* Fixes an issue where registry logs weren't included in support bundles.
* Fixes an issue when installing on Azure that caused the Admin Console URL shown at the end of the `install` command to use the private IP address rather than the public IP address.
* Fixes an issue that prevented you from updating an application if the new version contained a required config item without a `default` or `value` set.
* The copy button now works for the command to validate the authenticity of the self-signed certificate during Admin Console setup.
* Fixes an issue where the **Config** page showed an error and wouldn't load.

## 1.17.0

Released on November 4, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.17.0+k8s-1.30</td>
    <td id="center">1.17.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.5</td>
    <td id="center">1.29.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.120.1</td>
  </tr>
</table>

### New features {#new-features-1-17-0}
* Adds support for partial rollbacks. Partial rollbacks are supported only when rolling back to a version where there is no change to the Embedded Cluster Config compared to the currently-installed version. For example, users can roll back to release version 1.0.0 after upgrading to 1.1.0 only if both 1.0.0 and 1.1.0 use the same [Embedded Cluster Config](/embedded-cluster/v3/embedded-config). For more information about how to enable rollbacks for your application in the Replicated Application custom resource, see [allowRollback](/reference/custom-resource-application#allowrollback) in _Application_.
* Introduces a new landing page and guided installation workflow for the Admin Console.

### Improvements {#improvements-1-17-0}
* Removes unused infrastructure images from the data directory on upgrades to free up storage space.
* Adds additional host collectors and analyzers to improve troubleshooting with support bundles.
* Support bundles now include information on connectivity between Pods and nodes to help resolve networking issues more quickly.
* The preflight check for connectivity to replicated.app and proxy.replicated.com now use any private CAs provided with `--private-ca`, in case a man-in-the-middle proxy is in use.

### Bug fixes {#bug-fixes-1-17-0}
* Fixes a panic that occurred when prompted to proceed after preflight warnings.
* Fixes an issue where `troubleshoot.sh/v1beta2` was erroneously printed to the screen during installation.

## 1.16.0

Released on October 23, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.16.0+k8s-1.30</td>
    <td id="center">1.16.0+k8s-1.29</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.30.5</td>
    <td id="center">1.29.9</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.119.0</td>
  </tr>
</table>

### New features {#new-features-1-16-0}
* Adds support for Kubernetes 1.30 and removes support for 1.28.
* Adds a `--data-dir` flag to the `install` and `restore` commands so the data directory can be specified. By default, the data directory is `/var/lib/embedded-cluster`. If the `--data-dir` flag was provided at install time, then the same data directory must be provided when restoring. For more information, see [install](/embedded-cluster/v3/embedded-cluster-install) and [Disaster Recovery for Embedded Cluster](/embedded-cluster/v2/embedded-disaster-recovery).
* Adds an `admin-console reset-password` command that allows resetting the password for the Admin Console.
* Adds a `--cidr` flag to the `install` command that replaces the `--pod-cidr` and `--service-cidr` flags. The CIDR range specified with the `--cidr` flag is split and used for both the Pod and Service CIDRs. See [install](/embedded-cluster/v3/embedded-cluster-install).
   :::note
   The `--pod-cidr` and `--service-cidr` flags are hidden, but still functional. Replicated recommends that you update any automation that uses the `--pod-cidr` and
   `--service-cidr` flags to use the `--cidr` flag instead.
   :::
* Adds the following preflight checks:
  * Verify that the CIDR range used for the cluster does not overlap with existing routes.
  * Verify the CPU supports x86-64-v2.
  * Verify the data directory (`/var/lib/embedded-cluster` by default) is not symlinked.

### Improvements {#improvements-1-16-0}
* For new installations, the `k0s` and `openebs-local` directories are now subdirectories of `/var/lib/embedded-cluster`. With this change, Embedded Cluster now only documents and includes preflight checks for `/var/lib/embedded-cluster`.
* Adds the `support-bundle` command to make it easier to generate support bundles. For more information, see [Generating Support Bundles for Embedded Cluster](/vendor/support-bundle-embedded).
* Improves the reliability of waiting for the Kubernetes server to start.
* Collects more information about the cluster in support bundles, including the Local Artifact Mirror and Kubernetes API Server logs.
* Requires that the Admin Console password is at least six characters.
* Improves the flexibility of configuring the Cluster Resources collector in support bundle specs by limiting KOTS's default collection to its own namespace.

### Bug fixes {#bug-fixes-1-16-0}
* Fixes an issue that could occur when resetting a worker node that used a custom data directory.
* Fixes an issue where k0s images were not updated within the cluster when k0s was upgraded.
* Fixes an issue where upgrading a cluster with a worker node that used a version of Embedded Cluster earlier than 1.15 would fail.
* Fixes an issue that prevented you from upgrading to an application version that didn't have Config and preflights.
* Fixes an issue where the Admin Console could reach out the internet when generating a support bundle in air gap environments.
* Fixes an issue that prevented you from installing Embedded Cluster using a multi-channel license and a channel other than the license's default.
* Fixes an issue that could cause the registry to fail to upgrade in air gap installations.
* Fixes an issue where the Replicated SDK failed to deploy if a private CA was provided to the installation but the SDK was installed into a different namespace than KOTS.
* If an application includes the Replicated SDK, the SDK will be deployed with the same ClusterRole as the Admin Console.
* Fixes an issue where node joins failed because of a version mismatch, even though the versions were the same.

## 1.15.0 - Removed

:::important
Embedded Cluster 1.15.0 has been removed and is not available for use because of issues with upgrades. It continues to work for anyone already using it.
:::

Released on October 10, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.15.0+k8s-1.29</td>
    <td id="center">1.15.0+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.9</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.117.5</td>
  </tr>
</table>

### New features {#new-features-1-15-0}
* Adds the `--data-dir` flag to the `install` command so the data directory can be specified. By default, the data directory is `/var/lib/embedded-cluster`.

### Improvements {#improvements-1-15-0}
* Adds a preflight check to ensure the CPU supports x86-64-v2.
* Adds a preflight check to ensure the data directory (`/var/lib/embedded-cluster` by default) is not symlinked.
* Adds the `--data-dir` flag to the `restore` command. When restoring a backup that used a non-default data directory (i.e., the `--data-dir` flag was provided at install time), the same data directory must be provided when restoring.
* For new installations, the `k0s` and `openebs-local` directories are now subdirectories of `/var/lib/embedded-cluster`. We will only document and preflight for `/var/lib/embedded-cluster` now.
* The Admin Console password must be at least six characters.

### Bug fixes {#bug-fixes-1-15-0}
* Fixes an issue that prevented you from installing Embedded Cluster using a multi-channel license and a channel other than the license's default.
* Fixes an issue that could cause the registry to fail to upgrade in air gap installations.
* Fixes an issue where node joins failed because of a version mismatch, even though the versions were the same.

## 1.14.2

Released on September 26, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.14.2+k8s-1.29</td>
    <td id="center">1.14.2+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.8</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.117.3</td>
  </tr>
</table>

### Improvements {#improvements-1-14-2}

* Preflight checks for the Admin Console and local artifact mirror ports now take into consideration ports specified by the user with the `--admin-console-port` and `--local-artifact-mirror-port` flags.
* Improves the display of preflight failures so they're more readable.

## 1.14.1

Released on September 26, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.14.1+k8s-1.29</td>
    <td id="center">1.14.1+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.8</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.117.3</td>
  </tr>
</table>

### New features {#new-features-1-14-1}

* Adds host preflight checks to ensure that the required ports are open and available. For more information, see [Port Requirements](/embedded-cluster/v3/embedded-overview#port-requirements).

### Improvements {#improvements-1-14-1}

* Adds the `--network-interface` flag for the `join` command so a network interface can optionally be selected when joining nodes. If this flag is not provided, the first valid, non-local network interface is used.
* The `reset` command now automatically reboots the machine, and the optional `--reboot` flag is no longer available. A reboot is required to reset iptables.

### Bug fixes {#bug-fixes-1-14-1}

* Fixes an issue where nodes could fail to join with the error "unable to get network interface for address."

## 1.14.0

Released on September 24, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.14.0+k8s-1.29</td>
    <td id="center">1.14.0+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.8</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.117.3</td>
  </tr>
</table>

### New features {#new-features-1-14-0}

* Introduces the `--admin-console-port` and `--local-artifact-mirror-port` flags to the `install` command so the ports for the Admin Console (default 30000) and the local artifact mirror (default 50000) can be chosen.
* Introduces the `--local-artifact-mirror-port` flag to the `restore` command so the port used for the local artifact mirror can be selected during the restore. If no port is provided, the port in use when the backup was taken will be used.
* Introduces the `--network-interface` flag to the `install` command so a network interface can be selected. If a network interface is not provided, the first valid, non-local network interface is used.

### Improvements {#improvements-1-14-0}

* When a proxy server is configured, the default network interface's subnet will automatically be added to the no-proxy list if the node's IP address isn't already included.
* When joining nodes to an Embedded Cluster, the correct network interface is chosen based on the node IP address in the join command.
* The static IP addresses for replicated.app and proxy.replicated.com are now included in the failure messages for the preflight checks that verify connectivity to those endpoints, making it easier for end users to allowlist those endpoints.
* If the Replicated SDK is deployed by KOTS as part of an application, the SDK will automatically be configured with any additional CA certificates provided to `--private-ca` flag for the `install` command.


## 1.13.1

Released on September 20, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.13.1+k8s-1.29</td>
    <td id="center">1.13.1+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.8</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.117.1</td>
  </tr>
</table>

### Bug fixes {#bug-fixes-1-13-1}

* Fixes an issue where you could not upgrade to a version that had special characters like `+` in the version label.

## 1.13.0

Released on September 17, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.13.0+k8s-1.29</td>
    <td id="center">1.13.0+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.8</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.117.0</td>
  </tr>
</table>

### New features {#new-features-1-13-0}

* Adds the [`PrivateCACert` template function](/reference/template-functions-static-context#privatecacert) to return the name of a ConfigMap containing additional trusted CA certificates provided by the end user with the `--private-ca` flag for the `install` command.

### Bug fixes {#bug-fixes-1-13-0}

* Fixes an issue where user-provided proxy configuration was removed during upgrades.
* Fixes an issue where the disk performance preflight failed on certain architectures where fio was unable to run.

## 1.12.1

Released on September 13, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.12.1+k8s-1.29</td>
    <td id="center">1.12.1+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.8</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.116.1</td>
  </tr>
</table>

### New features {#new-features-1-12-1}

* Adds the ability to provide additional trusted certificate authority certificates with the `install` command's `--private-ca` flag. This is useful when Embedded Cluster is installed behind an enterprise proxy that intercepts traffic and issues its own certificates.

### Bug fixes {#bug-fixes-1-12-1}

* Removes unnecessary values that were previously added to the no proxy list automatically.
* KOTS now uses the fully qualified `.svc.cluster.local` address when making requests to the `kotsadm-rqlite` service to simplify HTTP proxy configuration.

## 1.12.0

Released on September 11, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.12.0+k8s-1.29</td>
    <td id="center">1.12.0+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.8</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.116.0</td>
  </tr>
</table>

### Improvements {#improvements-1-12-0}

* Available updates and the check for updates button are shown on the **Dashboard** page of the Admin Console. The check for updates button is now also shown on the **Version history** page. These were removed in a previous version.
* The **Nodes** page displays guidance and easier access to the node join command during initial install.
* When nodes need to be added to the cluster during a restore operation, the `join` command is more clearly shown in the Admin Console.
* Hides a banner on the **View Files** page that told users to use `kubectl kots` commands that are not intended for Embedded Cluster.
* KOTS now uses the fully qualified `.svc.cluster.local` address when making requests to the `kotsadm-rqlite` and `kotsadm-minio` services for simplified HTTP proxy configuration using `NO_PROXY=.cluster.local`.

### Bug fixes {#bug-fixes-1-12-0}

* Fixes an issue where the values provided to the `--http-proxy`, `--https-proxy`, and `--no-proxy` flags for the kots install command were not propagated to the Replicated SDK.

## 1.11.1

Released on August 30, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.11.1+k8s-1.29</td>
    <td id="center">1.11.1+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.7</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.114.0</td>
  </tr>
</table>

### Improvements {#improvements-1-11-1}

* Adds a host preflight check to ensure that disk performance is sufficient for etcd. Specifically, the P99 write latency must be less than 10 ms.

## 1.11.0

Released on August 23, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.11.0+k8s-1.29</td>
    <td id="center">1.11.0+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.7</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.114.0</td>
  </tr>
</table>

### Improvements {#improvements-1-11-0}

* The default range available for NodePorts is now 80-32767 instead of 30000-32767. Many customers used [`unsupportedOverrides`](/embedded-cluster/v3/embedded-config#unsupportedoverrides) to configure this wider range for use with things like an ingress controller, so we have adjusted the default range accordingly. Changes to this range are not applied on upgrades, so existing installations will not be changed.
* Adds host preflight checks for connecting to replicated.app and proxy.replicated.com. If you use a custom domain for replicated.app, the custom domain will be used in the preflight check.
* Adds a host preflight check to ensure that neither `nameserver localhost` nor `nameserver 127.0.0.1` is present in `resolv.conf`.

### Bug fixes {#bug-fixes-1-11-0}

* Fixes several issues that caused node resets to fail. Single-node clusters are no longer drained before being reset. Resets will no longer fail with the error `unable to get installation` if the installation failed early on. And node resets will now work if bind mounts are used for `/var/lib/embedded-cluster`, `/var/lib/k0s`, and `/var/openebs`.
* Fixes an issue where preflight checks for `modprobe`, `mount`, and `unmount` in `PATH` did not use absolute paths.
* Fixes an issue where restoring did not work with S3-compatible object stores other than AWS S3.

## 1.10.0

Released on August 13, 2024

<table>
  <tr>
    <th>Version</th>
    <td id="center">1.10.0+k8s-1.29</td>
    <td id="center">1.10.0+k8s-1.28</td>
  </tr>
  <tr>
    <th>Kubernetes Version</th>
    <td id="center">1.29.7</td>
    <td id="center">1.28.11</td>
  </tr>
  <tr>
    <th>KOTS Version</th>
    <td id="center" colspan="2">1.114.0</td>
  </tr>
</table>

### New features {#new-features-1-10-0}

* Adds support for the `dropdown` config item type, which creates a dropdown on the config screen. See [`dropdown`](/reference/custom-resource-config#dropdown) in Config.
* Adds the `radio` config item type, which is functionally equivalent to the `select_one` item type but is more clearly named. The `select_one` config item type is deprecated in favor of `radio` but is still fully functional. See [`radio`](/reference/custom-resource-config#radio) in _Config_.

:::note
For release notes for Embedded Cluster versions earlier than 1.10.0, see the [Embedded Cluster GitHub releases page](https://github.com/replicatedhq/embedded-cluster/releases).
:::
