# Create and edit channels

This topic describes how to create and edit channels using the Replicated Vendor Portal. For more information about channels, see [About Channels and Releases](releases-about).

For information about creating channels with the Replicated CLI, see [channel create](/reference/replicated-cli-channel-create).

For information about creating and managing channels with the Vendor API v3, see the [channels](https://replicated-vendor-api.readme.io/reference/createchannel) section in the Vendor API v3 documentation.

## Create a channel

To create a channel with the Replicated CLI, run `replicated channel create --name NAME --description DESCRIPTION`. Then, enable semantic versioning as described in [Enable semantic versioning](#enable-semantic-versioning). The CLI can't turn on the new air gap bundle format. Turn it on in the Vendor Portal or with the Vendor API. See [Edit channel settings](#edit-channel-settings) and [Change air gap settings with the Vendor API](#airgap-api).

To create a channel in the Vendor Portal:

1. From the Replicated [Vendor Portal](https://vendor.replicated.com), select **Channels** from the left menu.
1. Click **Create Channel**.

   The Create a new channel dialog opens. For example:

   <img src="/images/channels-create.png" alt="Create channel dialog" width="400px"/>

1. Enter a name and description for the channel.

   The Vendor Portal generates the channel's slug from the name. The slug is part of customers' Helm and Embedded Cluster install commands, and renaming the channel later changes it. See [Edit channel settings](#edit-channel-settings).

1. (Recommended) Enable semantic versioning on the channel if it is not enabled by default by turning on **Enable semantic versioning**. For more information about semantic versioning and defaults, see [Semantic Versioning](releases-about#semantic-versioning).

1. Enable an air gap bundle format that supports image digests and deduplication of image layers, by turning on **Enable new air gap bundle format**. This format is required for air gap installations with Replicated Embedded Cluster. For more information, see [Use Image Tags and Digests](private-images-tags-digests).

1. Click **Create Channel**.

## Edit channel settings

:::note
Renaming a channel changes its slug. For example, renaming `Unstable` to `Edge` changes the slug from `unstable` to `edge`. Any saved Helm chart URL (`oci://registry.replicated.com/APP_SLUG/CHANNEL_SLUG/CHART_NAME`) or Embedded Cluster download URL that uses the old slug stops working, including in customers' CI pipelines and GitOps repositories.

The `stable` slug is left out of Helm chart URLs, so renaming the Stable channel adds a channel segment to its customers' chart URLs.

Renaming the channel back to its original name usually restores the original slug, as long as no other channel in the application has taken it.
:::

To edit the settings of an existing channel:

1. In the Vendor Portal, select **Channels** from the left menu.
1. Click the gear icon on the top right of the channel that you want to modify.

   The Channel settings dialog opens. For example:

   <img src="/images/channel-settings.png" alt="Channel Settings dialog in the Vendor Portal" width="500"/>

1. Edit the fields and click **Save**.

   For more information about channel settings, see [Channel Settings](releases-about#channel-settings) in _About Channels and Releases_.

1. If you renamed the channel, send customers on the channel their updated install and upgrade commands. To get a customer's updated commands, open the customer's install instructions in the Vendor Portal or run `replicated customer inspect`. To see the channel's new slug, run `replicated channel ls --output json`.

### Change air gap settings with the Vendor API {#airgap-api}

You can also change a channel's air gap settings with the Vendor API. This requires a Vendor API token with the `kots/app/[:appid]/channel/[:channelid]/update` RBAC policy. To install the Replicated CLI and give it your token, see [Authenticate](/reference/replicated-cli-installing#auth) in _Install the Replicated CLI_. To get application and channel IDs, run `replicated app ls` and `replicated channel ls`.

For example, to turn on the new air gap bundle format, which supports image digests and deduplication of image layers and is required for air gap installations with Embedded Cluster:

```bash
replicated api patch /v3/app/APP_ID/channel/CHANNEL_ID --body '{"airgapDockerRegistryFormatEnabled": true}'
```

To build an air gap bundle each time a release is promoted to the channel, set `buildAirgapAutomatically` to `true`. Include only the settings that you want to change. For more information about the air gap bundle format, see [Use Image Tags and Digests](private-images-tags-digests).

## Enable semantic versioning

You can enable and disable semantic versioning (SemVer) for releases on each channel. When you enable SemVer on a channel, the Vendor Portal checks all releases promoted to that channel to verify that the version label is valid SemVer.

You can enable SemVer on a channel that already has releases promoted to it that do not use semantic versioning. Any subsequently promoted releases must use semantic versioning. In this case, the channel will have releases with and without semantic version numbers. For more information, see [About Using Semantic Versioning](/vendor/releases-about#semantic-versioning) in _About Channels and Releases_.

:::note
If you enable SemVer for a channel and then promote releases to it, Replicated recommends that you do _not_ later disable SemVer for that channel.
:::

To enable semantic versioning on a channel:

1. In the Vendor Portal, go to **Channels** and click the **Edit channel settings** icon.

   The **Channel settings** dialog opens. For example:

   <img src="/images/channel-settings.png" alt="Channel Settings dialog in the Vendor Portal" width="500"/>

1. Enable the **Enable semantic versioning** toggle.
    
    The next time that you promote a release to the channel, assign the release a semantic version number.

To enable or disable semantic versioning with the Replicated CLI, run `replicated channel enable-semantic-versioning CHANNEL_ID` or `replicated channel disable-semantic-versioning CHANNEL_ID`. To get the channel ID, run `replicated channel ls`.

## About customer channel assignment

Each customer is assigned to a single channel, which controls which releases they can access. You assign a channel when you create a customer, and you can change it at any time by editing the customer.

How a channel change takes effect depends on the customer's install type:

- **Embedded Cluster, KOTS, kURL**: The customer syncs their license in the Admin Console to fetch the latest release on the new channel. Required releases on the new channel are skipped during channel changes.
- **Helm CLI**: The customer's Helm commands resolve chart versions from the new channel. Helm does not detect or apply updates automatically. The customer must run `helm upgrade` or `helm rollback` to move between releases. Helm ignores pre-release versions by default, so the customer must pass the `--version` flag to install a pre-release.

For more information, see [Customer Channel Assignment](/vendor/licenses-about#channel-assignment) in _About Customers and Licensing_.

## Archive a channel

You can archive an existing channel to prevent any new releases from being promoted to the channel.

:::note
You cannot archive a channel if:
* There are customers assigned to the channel.
* The channel is set as the default channel.
* The channel is set as the initial value for the built-in **Assigned channel** license field. For more information, see [Set initial values for built-in license fields](/vendor/licenses-adding-custom-fields#initial-values) in _Manage Customer License Fields_.

Before archiving, assign customers to a different channel, set a different channel as the default, and change or reset the initial value of the **Assigned channel** license field.
:::

To archive a channel with the Vendor Portal or the Replicated CLI:

* **Vendor portal**: In the Vendor Portal, go to the **Channels** page and click the trash can icon in the top right corner of the card for the channel that you want to archive.
* **Replicated CLI**:
  1. Run the following command to find the ID for the channel that you want to archive:
     ```
     replicated channel ls
     ```
     The output of this command includes the ID and name for each channel, as well as information about the latest release version on the channels.

  1. Run the following command to archive the channel:
     ```
     replicated channel rm CHANNEL_ID
     ```
     Replace `CHANNEL_ID` with the channel ID that you retrieved in the previous step.

     For more information, see [channel rm](/reference/replicated-cli-channel-rm) in the Replicated CLI documentation.
