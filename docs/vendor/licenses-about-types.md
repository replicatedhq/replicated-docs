# About community licenses

This topic describes community licenses. For more information about other types of licenses, see [Customer Types](licenses-about#customer-types) in _About Customers_.

## Overview

Community licenses are intended for use with a free or low cost version of your application. For example, you could use community licenses for an open source version of your application.

Community licenses are supported for applications that are installed with Embedded Cluster, Replicated KOTS, kURL, or the Helm CLI.

## Upgrade a community user to another license type {#upgrade}

To move a community user to a paid or trial license, change the license type of their customer in the Vendor Portal. Installations pick up the new type the next time they sync the license, without a reinstall.

A license type change applies to every installation that uses the license. If several users install with the same community license, changing its type upgrades all of them. To upgrade users one at a time, create a separate customer with its own community license for each user.

An installation on a community license can also move to a license for a different customer without a reinstall, for example when you give a community user their own paid customer. On the **License** page in the admin console, the customer clicks **Change license** and selects the license file for the new customer. **Change license** accepts only a license for a different customer that hasn't expired. To upgrade a user on the same license, change its type as described above instead. This is available in KOTS, kURL, Embedded Cluster v2, and Embedded Cluster 3.24.0 or later. For the Embedded Cluster v3 steps, see [Change a community license](/embedded-cluster/v3/embedded-manage-nodes#change-community-license). Helm CLI installations have no admin console, so they need a reinstall to move to a different customer's license, as do installations on other license types. For more information, see [Replace a license in an existing installation](/vendor/releases-creating-customer#replace-a-license-in-an-existing-installation) in _Create and manage customers_.

## Limitations

Community licenses function in the same way as the other types of licenses, with the following
exceptions:

* Community license users are not supported by the Replicated Support team.
* Community licenses don't support air gap installations with Embedded Cluster, KOTS, or kURL. You can still enable the **Helm CLI Air Gap Instructions** install option for a community license. This option only shows customers instructions for relocating the application images to their own registry, instead of pulling them from the Replicated registry during the Helm installation. For more information, see [Manage install types for a license](licenses-install-types).
* Community licenses can't include an expiration date. To stop a community license from being used to install, update, or pull images, change its license type to Trial or Paid and set an expiration date.

## Community license Admin Console branding

In Embedded Cluster 3.24.0 or later, the admin console shows a **Community Edition** label in the navigation bar, on the **License** page, on the login page, and in the install, upgrade, and restore wizards. Earlier Embedded Cluster v3 versions don't show this label.

For applications installed with KOTS, the branding in the admin console for community users differs in the following ways.

* The navigation bar shows a **Community Edition** label next to the application logo.

* The **License** page shows a **Community Edition** label.

* The license tile on the admin console **Dashboard** page is highlighted in yellow and with the words **Community Edition**.

   ![Community License Dashboard](/images/community-license-dashboard.png)
   
   [View a larger version of this image](/images/community-license-dashboard.png)

* All support bundles and analysis in the admin console are clearly marked as **Community Edition**.

   ![Community License Support Bundle](/images/community-license-bundle.png)
   
   [View a larger version of this image](/images/community-license-bundle.png)