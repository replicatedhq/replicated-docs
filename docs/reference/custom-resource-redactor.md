# Redactor

This topic describes how to define redactors with the Redactor custom resource.

:::note
Custom redactors apply to support bundles. Preflight checks apply the built-in redactors only.
:::

## Overview

Preflight checks and support bundles include built-in redactors. These built-in redactors use regular expressions to identify and hide potentially sensitive data before it is analyzed. For example, the built-in redactors hide values that match common patterns for data sources, passwords, and user IDs that can be found in standard database connection strings. They also hide environment variables with names that begin with words like token, password, or user. To view the complete list of regex patterns for the built-in redactors, see [`redact.go`](https://github.com/replicatedhq/troubleshoot/blob/main/pkg/redact/redact.go#L204) in the open-source Troubleshoot GitHub repo.

You can also add custom redactors to support bundles using the Redactor custom resource manifest file. For example, you can redact API keys or account numbers, depending on your customer needs. For more information about redactors, see [Redacting Data](https://troubleshoot.sh/docs/redact/) in the Troubleshoot documentation.

## Defining Custom Redactors

You can add custom redactors using the following basic Redactor custom resource manifest file (`kind: Redactor`):

```yaml
apiVersion: troubleshoot.sh/v1beta2
kind: Redactor
metadata:
  name: sample
spec:
  redactors: []
```

### Where to include the Redactor resource {#include}

How you deliver the Redactor resource depends on how customers install your application:

<table>
  <tr>
    <th width="30%">Installation method</th>
    <th width="70%">Where to include the Redactor</th>
  </tr>
  <tr>
    <td>KOTS and Embedded Cluster v2</td>
    <td>Add the Redactor resource to the release.</td>
  </tr>
  <tr>
    <td>Embedded Cluster v3</td>
    <td>Add the Redactor resource to the release, or package the spec in a labeled Secret in your Helm chart. Redactors continue to use `troubleshoot.sh/v1beta2`. The `v1beta3` API version applies only to the Preflight custom resource. See [Add custom redactors](/embedded-cluster/v3/embedded-using#redactors) in <em>Configure Embedded Cluster</em>.</td>
  </tr>
  <tr>
    <td>Helm</td>
    <td>Package the spec in a Secret in your chart's `templates/` directory. Label the Secret `troubleshoot.sh/kind: support-bundle` and put the spec in the `redactor-spec` data key. The `kubectl support-bundle --load-cluster-specs` command discovers labeled resources in the cluster. Use a Secret, because a rendered spec can contain the values it redacts.</td>
  </tr>
</table>

### Skip built-in redactors for selected files {#exclude-files}

With `kubectl support-bundle` v0.135.0 or later, you can skip built-in redactors for files you have reviewed for sensitive data. The files stay in the bundle, and matching custom redactors still run. If no custom rule matches, the file contents remain unchanged.

Embedded Cluster supports `excludeFiles` starting in versions 2.20.5 (v2) and 3.25.3 (v3). To apply exclusions in the KOTS Admin Console, use KOTS v1.134.8 or later. This requirement also applies to the KOTS add-on for kURL. The KOTS v1.134.8 add-on requires kURL v2026.12.21-0 or later.

Add `builtinRedactors` to the `spec` of your Redactor. Use paths relative to the bundle root. This example skips built-in redactors for `.log` files in `myapp/loki-export/` and keeps them enabled in subdirectories.

```yaml
apiVersion: troubleshoot.sh/v1beta2
kind: Redactor
metadata:
  name: reviewed-exports
spec:
  builtinRedactors:
    excludeFiles:
      - myapp/loki-export/*.log
```

In v0.135.2 and later, `kubectl support-bundle --load-cluster-specs` applies exclusions from Redactors in labeled Secrets and ConfigMaps. Customers don't need to pass a discovered Redactor again with `--redactors`. For more information about packaging the Redactor in your Helm chart, see [Where to include the Redactor resource](#include) in this document.

In v0.135.0 and v0.135.1, the plugin ignores exclusions in discovered Redactors. To apply exclusions with these versions, save the Redactor as `redactor.yaml` and pass it explicitly with `--redactors ./redactor.yaml`.

Exclusions apply to matching files across the entire bundle, including files that other specs collect. In v0.135.2 and later, a warning identifies each discovered Redactor that sets exclusions and the Secret or ConfigMap that contains it. Use `--namespace` or `--selector` to limit which specs the plugin discovers. Inspect the bundle before sharing it.

## Objects and Fields

A redactor supports two objects: `fileSelector` and `removals`. These objects specify the files the redactor applies to and how the redactions occur. For more information and examples of these fields, see [Redactor Example](#example) on this page and [Redactors](https://troubleshoot.sh/docs/redact/redactors/) in the Troubleshoot documentation.

### fileSelector

The `fileSelector` object determines which files the redactor is applied to. If this object is omitted from the manifest file, the redactor is applied to all files. This object supports the following optional fields:

<table>
  <tr>
    <th width="30%">Field Name</th>
    <th width="70%">Description</th>
  </tr>
  <tr>
    <td><code>file</code></td>
    <td>(Optional) Specifies a single file for redaction.</td>
  </tr>
  <tr>
    <td><code>files</code></td>
    <td>(Optional) Specifies multiple files for redaction.</td>
  </tr>
</table>

Globbing is used to match files. For example, <code>/my/test/glob/*</code> matches <code>/my/test/glob/file</code>, but does not match <code>/my/test/glob/subdir/file</code>.

In Troubleshoot v0.135.0 and later, custom file selectors cause redaction to fail if the bundle contains a symbolic link to a directory. Remove the directory link or use only redactors that apply to all files.

### removals

The `removals` object is required and defines the redactions that occur. This object supports the following fields. At least one of these fields must be specified:

<table>
  <tr>
    <th width="30%">Field Name</th>
    <th width="70%">Description</th>
  </tr>
  <tr>
    <td><code>regex</code></td>
    <td>(Optional) Allows a regular expression to be applied for removal and redaction on lines that immediately follow a line that matches a filter. The <code>selector</code> field is used to identify lines, and the <code>redactor</code> field specifies a regular expression that runs on the line after any line identified by <code>selector</code>. If <code>selector</code> is empty, the redactor runs on every line. Using a <code>selector</code> is useful for removing values from pretty-printed JSON, where the value to be redacted is pretty-printed on the line beneath another value.<br></br><br></br>Matches to the regex are removed or redacted, depending on the construction of the regex. Any portion of a match not contained within a capturing group is removed entirely. The contents of capturing groups tagged <code>mask</code> are masked with <code>***HIDDEN***</code>. Capturing groups tagged <code>drop</code> are dropped.</td>
  </tr>
  <tr>
    <td><code>values</code></td>
    <td>(Optional) Specifies values to replace with the string <code>***HIDDEN***</code>.</td>
  </tr>
  <tr>
    <td><code>yamlPath</code></td>
    <td>(Optional) Specifies a <code>.</code>-delimited path to the items to be redacted from a YAML document. If an item in the path is the literal string <code>*</code>, the redactor is applied to all options at that level.<br></br><br></br>Files that fail to parse as YAML or do not contain any matches are not modified. Files that do contain matches are re-rendered, which removes comments and custom formatting. Multi-document YAML is not fully supported. Only the first document is checked for matches, and if a match is found, later documents are discarded entirely.</td>
  </tr>
</table>

## Redactor Example {#example}

The following example shows `regex` and `yamlPath` redaction for a support bundle:

```yaml
apiVersion: troubleshoot.sh/v1beta2
kind: Redactor
metadata:
  name: my-redactor-name
spec:
  redactors:
  - name: all files # as no file is specified, this redactor will run against all files
    removals:
      regex:
      - redactor: (another)(?P<mask>.*)(here) # this will replace anything between the strings `another` and `here` with `***HIDDEN***`
      - selector: 'S3_ENDPOINT' # remove the value in lines immediately following those that contain the string `S3_ENDPOINT`
        redactor: '("value": ").*(")'
      yamlPath:
      - "abc.xyz.*" # redact all items in the array at key `xyz` within key `abc` in YAML documents
```
