---
toc_max_heading_level: 2
pagination_next: null
pagination_prev: null
---

# Vendor Platform release notes

This topic contains release notes for the Replicated Vendor Platform, which includes the [Vendor Portal](/vendor/vendor-portal-creating-account), the [Replicated CLI](/reference/replicated-cli-installing), and [Compatibility Matrix](/vendor/testing-about). The release notes list new features, improvements, bug fixes, known issues, and breaking changes.

<!--RELEASE_NOTES_PLACEHOLDER-->
## v2027.01.01-2<span data-release-version="v2027.01.01-2" />

Released on January 1, 2027

### Bug Fixes {#bug-fixes-v2027-01-01-2}
* Fixed an issue where customers with expired test licenses could still be counted in D1 search results after automatic deletion.
## v2026.12.31-11<span data-release-version="v2026.12.31-11" />

Released on December 31, 2026

### Bug Fixes {#bug-fixes-v2026-12-31-11}
* Fixed an issue where scheduled image scans could keep using an old registry token after you rotated it in the Vendor Portal.
## v2026.12.31-10<span data-release-version="v2026.12.31-10" />

Released on December 31, 2026

### Bug Fixes {#bug-fixes-v2026-12-31-10}
* The Enterprise Portal's Release History shows air gap build status only to customers whose license supports air gap, and shows failed builds as "Bundle not available" instead of "Failed".
## v2026.12.29-9<span data-release-version="v2026.12.29-9" />

Released on December 29, 2026

### Bug Fixes {#bug-fixes-v2026-12-29-9}
* New Enterprise Portal: Reused invite links now direct users to sign in, refreshing an invite no longer claims that an email was sent, and inviting someone who already has access shows a clear message.
## v2026.12.29-8<span data-release-version="v2026.12.29-8" />

Released on December 29, 2026

### Bug Fixes {#bug-fixes-v2026-12-29-8}
* Fixed expired Enterprise Portal invite links still being accepted; an expired invite link now offers to send a new one.
## v2026.12.29-4<span data-release-version="v2026.12.29-4" />

Released on December 29, 2026

### Improvements {#improvements-v2026-12-29-4}
* Clearer GitHub connection text on the Enterprise Portal Content tab.
## v2026.12.29-3<span data-release-version="v2026.12.29-3" />

Released on December 29, 2026

### Improvements {#improvements-v2026-12-29-3}
* Adds a warning when promoting an EC v3 release without host preflights to a channel with custom kURL checks.
## v2026.12.29-1<span data-release-version="v2026.12.29-1" />

Released on December 29, 2026

### Bug Fixes {#bug-fixes-v2026-12-29-1}
* Fixed the “Buy Additional Credits” link in Compatibility Matrix low-credit emails so it opens the Overview page where you can buy credits.
## v2026.12.23-11<span data-release-version="v2026.12.23-11" />

Released on December 23, 2026

### Bug Fixes {#bug-fixes-v2026-12-23-11}
* Fixed Enterprise Portal pages scrolling sideways in narrow windows when a page shows a long command, and the header letting scrolled content show through in light mode.
## v2026.12.22-11<span data-release-version="v2026.12.22-11" />

Released on December 22, 2026

### New Features {#new-features-v2026-12-22-11}
* Vendors can delete individual air gap bundles or delete them in bulk from channel release history and the Vendor API. The API also supports dry runs and selection by promotion date or channel sequence. Required releases, customer-pinned versions, and the latest downloadable bundle on each channel are protected.
## v2026.12.22-10<span data-release-version="v2026.12.22-10" />

Released on December 22, 2026

### New Features {#new-features-v2026-12-22-10}
* For teams with billing enabled, the Customers tab now shows an app-wide billing summary. Click a count or use the Billing filter to find licenses by billing status or tier.
## v2026.12.22-9<span data-release-version="v2026.12.22-9" />

Released on December 22, 2026

### Bug Fixes {#bug-fixes-v2026-12-22-9}
* The Enterprise Portal now tells a customer when their channel has no releases, instead of saying no documentation is published.
## v2026.12.22-7<span data-release-version="v2026.12.22-7" />

Released on December 22, 2026

### Improvements {#improvements-v2026-12-22-7}
* Removes the uptime graphs from the instance list and instance details pages in the Vendor Portal. Uptime percentages still display. To build an instance's uptime history, export its application status events with the Vendor API v3 `/app/{app_id}/events` endpoint. See [Bulk export instance event timeseries data](/vendor/instance-data-export#bulk-export-instance-event-timeseries-data).
## v2026.12.22-5<span data-release-version="v2026.12.22-5" />

Released on December 22, 2026

### Improvements {#improvements-v2026-12-22-5}
* The Vendor Portal now shows the current air gap build phase and the builder's last check-in in the promotion dialog and channel release history. Failed builds provide retry and Support guidance.
## v2026.12.22-1<span data-release-version="v2026.12.22-1" />

Released on December 22, 2026

### Bug Fixes {#bug-fixes-v2026-12-22-1}
* Expired Enterprise Portal sign-in links now show an expired-link notice.
* Enterprise Portal invite and home pages now follow the portal's light or dark theme.
## v2026.12.21-3<span data-release-version="v2026.12.21-3" />

Released on December 21, 2026

### Bug Fixes {#bug-fixes-v2026-12-21-3}
* The Enterprise Portal now shows kURL downloads and install steps when the kURL installer is promoted to the channel instead of included in the release.
## v2026.12.21-0<span data-release-version="v2026.12.21-0" />

Released on December 21, 2026

### Bug Fixes {#bug-fixes-v2026-12-21-0}
* The Vendor API now requires at least one enabled install type when creating or updating a customer license.
* Fixed Enterprise Portal installation instructions for customers' current versions after Helm or Embedded Cluster upgrades.
* Fixed an issue that caused the Preflight Status column under Customer Instances to show outdated results after Embedded Cluster application preflight checks were rerun.
## v2026.12.18-7<span data-release-version="v2026.12.18-7" />

Released on December 18, 2026

### Improvements {#improvements-v2026-12-18-7}
* In the new Enterprise Portal, install pages now scroll to the install steps after a customer clicks New installation, and after an install completes they link to Instances & Updates and offer the option to start another installation.
## v2026.12.18-3<span data-release-version="v2026.12.18-3" />

Released on December 18, 2026

### New Features {#new-features-v2026-12-18-3}
* Teams with the Billing visibility feature enabled can see billing status and billing tier in the Customers CSV export.
## v2026.12.17-23<span data-release-version="v2026.12.17-23" />

Released on December 17, 2026

### Bug Fixes {#bug-fixes-v2026-12-17-23}
* Fixed Enterprise Portal signing customers out when they quit and reopen their browser.
## v2026.12.17-18<span data-release-version="v2026.12.17-18" />

Released on December 17, 2026

### Bug Fixes {#bug-fixes-v2026-12-17-18}
* Signing out of Vendor Portal now keeps the current layout visible until the sign-in page loads.
## v2026.12.17-16<span data-release-version="v2026.12.17-16" />

Released on December 17, 2026

### Improvements {#improvements-v2026-12-17-16}
* You can now walk through the Enterprise Portal installation wizard locally with `replicated enterprise-portal preview`. Select a customer to see their available releases, installation methods, and generated instructions without creating installations or service accounts for that customer. The Preview Mode toolbar warns you when refreshing would clear a simulated installation and its settings.
## v2026.12.17-8<span data-release-version="v2026.12.17-8" />

Released on December 17, 2026

### Bug Fixes {#bug-fixes-v2026-12-17-8}
* Fixed a customer page loading failure when legacy dates in instance version history decode to a negative year.
## v2026.12.16-3<span data-release-version="v2026.12.16-3" />

Released on December 16, 2026

### Improvements {#improvements-v2026-12-16-3}
* The Release Security Container images tab loads faster and fetches vulnerability details when you open an image.
## v2026.12.16-2<span data-release-version="v2026.12.16-2" />

Released on December 16, 2026

### New Features {#new-features-v2026-12-16-2}
* Adds image access policies, which let you control which image repositories each customer can pull during online installs. For more information, see [Image access policies](/vendor/image-access-policies).
## v2026.12.15-8<span data-release-version="v2026.12.15-8" />

Released on December 15, 2026

### Improvements {#improvements-v2026-12-15-8}
* Improved error handling and messaging around already taken custom domains.
## v2026.12.15-7<span data-release-version="v2026.12.15-7" />

Released on December 15, 2026

### Bug Fixes {#bug-fixes-v2026-12-15-7}
* Corrects installation type labels for Embedded Cluster installs labeled in Enterprise Portal as Helm due to missing SDK information.

## v2026.12.15-0<span data-release-version="v2026.12.15-0" />

Released on December 15, 2026

### Improvements {#improvements-v2026-12-15-0}
* Enterprise Portal pages now show newly promoted, demoted or edited releases without a page reload.
* The Vendor Portal Release security Overview loads the SBOM card and Customer impact more efficiently. The full SBOM downloads on request.

### Bug Fixes {#bug-fixes-v2026-12-15-0}
* Fixed an issue where the Preflight Status column in the Vendor Portal Instances view displayed true or false instead of the actual preflight result.
## v2026.12.14-2<span data-release-version="v2026.12.14-2" />

Released on December 14, 2026

### Improvements {#improvements-v2026-12-14-2}
* Added support for GitHub App installations on personal GitHub accounts to the Manage on GitHub and uninstall links.
* Update GitHub App permissions now opens the selected installation's settings page.
## v2026.12.14-1<span data-release-version="v2026.12.14-1" />

Released on December 14, 2026

### Improvements {#improvements-v2026-12-14-1}
* The Release Security Overview now loads the SBOM independently of vulnerability scan results, so the download can become available sooner.
## v2026.12.14-0<span data-release-version="v2026.12.14-0" />

Released on December 14, 2026

### Improvements {#improvements-v2026-12-14-0}
* The Enterprise Portal docs version picker now groups releases that share the same documentation into one entry.
## v2026.12.11-8<span data-release-version="v2026.12.11-8" />

Released on December 11, 2026

### Improvements {#improvements-v2026-12-11-8}
* The Vendor Portal release editor warns when a release pins an older Replicated SDK, Embedded Cluster, or supported Kubernetes version. It reports an error when the pinned Kubernetes version is past its support date.
* You can now sort the Vendor Portal Customers table by clicking the Name, Type, License Expiration Date, or Created Date header. The table highlights the active sort and keeps it in sync with the Sort by menu.
## v2026.12.11-5<span data-release-version="v2026.12.11-5" />

Released on December 11, 2026

### Improvements {#improvements-v2026-12-11-5}
* Enterprise Portal `customer_type` visibility filters and license type comparisons now accept `paid` as well as `prod`.
## v2026.12.11-0<span data-release-version="v2026.12.11-0" />

Released on December 11, 2026

### Improvements {#improvements-v2026-12-11-0}
* New apps on teams that have the new Enterprise Portal now use the new Enterprise Portal for all customers by default.
## v2026.12.10-15<span data-release-version="v2026.12.10-15" />

Released on December 10, 2026

### Bug Fixes {#bug-fixes-v2026-12-10-15}
* Enterprise Portal: completed installations no longer appear under "Installations in progress" on the install page. Update them from the Instances page.
## v2026.12.10-10<span data-release-version="v2026.12.10-10" />

Released on December 10, 2026

### Improvements {#improvements-v2026-12-10-10}
* Removed the `Access Denied - No Account email` template from Enterprise Portal customer emails because this email is no longer available.
## v2026.12.10-3<span data-release-version="v2026.12.10-3" />

Released on December 10, 2026

### Bug Fixes {#bug-fixes-v2026-12-10-3}
* Customers table in the Vendor Portal correctly displays `Paid` instead of `Prod` type for paid licenses.
## v2026.12.10-0<span data-release-version="v2026.12.10-0" />

Released on December 10, 2026

### Bug Fixes {#bug-fixes-v2026-12-10-0}
* When a channel or an application in a Vendor Portal URL cannot be found, the page now displays a message and a link back to the respective list.
## v2026.12.09-10<span data-release-version="v2026.12.09-10" />

Released on December 9, 2026

### New Features {#new-features-v2026-12-09-10}
* Security Center shows newer Replicated SDK and Embedded Cluster versions for the selected promoted release. When comparable scans are available, it shows the newer SDK image's finding count and identifies findings absent from that image.
## v2026.12.09-9<span data-release-version="v2026.12.09-9" />

Released on December 9, 2026

### Improvements {#improvements-v2026-12-09-9}
* The Enterprise Portal login page now tells people who do not receive a sign-in email to ask a team admin for an invitation or contact their account manager.
## v2026.12.09-8<span data-release-version="v2026.12.09-8" />

Released on December 9, 2026

### Improvements {#improvements-v2026-12-09-8}
* The Enterprise Portal local preview toolbar can now search customers and preview a customer's releases.
## v2026.12.09-7<span data-release-version="v2026.12.09-7" />

Released on December 9, 2026

### Bug Fixes {#bug-fixes-v2026-12-09-7}
* Archived channels can now be viewed and permanently deleted from the Channels page to free a slug for reuse. Archived customers assigned to a deleted channel are reassigned to the application's active default channel after the vendor reviews the impact and confirms the deletion.
## v2026.12.09-5<span data-release-version="v2026.12.09-5" />

Released on December 9, 2026

### Bug Fixes {#bug-fixes-v2026-12-09-5}
* Newly granted GitHub repositories now appear in the Enterprise Portal Link repository dropdown without reloading the page.
## v2026.12.09-4<span data-release-version="v2026.12.09-4" />

Released on December 9, 2026

### Bug Fixes {#bug-fixes-v2026-12-09-4}
* Fixed an issue where long release notes could overflow the Release History page in the Classic Enterprise Portal.
## v2026.12.08-5<span data-release-version="v2026.12.08-5" />

Released on December 8, 2026

### Bug Fixes {#bug-fixes-v2026-12-08-5}
* Vendor Portal could get stuck loading team settings after a session expired, now the portal now opens sign-in and returns users to the page they were trying to open.
## v2026.12.08-3<span data-release-version="v2026.12.08-3" />

Released on December 8, 2026

### Bug Fixes {#bug-fixes-v2026-12-08-3}
* Fixed Enterprise Portal showing an internal ID instead of the vendor name for installations started with "Login as customer".
## v2026.12.08-1<span data-release-version="v2026.12.08-1" />

Released on December 8, 2026

### Improvements {#improvements-v2026-12-08-1}
* Smoother transitions within Vendor Portal UI when linking or unlinking an Enterprise Portal content repository.
## v2026.12.07-5<span data-release-version="v2026.12.07-5" />

Released on December 7, 2026

### New Features {#new-features-v2026-12-07-5}
* Vendors can subscribe to notifications when new versions of Replicated products their team is entitled to use become available.
## v2026.12.07-3<span data-release-version="v2026.12.07-3" />

Released on December 7, 2026

### Bug Fixes {#bug-fixes-v2026-12-07-3}
* Fixed an issue in Enterprise Portal local preview where selecting a customer showed a "Customer releases unavailable" message and no content.
## v2026.12.04-8<span data-release-version="v2026.12.04-8" />

Released on December 4, 2026

### New Features {#new-features-v2026-12-04-8}
* Vendors can configure and test keyless Google Artifact Registry access in the Vendor Portal, including switching an existing registry without changing its releases or image references.
## v2026.12.04-7<span data-release-version="v2026.12.04-7" />

Released on December 4, 2026

### New Features {#new-features-v2026-12-04-7}
* The Vendor API supports keyless Google Artifact Registry authentication with Workload Identity Federation and an existing Google service account.
## v2026.12.04-3<span data-release-version="v2026.12.04-3" />

Released on December 4, 2026

### Bug Fixes {#bug-fixes-v2026-12-04-3}
* EKS 1.34 clusters now use extended-support pricing when newly created in Compatibility Matrix.
## v2026.12.02-6<span data-release-version="v2026.12.02-6" />

Released on December 2, 2026

### Improvements {#improvements-v2026-12-02-6}
* The Vendor Portal account menu is keyboard-accessible and keeps long sign-in email addresses readable.
## v2026.12.02-1<span data-release-version="v2026.12.02-1" />

Released on December 2, 2026

### New Features {#new-features-v2026-12-02-1}
* Vendors with both Classic and New Enterprise Portal can move all Enterprise Portal customers to New from Portal Access. Turning the setting off restores each customer's saved portal version.
## v2026.11.30-4<span data-release-version="v2026.11.30-4" />

Released on November 30, 2026

### Improvements {#improvements-v2026-11-30-4}
* Existing customer-specific Download Portal links now open Enterprise Portal sign-in after a vendor moves the customer there.
## v2026.11.30-3<span data-release-version="v2026.11.30-3" />

Released on November 30, 2026

### New Features {#new-features-v2026-11-30-3}
* Once enabled, Enterprise Portal users can switch between the new Enterprise Portal and Classic Enterprise Portal without signing in again.
## v2026.11.30-1<span data-release-version="v2026.11.30-1" />

Released on November 30, 2026

### Bug Fixes {#bug-fixes-v2026-11-30-1}
* You can now return to completed steps in Enterprise Portal content setup to create a repository from the template after continuing.
## v2026.11.25-2<span data-release-version="v2026.11.25-2" />

Released on November 25, 2026

### Bug Fixes {#bug-fixes-v2026-11-25-2}
* Fixed Enterprise Portal Helm upgrade instructions so the values file step comes before the preflight steps that read it. In the update instructions API response, the create_values_file, install_preflight_plugin and run_preflight_checks steps change position and step_number; step names and commands are unchanged.
## v2026.11.24-3<span data-release-version="v2026.11.24-3" />

Released on November 24, 2026

### Bug Fixes {#bug-fixes-v2026-11-24-3}
* The new Enterprise Portal now respects the "Manage this customer in Enterprise Portal" setting. If the setting is off for a customer, including customers where it was never turned on, that customer's users can't sign in and are signed out of any open sessions. This doesn't affect teams without a Download Portal or service account tokens.
## v2026.11.24-2<span data-release-version="v2026.11.24-2" />

Released on November 24, 2026

### New Features {#new-features-v2026-11-24-2}
* Adds the Single Sign-On Link email template for the new Enterprise Portal. Users whose organization signs in with SAML receive this email instead of a sign-in code. If you customize your Enterprise Portal emails, you can edit this template in **Enterprise Portal > Customer Emails**. See [Customize customer emails](/vendor/enterprise-portal-v2-emails#customize-email-templates).

### Bug Fixes {#bug-fixes-v2026-11-24-2}
* In the new Enterprise Portal, single sign-on users now receive a sign-in link by email instead of being redirected. Users with access to more than one portal are emailed a link to sign in from their portal's own URL, instead of picking from a list on the login page.
## v2026.11.23-7<span data-release-version="v2026.11.23-7" />

Released on November 23, 2026

### Bug Fixes {#bug-fixes-v2026-11-23-7}
* Webhook delivery errors for Vendor Portal notifications and Enterprise Portal v2 customer release webhooks now show only the endpoint's origin (for example, `https://hooks.example.com`) instead of the full webhook URL. This keeps tokens in the URL path or query string out of error messages and delivery history.
* Failure emails for Vendor Portal notification webhooks now describe the final delivery attempt instead of the one before it. When the endpoint returns an error response, the email includes the HTTP status code.
## v2026.11.23-2<span data-release-version="v2026.11.23-2" />

Released on November 23, 2026

### Bug Fixes {#bug-fixes-v2026-11-23-2}
* On the new Enterprise Portal a Helm install profile no longer gets pinned to Helm's default namespace when the server can't read the Helm components on your docs page, and `createNamespace="false"` now applies when the namespace comes from the install profile's saved value.
## v2026.11.23-1<span data-release-version="v2026.11.23-1" />

Released on November 23, 2026

### Improvements {#improvements-v2026-11-23-1}
* Security Center now consistently refers to vulnerability records as findings while retaining CVE-specific search, grouping, and identifier labels.
## v2026.11.20-8<span data-release-version="v2026.11.20-8" />

Released on November 20, 2026

### Bug Fixes {#bug-fixes-v2026-11-20-8}
* Improves Channels page load times for applications with thousands of channels.
## v2026.11.20-7<span data-release-version="v2026.11.20-7" />

Released on November 20, 2026

### Bug Fixes {#bug-fixes-v2026-11-20-7}
* Fixes a bug that caused "Identity mismatch: token identity does not match current license identity" error in KOTS Admin Console when updating a token rotated in Enterprise Portal.
## v2026.11.20-5<span data-release-version="v2026.11.20-5" />

Released on November 20, 2026

### New Features {#new-features-v2026-11-20-5}
* Adds the Access Not Enabled email template for the new Enterprise Portal. Users whose Enterprise Portal access is turned off receive this email instead of a sign-in code. If you customize your Enterprise Portal emails, you can edit this template in **Enterprise Portal > Customer Emails**. See [Customize customer emails](/vendor/enterprise-portal-v2-emails#customize-email-templates).

### Improvements {#improvements-v2026-11-20-5}
* Vendors are asked to confirm before turning off a customer's Enterprise Portal access, and failed login attempts show why the login was refused.

### Bug Fixes {#bug-fixes-v2026-11-20-5}
* Enterprise Portal users whose access has been turned off are now told to contact their vendor, instead of being returned to the login page with no message.
## v2026.11.18-1<span data-release-version="v2026.11.18-1" />

Released on November 18, 2026

### Bug Fixes {#bug-fixes-v2026-11-18-1}
* Fixed shifted header labels in Vendor Portal customer CSV exports.
## v2026.11.17-4<span data-release-version="v2026.11.17-4" />

Released on November 17, 2026

### Bug Fixes {#bug-fixes-v2026-11-17-4}
* Fixed the Vendor Portal Channel Settings banner showing air-gap settings for teams without the air-gap entitlement.
## v2026.11.17-3<span data-release-version="v2026.11.17-3" />

Released on November 17, 2026

### Bug Fixes {#bug-fixes-v2026-11-17-3}
* The Download Portal now shows upgrade instructions for existing installations when a release uses Embedded Cluster v3.

## v2026.11.17-2<span data-release-version="v2026.11.17-2" />

Released on November 17, 2026

### Bug Fixes {#bug-fixes-v2026-11-17-2}
* Fixed release images list to exclude invalid templated image names that are already excluded from air gap bundles and image pulls.

## v2026.11.17-1<span data-release-version="v2026.11.17-1" />

Released on November 17, 2026

### Bug Fixes {#bug-fixes-v2026-11-17-1}
* The Download Portal's release version dropdown can now load releases older than the 20 most recent versions.
* Older release versions loaded from the Download Portal and Enterprise Portal release list now link to the correct kURL air gap bundle for that version.
## v2026.11.17-0

Released on November 17, 2026

### Bug Fixes {#bug-fixes-v2026-11-17-0}
* When enabling automatic air gap builds for a channel, you can now also build its current release.
## v2026.11.13-1

Released on November 13, 2026

### Improvements {#improvements-v2026-11-13-1}
* Release lint no longer reports ReplicatedImageName and ReplicatedImageRegistry as undefined for Embedded Cluster v2 releases, because KOTS now defines them.
## v2026.11.12-3

Released on November 12, 2026

### Bug Fixes {#bug-fixes-v2026-11-12-3}
* You can download the same Helm chart from Enterprise Portal that you would get with `helm pull` from the Replicated registry.
## v2026.11.11-0

Released on November 11, 2026

### Bug Fixes {#bug-fixes-v2026-11-11-0}
* Enterprise Portal applies the same license, customer, and channel conditions to an asset download as it does to the page that links the file. Those conditions also apply to files included in a PDF export.
## v2026.11.10-1

Released on November 10, 2026

### Bug Fixes {#bug-fixes-v2026-11-10-1}
* Support bundle Resources tab no longer shows blank rows or inflated counts.
## v2026.11.09-5

Released on November 9, 2026

### Bug Fixes {#bug-fixes-v2026-11-09-5}
* Fixes a bug that could result in error 500 when downloading an Embedded Cluster v3 release with templated image names in the `additionalImages` list.
## v2026.11.09-3

Released on November 9, 2026

### Improvements {#improvements-v2026-11-09-3}
* Release linting and promotion now fail when an Embedded Cluster v3 release includes Embedded Cluster v2 settings that v3 doesn't support. See [Upgrade from Embedded Cluster v2](/embedded-cluster/v3/embedded-v3-migrate).
## v2026.11.09-1

Released on November 9, 2026

### New Features {#new-features-v2026-11-09-1}
* Filter a channel's release history to show only required releases. Access required-release and demoted-release filters from the filter icon inside the version-label search field.
## v2026.11.06-0

Released on November 6, 2026

### Improvements {#improvements-v2026-11-06-0}
* The Ask AI capability in the new Enterprise Portal now uses the documentation most relevant to the question instead of truncating pages in load order.

## v2026.11.05-0

Released on November 5, 2026

### New Features {#new-features-v2026-11-05-0}
* The Enterprise Portal service account install instructions API (`GET /api/v1/install-options/{id}/install-instructions` on the customer's Enterprise Portal domain, authenticated with a service account token) now resolves [entitlement](/vendor/enterprise-portal-v2-content#entitlements) template variables in the `namespace` prop of Helm install components, such as `namespace="{{entitlements.helm_namespace}}"`, when it builds the Helm commands it returns. Previously, the API ignored these props. If the variable references a Password license field, the API masks the value, leaves `--namespace` out of the command, and returns an invalid-namespace warning, so the secret never appears in a command. See [Headless Enterprise Portal: customer API](/vendor/enterprise-portal-v2-service-account-automation).

### Bug Fixes {#bug-fixes-v2026-11-05-0}
* Fixes an issue where the Enterprise Portal license API returned the unmasked values of Password license fields that are hidden from the customer. The portal never displayed these values. Hidden Password fields are now masked the same as visible ones.
## v2026.11.04-5

Released on November 4, 2026

### Bug Fixes {#bug-fixes-v2026-11-04-5}
* Air gap instances on the customer page in Vendor Portal now show as air gap instead of Inactive status.
## v2026.11.04-3

Released on November 4, 2026

### Bug Fixes {#bug-fixes-v2026-11-04-3}
* Enterprise Portal release notifications now respect customer release pins and the license's assigned channel.
## v2026.11.04-2

Released on November 4, 2026

### New Features {#new-features-v2026-11-04-2}
* Vendors can view a customer's release webhook configuration, disabled status, and recent deliveries on the customer's Enterprise Portal access page.
## v2026.11.04-1

Released on November 4, 2026

### Bug Fixes {#bug-fixes-v2026-11-04-1}
* Fixed Enterprise Portal sending a new login email each time an expired login link was opened, which let email link scanners trigger repeated login emails.
## v2026.11.03-6

Released on November 3, 2026

### Bug Fixes {#bug-fixes-v2026-11-03-6}
* Archived customers no longer receive Enterprise Portal new-release emails, webhooks, or push refreshes.
## v2026.11.03-5

Released on November 3, 2026

### Bug Fixes {#bug-fixes-v2026-11-03-5}
* The Enterprise Portal Content tab now warns when customers would see an empty documentation homepage, including when content sync succeeds but the configured home page is missing.

## v2026.11.03-4

Released on November 3, 2026

### Bug Fixes {#bug-fixes-v2026-11-03-4}
* Improved PDF exports from Enterprise Portal (New Portal) so your customers can download more complete, readable documentation. Exports preserve tabbed instructions, code formatting, table headers, callouts, and supported images, and provide links to portal features that require live data.

## v2026.11.03-3

Released on November 3, 2026

### Bug Fixes {#bug-fixes-v2026-11-03-3}
* Fixes a bug that could cause `activeSlug` to be missing from the channel object in the [getcustomer](https://replicated-vendor-api.readme.io/reference/getcustomer) API response.

## v2026.11.03-2

Released on November 3, 2026

### New Features {#new-features-v2026-11-03-2}
* The Enterprise Portal service account install instructions API (`GET /api/v1/install-options/{id}/install-instructions`) applies the `namespace` and `createNamespace` props from the Helm install components on your Enterprise Portal docs page. Automation receives the same `helm install` and preflight commands that customers see in the portal. A valid `namespace` prop overrides the `?namespace=` query parameter, and `createNamespace="false"` removes `--create-namespace`. The API ignores namespace props that use template variables, such as `namespace="{{entitlements.namespace}}"`. See [Headless Enterprise Portal: customer API](/vendor/enterprise-portal-v2-service-account-automation).

## v2026.11.03-0

Released on November 3, 2026

### Bug Fixes {#bug-fixes-v2026-11-03-0}
* The new Enterprise Portal now refreshes release availability and air gap build results without a page reload, including failed builds, rebuilds, and release demotion or restoration.

## v2026.11.02-2

Released on November 2, 2026

### Improvements {#improvements-v2026-11-02-2}
* In the Enterprise Portal, Ask AI now knows what the portal controls on a docs page do, including how a customer uploads a support bundle, so answers can cover those controls.
## v2026.11.02-0

Released on November 2, 2026

### Bug Fixes {#bug-fixes-v2026-11-02-0}
* Enterprise Portal support bundle uploads now confirm the upload without prematurely claiming an air gap instance record was created. The confirmation remains visible until dismissed.
## v2026.10.30-5

Released on October 30, 2026

### Bug Fixes {#bug-fixes-v2026-10-30-5}
* Fixed unreadable webhook event payloads in light mode.
## v2026.10.30-2

Released on October 30, 2026

### Bug Fixes {#bug-fixes-v2026-10-30-2}
* Helm install instructions now use the proxy URL entered for a proxy install.
## v2026.10.30-1

Released on October 30, 2026

### New Features {#new-features-v2026-10-30-1}
* Helm installations in the new Enterprise Portal now show live progress checks and a waiting state while an online instance reports in.
## v2026.10.30-0

Released on October 30, 2026

### New Features {#new-features-v2026-10-30-0}
* In the new Enterprise Portal, `<Tabs>` accepts a `groupId`. Tabs that share a `groupId` switch together, and the customer's choice carries to other pages in the same browser tab. `<OptionSelector>` components that share a `storageKey` also switch together on the page.
## v2026.10.29-4

Released on October 29, 2026

### Improvements {#improvements-v2026-10-29-4}
* Manage customer webhook endpoints, signing secrets, test deliveries, and delivery history in Enterprise Portal. Receive signed release-availability webhooks and use them to drive installation-specific upgrade automation.
## v2026.10.29-1

Released on October 29, 2026

### New Features {#new-features-v2026-10-29-1}
* The `<InstancesAndUpdates>` Enterprise Portal component accepts a new `helmNamespace` prop. When set, the `helm upgrade` commands on Helm instance cards include `--namespace`, so customers who installed into a specific namespace get working upgrade commands on the Instances and Updates page. Upgrade commands never include `--create-namespace`, and KOTS and kURL cards are unaffected. See [Portal components](/vendor/enterprise-portal-v2-mdx-components#portal-components) in _MDX component reference_.

## v2026.10.28-1

Released on October 28, 2026

### Improvements {#improvements-v2026-10-28-1}
* Update instructions can validate the exact release promotion selected by automation.
## v2026.10.27-7

Released on October 27, 2026

### Bug Fixes {#bug-fixes-v2026-10-27-7}
* Block service account token rotation for instances running on Embedded Cluster v3 as that version does not yet support token rotation.
## v2026.10.27-6

Released on October 27, 2026

### Bug Fixes {#bug-fixes-v2026-10-27-6}
* Assistant links in the new Enterprise Portal open the documentation page for the version the customer is viewing.
## v2026.10.27-5

Released on October 27, 2026

### New Features {#new-features-v2026-10-27-5}
* Enterprise Portal Helm install and update instructions can now target a Kubernetes namespace. Add `namespace="my-namespace"` to `HelmInstallAssets`, `HelmAirgapInstallAssets`, `HelmInstallStep`, `HelmAirgapInstallStep`, or `HelmUpdateAssets`, and the generated `helm install`, `helm upgrade`, and preflight commands include `--namespace`. Install commands also include `--create-namespace`; set `createNamespace="false"` if your customers create the namespace themselves. An invalid namespace is ignored and flagged on the page while you preview it.
## v2026.10.27-4

Released on October 27, 2026

### Bug Fixes {#bug-fixes-v2026-10-27-4}
* Documentation page titles and section headings now remain visible below the navigation header when you follow a link, including in portals with taller custom headers.
## v2026.10.27-3

Released on October 27, 2026

### Improvements {#improvements-v2026-10-27-3}
* Enterprise Portal install profiles expose recorded deployment IDs, and the workflow guide explains how to automate existing installations using their service account.

### Bug Fixes {#bug-fixes-v2026-10-27-3}
* Headless upgrade instructions and personalized downloads preserve the installation credential when requested with a separate CI token, including explicit recovery after token revocation and compatibility with historical deployment reporting.
## v2026.10.27-2

Released on October 27, 2026

### Bug Fixes {#bug-fixes-v2026-10-27-2}
* Fixed an issue where a support bundle from an air gap installation created through the Enterprise Portal could be assigned to the wrong instance when multiple instances share the same license.
## v2026.10.27-1

Released on October 27, 2026

### Bug Fixes {#bug-fixes-v2026-10-27-1}
* Fixed the kURL Installers page never loading for applications with a large number of installers and channels.
## v2026.10.26-0

Released on October 26, 2026

### Bug Fixes {#bug-fixes-v2026-10-26-0}
* In the Enterprise Portal, reloading a page now restores a customer's saved OptionSelector choice for every OptionSelector on that page with the same storageKey, when that choice is one of its options.
## v2026.10.23-2

Released on October 23, 2026

### Bug Fixes {#bug-fixes-v2026-10-23-2}
* Instance lists in the new Enterprise Portal now refresh automatically when instances are created, change status or version, return from inactivity, or are archived or restored.
## v2026.10.23-1

Released on October 23, 2026

### Bug Fixes {#bug-fixes-v2026-10-23-1}
* Customers who open an Enterprise Portal address that is not ready, is no longer available, or cannot be reached now see a short message instead of a blank error. In the Vendor Portal, a failed publish is shown on the Enterprise Portal Content tab, and the default address is no longer described as always available when the portal is not available.
* Creating Enterprise Portal install options through the Vendor API now fails, without creating a service account, when the chosen release does not support the requested install type (Helm, Embedded Cluster, KOTS, or kURL). Choose a release that supports that install type and submit the request again. When the request fails because the release does not support that install type, the instance name stays available.
## v2026.10.23-0

Released on October 23, 2026

### Bug Fixes {#bug-fixes-v2026-10-23-0}
* License details in the new Enterprise Portal now refresh automatically when the vendor updates the customer's license.
## v2026.10.22-1

Released on October 22, 2026

### New Features {#new-features-v2026-10-22-1}
* Adds the capability to control access to images hosted in Replicated registry on a per-application basis.
## v2026.10.22-0

Released on October 22, 2026

### Improvements {#improvements-v2026-10-22-0}
* Enterprise Portal automation documentation now shows release polling and the upgrade request sequence, including recording the installed version after a successful upgrade.
## v2026.10.21-3

Released on October 21, 2026

### Bug Fixes {#bug-fixes-v2026-10-21-3}
* Promoting an Embedded Cluster release now reports incompatible air gap bundle settings instead of letting the build fail later.
## v2026.10.21-2

Released on October 21, 2026

### New Features {#new-features-v2026-10-21-2}
* Vendors can switch the Enterprise Portal Content tab to a release-version list that shows which content branch each release serves and which release versions are hidden from the customer docs picker.
## v2026.10.21-0

Released on October 21, 2026

### New Features {#new-features-v2026-10-21-0}
* New Enterprise Portal support-bundle history updates without a manual page reload.

### Improvements {#improvements-v2026-10-21-0}
* Support-bundle upload confirmation now clears automatically after five seconds.

### Bug Fixes {#bug-fixes-v2026-10-21-0}
* Customers can no longer be created on or moved to the new Enterprise Portal until a content repository is connected.
## v2026.10.19-4

Released on October 19, 2026

### Bug Fixes {#bug-fixes-v2026-10-19-4}
* Fixed sign-in error links in the new Enterprise Portal reopening a previous session for a different customer instead of returning to the login form.
* Fixed the new Enterprise Portal hiding failed team logins, team switches, and team list loads instead of showing an error.
## v2026.10.19-3

Released on October 19, 2026

### Bug Fixes {#bug-fixes-v2026-10-19-3}
* The new Enterprise Portal now shows a separate card and a separate update for each cluster that shares an instance ID. For more information, see [How instances are identified](/vendor/instance-insights-details#instance-identity) in _Instance details_.
* When you request update instructions from the Vendor API by instance ID, and more than one cluster shares that instance ID, you must include the `cluster_id` query parameter. Otherwise, the request returns a 400 error.
## v2026.10.16-4

Released on October 16, 2026

### Bug Fixes {#bug-fixes-v2026-10-16-4}
* Support bundle uploads on customer and instance pages now accept both .gz and .tgz files.
## v2026.10.16-3

Released on October 16, 2026

### Bug Fixes {#bug-fixes-v2026-10-16-3}
* Fixed Enterprise Portal users on hybrid teams sometimes landing in a different customer than the one they selected when moving between the Classic and new portals.
* Fixed Enterprise Portal invite links sent before a customer moved between the Classic and new portals so they now open the portal the customer is on.
## v2026.10.15-2

Released on October 15, 2026

### Bug Fixes {#bug-fixes-v2026-10-15-2}
* Enterprise Portal shows "Can't determine" when an instance's reported release is not on its assigned channel, and "No data yet" when the instance has not reported a release.
## v2026.10.15-0

Released on October 15, 2026

### Improvements {#improvements-v2026-10-15-0}
* Added a Classic or New qualifier to the customer list's Enterprise Portal badge for teams with both portals, and hid the portal badges when all of an app's customers use the same portal.
## v2026.10.14-7

Released on October 14, 2026

### Bug Fixes {#bug-fixes-v2026-10-14-7}
* Fixed instance cards and Security Center dropdown options in the new Enterprise Portal becoming unreadable on hover in dark mode.
* Fixed unreadable note callouts on Terraform module reference pages in the new Enterprise Portal in dark mode.
## v2026.10.14-6

Released on October 14, 2026

### Bug Fixes {#bug-fixes-v2026-10-14-6}
* Rate limit unauthenticated GET /v3/metadata and GET /v3/custom-branding to slow app slug enumeration.
## v2026.10.14-5

Released on October 14, 2026

### Bug Fixes {#bug-fixes-v2026-10-14-5}
* The Domains page for the new Enterprise Portal no longer looks ready on an app with no content repository.
## v2026.10.14-4

Released on October 14, 2026

### Bug Fixes {#bug-fixes-v2026-10-14-4}
* The new Enterprise Portal labels the header docs picker and the install release picker as different controls, and explains when those versions differ.
## v2026.10.14-3

Released on October 14, 2026

### New Features {#new-features-v2026-10-14-3}
* Added a label to the Enterprise Portal page for teams with both Classic and New Portal that shows how an app's Enterprise Portal customers are split between the two portals, and whether New Portal has a content repository connected.
## v2026.10.14-1

Released on October 14, 2026

### Improvements {#improvements-v2026-10-14-1}
* Vendor and Enterprise Portal Security Center findings can now be viewed using each release's resolved image architectures, with clearer disclosure when architecture metadata is incomplete.
## v2026.10.14-0

Released on October 14, 2026

### Bug Fixes {#bug-fixes-v2026-10-14-0}
* Rate limit unauthenticated Enterprise Portal public branding lookups to prevent unbounded app slug enumeration.
## v2026.10.13-5

Released on October 13, 2026

### Bug Fixes {#bug-fixes-v2026-10-13-5}
* Enterprise Portal now enforces pinned-release access in install options, update instructions, Helm references and diffs, PDF exports, and Security Center. The new Enterprise Portal now shows only the assigned channel on multi-channel licenses; previously selectable secondary channels are no longer available there. The stale-mapping correction is hardening, not an observed production mismatch.
## v2026.10.13-3

Released on October 13, 2026

### Bug Fixes {#bug-fixes-v2026-10-13-3}
* Security Center can now scan authorized private ECR images configured with AWS IAM/OIDC or static AWS credentials.
## v2026.10.13-1

Released on October 13, 2026

### Bug Fixes {#bug-fixes-v2026-10-13-1}
* Enterprise Portal API requests are now rejected when the vendor team does not have an Enterprise Portal entitlement.
## v2026.10.12-3

Released on October 12, 2026

### Bug Fixes {#bug-fixes-v2026-10-12-3}
* Fixed the Enterprise Portal page opening hybrid vendors on the New Portal view when none of their Enterprise Portal customers use the New Portal.
* Customer license updates now enforce team access for GitOps, Snapshot, Enterprise Portal, and customer SAML. Features can be disabled after access is removed, and authorized customer SAML settings are now saved on creation.
## v2026.10.12-2

Released on October 12, 2026

### Bug Fixes {#bug-fixes-v2026-10-12-2}
* Rate limit Enterprise Portal magic-link login emails by client IP.
## v2026.10.12-0

Released on October 12, 2026

### New Features {#new-features-v2026-10-12-0}
* KOTS and kURL upgrade guidance in the new Enterprise Portal accepts optional MDX `kotsNamespace` and `kurlNamespace` props for the Admin Console reopen command. See [Default KOTS and kURL upgrade guides](/vendor/enterprise-portal-v2-content#default-kots-and-kurl-upgrade-guides).
## v2026.10.09-4

Released on October 9, 2026

### Improvements {#improvements-v2026-10-09-4}
* Clarified on the New Portal setup wizard that a hybrid vendor's Classic Portal is unaffected and continues to serve customers.

### Bug Fixes {#bug-fixes-v2026-10-09-4}
* Fixed the Enterprise Portal page forgetting a hybrid vendor's choice of Classic Portal or New Portal view between visits.
## v2026.10.09-3

Released on October 9, 2026

### Improvements {#improvements-v2026-10-09-3}
* Security Center now makes customer and instance findings easier to reconcile by showing reporting coverage, scan coverage, evidence source and timing, architecture, attribution, and the real worst instance used for customer-level triage.
## v2026.10.09-1

Released on October 9, 2026

### Improvements {#improvements-v2026-10-09-1}
* Security Center now shows release architecture context and lets vendors view architecture-specific vulnerability results.
## v2026.10.08-12

Released on October 8, 2026

### Bug Fixes {#bug-fixes-v2026-10-08-12}
* Vendor Portal Content tab no longer hides all template-update banners when one updates file fails to load. Parsed updates still show; Mark as seen stays blocked until the full list loads.
## v2026.10.08-8

Released on October 8, 2026

### Bug Fixes {#bug-fixes-v2026-10-08-8}
* Fixes a bug that could cause air gap builds to stay in queued state an excessive amount of time.
## v2026.10.08-6

Released on October 8, 2026

### Bug Fixes {#bug-fixes-v2026-10-08-6}
* Enterprise Portal content pages, PDF, assets, and Ask AI documentation context now require a release version available on the assigned customer channel. Account and settings pages remain accessible when no documentation version is available.
## v2026.10.08-5

Released on October 8, 2026

### Improvements {#improvements-v2026-10-08-5}
* Enterprise Portal download links now show the KOTS, Preflight, and Support Bundle CLI versions and release dates.
## v2026.10.08-4

Released on October 8, 2026

### Improvements {#improvements-v2026-10-08-4}
* Increased the vendor logo on the new Enterprise Portal sign-in, Select Team, and sign-in status screens to 64px tall.

### Bug Fixes {#bug-fixes-v2026-10-08-4}
* Fixed the vendor logo appearing off-center in a separate white strip on the Select Team screen in the new Enterprise Portal.
* Fixed the Select Team screen in the new Enterprise Portal not showing the vendor logo for users who signed in with a magic link.
## v2026.10.08-2

Released on October 8, 2026

### Improvements {#improvements-v2026-10-08-2}
* `GET /v3/supportbundles` accepts optional `pageSize` and `currentPage` query parameters to return one page of bundles.

### Bug Fixes {#bug-fixes-v2026-10-08-2}
* The Support Bundles page in the Vendor Portal no longer times out for teams with many support bundles. Bundles are now shown 20 per page.
## v2026.10.08-0

Released on October 8, 2026

### Bug Fixes {#bug-fixes-v2026-10-08-0}
* Fixes a bug that could cause air gap builds to stay in queued state for a long time.
## v2026.10.07-6

Released on October 7, 2026

### Bug Fixes {#bug-fixes-v2026-10-07-6}
* Fixed Helm upgrade instructions in the Enterprise Portal for customers using an offline private registry so that charts are relocated to and pulled from the private registry instead of registry.replicated.com.
## v2026.10.07-4

Released on October 7, 2026

### Bug Fixes {#bug-fixes-v2026-10-07-4}
* Notification subscription creation now returns a clear validation error when neither an email address nor a webhook URL is provided.
## v2026.10.06-4

Released on October 6, 2026

### Bug Fixes {#bug-fixes-v2026-10-06-4}
* Helm upgrade instructions now include the preflight checks command for releases whose only preflight is an external troubleshoot.sh/v1beta3 spec. Previously these customers were told to install the preflight plugin and never given a command to run it.
## v2026.10.06-3

Released on October 6, 2026

### Bug Fixes {#bug-fixes-v2026-10-06-3}
* Fixed Helm upgrade instructions in the Enterprise Portal emitting a docker login for online customers and omitting it for air gap customers.
## v2026.10.06-1

Released on October 6, 2026

### Bug Fixes {#bug-fixes-v2026-10-06-1}
* Security Center now clearly identifies findings from the last successful scan after a failed rescan and reports temporary SecureBuild outages without exposing internal errors.
## v2026.10.02-3

Released on October 2, 2026

### Bug Fixes {#bug-fixes-v2026-10-02-3}
* Security Center fixable-only views no longer substitute total CVE counts when fixability data is missing, and now label partial or unavailable coverage.
## v2026.10.02-2

Released on October 2, 2026

### Improvements {#improvements-v2026-10-02-2}
* Added an explanation to the disabled "Manage this customer in Enterprise Portal" switch when the app-level "Enable Enterprise Portal for all customers" setting overrides it.

### Bug Fixes {#bug-fixes-v2026-10-02-2}
* Fixed the Vendor Portal Customers list showing the Enterprise Portal global-setting banner, and a Download Portal badge on customer rows, to teams that do not have a Download Portal.
## v2026.10.02-1

Released on October 2, 2026

### Bug Fixes {#bug-fixes-v2026-10-02-1}
* Fixes a bug that could cause custom metrics to be missing when a support bundle from an airgap instance is uploaded. This impacts only instances installed using a service account.
## v2026.10.02-0

Released on October 2, 2026

### Bug Fixes {#bug-fixes-v2026-10-02-0}
* Release creation now returns a clear, retryable conflict response when concurrent requests collide on a release sequence.
## v2026.10.01-2

Released on October 1, 2026

### New Features {#new-features-v2026-10-01-2}
* Vendor API can create Enterprise Portal install options for KOTS and kURL. The in-portal headless workflow guide shows create examples for the customer's install types and the download href rules.

### Improvements {#improvements-v2026-10-01-2}
* Service account swagger documents `proxyUrl` as the HTTP proxy for generated install and update commands, and create `install_type` includes kots and kurl.
## v2026.10.01-1

Released on October 1, 2026

### Bug Fixes {#bug-fixes-v2026-10-01-1}
* Enterprise Portal now shows when CVE fixability information is unavailable or incomplete instead of reporting missing data as zero fixable vulnerabilities.
## v2026.09.30-1

Released on September 30, 2026

### Improvements {#improvements-v2026-09-30-1}
* KOTS and kURL headless install and update instructions now include downloadable command-line tools, and a service account can download the application air gap bundle.

## v2026.09.29-2

Released on September 29, 2026

### Bug Fixes {#bug-fixes-v2026-09-29-2}
* Prevented vendor invitations and customer login links for new Enterprise Portal sites that are not configured, while preserving Enterprise Portal (Classic) access and showing warnings when automatic invitations are skipped.
* Fixed Enterprise Portal customer-user totals when filtering by email.
## v2026.09.29-1

Released on September 29, 2026

### New Features {#new-features-v2026-09-29-1}
* Self-Service Sign-Ups can now enable Multi-node Cluster and Embedded Cluster Air Gap for trial licenses created through Enterprise Portal signup.

### Bug Fixes {#bug-fixes-v2026-09-29-1}
* Self-serve trial licenses now enable installer support, matching licenses created in the Vendor Portal.

## v2026.09.29-0

Released on September 29, 2026

### Improvements {#improvements-v2026-09-29-0}
* The new Enterprise Portal now guides KOTS and kURL customers through target-specific Admin Console application upgrades and provides the selected application bundle for entitled air gap instances.
## v2026.09.25-0

Released on September 25, 2026

### Bug Fixes {#bug-fixes-v2026-09-25-0}
* Fixed customer Manage pages loading under applications that the customer does not belong to.
## v2026.09.24-2

Released on September 24, 2026

### Improvements {#improvements-v2026-09-24-2}
* Enterprise Portal air gap Helm and Embedded Cluster instances now show a Mark update complete button automatically. The button cannot be removed.

### Bug Fixes {#bug-fixes-v2026-09-24-2}
* Fixed an Enterprise Portal airgap instance update issue where marking an update complete could drop the target release channel and leave the instance reporting the old version.

## v2026.09.24-0

Released on September 24, 2026

### Improvements {#improvements-v2026-09-24-0}
* Clarified that air-gapped instance CVE counts reflect images observed in the latest support bundle and now warn when that data may be outdated.

### Bug Fixes {#bug-fixes-v2026-09-24-0}
* Users who created an account on a non-SAML team can now continue through their organization's SAML login, with a warning explaining account replacement before they proceed.
* Release lint findings now show their rule identifier and link to the KOTS linter documentation when release validation v2 is enabled.
## v2026.09.23-0

Released on September 23, 2026

### Bug Fixes {#bug-fixes-v2026-09-23-0}
* Restored per-customer Enterprise Portal management selection for vendors with Download Portal and the new Enterprise Portal, while keeping Enterprise Portal management available for vendors without Download Portal.

## v2026.09.22-5

Released on September 22, 2026

### Bug Fixes {#bug-fixes-v2026-09-22-5}
* Embedded Cluster airgap bundles retain the multi-node license setting when multi-node installations are enabled for the customer.

## v2026.09.22-3

Released on September 22, 2026

### New Features {#new-features-v2026-09-22-3}
* In the new Enterprise Portal, KotsDownloadAssets and KurlDownloadAssets accept cliOnly so online pages can show KOTS/Preflight/Support Bundle CLIs without Admin Console or air-gap bundles.

## v2026.09.22-2

Released on September 22, 2026

### Bug Fixes {#bug-fixes-v2026-09-22-2}
* Fixed Enterprise Portal management controls and invitation eligibility for hybrid customers to follow their individual setting and the app-wide override.
* Fixed failed customer access saves leaving incorrect toggle state or an empty invitation dialog.
* Prevented management actions from becoming available before customer access settings finish saving.

## v2026.09.21-1

Released on September 21, 2026

### Bug Fixes {#bug-fixes-v2026-09-21-1}
* In the new Enterprise Portal, if a page mounts KotsDownloadAssets or KurlDownloadAssets, KOTS CLI, Preflight CLI, and Support Bundle CLI now appear for customers entitled to that install method even when air gap is disabled. Admin Console bundle, application air-gap bundle, and the kURL air-gap installer tarball remain air-gap-only. Default KOTS online install commands (KotsInstallAssets) are unchanged.
## v2026.09.21-0

Released on September 21, 2026

### Bug Fixes {#bug-fixes-v2026-09-21-0}
* Custom Domains directs vendors using the new Enterprise Portal to content setup when no content repository is linked, and to Domains when one is linked.
* Registry connection tests now explain whether an image was not found, access was denied, rate limited, or temporarily unavailable.
## v2026.09.18-2

Released on September 18, 2026

### Bug Fixes {#bug-fixes-v2026-09-18-2}
* Explains why setup for the new Enterprise Portal appears when vendors open a deep link before setup is complete.

## v2026.09.18-1

Released on September 18, 2026

### New Features {#new-features-v2026-09-18-1}
* Enterprise Portal: Network Availability can show or hide page sections with WhenNetwork (used by the default KOTS install page).

## v2026.09.18-0

Released on September 18, 2026

### Bug Fixes {#bug-fixes-v2026-09-18-0}
* Hide the Embedded Cluster multi-node restriction control from teams without the corresponding feature flag while keeping multi-node installations enabled by default.

## v2026.09.17-3

Released on September 17, 2026

### Bug Fixes {#bug-fixes-v2026-09-17-3}
* Fixed Enterprise Portal deployments reporting success after routing failures and added retries for transient routing errors.

## v2026.09.17-0

Released on September 17, 2026

### Improvements {#improvements-v2026-09-17-0}
* Notification email verification and rate-limit states are now shown clearly in the notification form.

### Bug Fixes {#bug-fixes-v2026-09-17-0}
* Notification test emails now require destination email verification and enforce send limits to prevent abuse.

## v2026.09.16-0

Released on September 16, 2026

### New Features {#new-features-v2026-09-16-0}
* The new Enterprise Portal now shows customer-runnable KOTS and kURL install commands (online, proxy, and kURL air gap cluster bootstrap). KOTS existing-cluster air gap is download-only until a default content procedure ships.

## v2026.09.15-6

Released on September 15, 2026

### New Features {#new-features-v2026-09-15-6}
* Adds ability to filter custom metrics by name when setting up [Event Notifications](/vendor/event-notifications-manage).

### Improvements {#improvements-v2026-09-15-6}
* Team invite emails are now rate-limited, and the Reinvite action shows when an invite can be sent again.
## v2026.09.15-3

Released on September 15, 2026

### New Features {#new-features-v2026-09-15-3}
* The Enterprise Portal is now available to all entitled vendors in Beta, without a support request.
## v2026.09.15-2

Released on September 15, 2026

### Bug Fixes {#bug-fixes-v2026-09-15-2}
* Fixed the release linter truncating config option names containing dots, which caused false "Config option not found" warnings.
## v2026.09.14-3

Released on September 14, 2026

### Bug Fixes {#bug-fixes-v2026-09-14-3}
* Fixes a bug that allowed using an invalid [Custom Domain](/vendor/custom-domains-using) as an override for channels.
## v2026.09.11-6

Released on September 11, 2026

### Bug Fixes {#bug-fixes-v2026-09-11-6}
* Fix KOTS air-gap installation commands to work when the no-MinIO bundle falls back to the standard kotsadm archive.
* Restored the "Enable Enterprise Portal for all customers" switch for vendors who use only the new Enterprise Portal, which previously hid the switch while leaving the automatic invitation toggle available.
* Automatic Enterprise Portal invitation on customer creation now requires the "Enable Enterprise Portal for all customers" switch for every vendor that has a Download Portal, and no longer requires it for vendors that do not.

## v2026.09.11-2

Released on September 11, 2026

### Bug Fixes {#bug-fixes-v2026-09-11-2}
* New applications no longer preselect customer install types by default. Vendors can choose the appropriate install types when creating a customer.

## v2026.09.11-0

Released on September 11, 2026

### Improvements {#improvements-v2026-09-11-0}
* Release History under Channels can now be sorted by channel sequence, creation date, or semantic version. Version sorting is available only for channels that require semantic versions.

### Bug Fixes {#bug-fixes-v2026-09-11-0}
* Clarifies the Enterprise Portal Content tab fallback branch badge so it describes the default branch instead of implying per-release fallback behavior.
## v2026.09.10-0

Released on September 10, 2026

### Improvements {#improvements-v2026-09-10-0}
* Security Center no longer asks customers to choose a network mode for CVE and SBOM reports.

### Bug Fixes {#bug-fixes-v2026-09-10-0}
* Security Center now distinguishes unavailable vulnerability and SBOM reports from actual service failures.
## v2026.09.09-0

Released on September 9, 2026

### Bug Fixes {#bug-fixes-v2026-09-09-0}
* Fixes dashboard update availability calculations in the new Enterprise Portal for pinned channels and mixed install-type fleets.
## v2026.09.08-0

Released on September 8, 2026

### Improvements {#improvements-v2026-09-08-0}
* KOTS existing-cluster install commands now shell-quote the app slug, version label, and private registry hostname.
## v2026.09.04-2

Released on September 4, 2026

### New Features {#new-features-v2026-09-04-2}
* The new Enterprise Portal is now available to vendors who already use Enterprise Portal (Classic), alongside their existing portal. Existing customers stay on Enterprise Portal (Classic) until they are moved explicitly.
## v2026.09.04-1

Released on September 4, 2026

### Bug Fixes {#bug-fixes-v2026-09-04-1}
* Tables inside Warning, Note, and Tip callouts on docs pages in the new Enterprise Portal no longer render a disconnected header bar.
## v2026.09.04-0

Released on September 4, 2026

### Bug Fixes {#bug-fixes-v2026-09-04-0}
* Preserve non-ASCII customer names created from self-service trial signup after the customer.name charset migration is applied.
## v2026.09.03-3

Released on September 3, 2026

### Bug Fixes {#bug-fixes-v2026-09-03-3}
* The Enterprise Portal per-customer Portal Version control is now hidden for apps that do not have the new Enterprise Portal deployed, instead of offering a switch to a portal that is not reachable.
## v2026.09.03-2

Released on September 3, 2026

### Bug Fixes {#bug-fixes-v2026-09-03-2}
* Fix footer styling on the team selection and team creation pages.
## v2026.09.02-5

Released on September 2, 2026

### Bug Fixes {#bug-fixes-v2026-09-02-5}
* Fixed self-service signup storage so newly submitted non-ASCII company names, custom field values, and custom signup field labels/placeholders are preserved instead of being written as question marks.
## v2026.09.02-3

Released on September 2, 2026

### Bug Fixes {#bug-fixes-v2026-09-02-3}
* Ensure Embedded Cluster v3 infrastructure images are queued for SecureBuild scans.
## v2026.09.02-1

Released on September 2, 2026

### Improvements {#improvements-v2026-09-02-1}
* The new Enterprise Portal is now provisioned for an application when you connect a content repository, rather than when the application is created.
## v2026.09.02-0

Released on September 2, 2026

### Bug Fixes {#bug-fixes-v2026-09-02-0}
* Security reports now show vulnerability information from completed image scans and disclose when some release images have not finished scanning.
* Fixes a bug that could cause the "kots install" command to fail with error 404.
## v2026.09.01-0

Released on September 1, 2026

### Bug Fixes {#bug-fixes-v2026-09-01-0}
* Container Images modals in the new Enterprise Portal now follow the active light or dark theme.
* Security Center now displays one consistent loading state while security report data is fetched.
## v2026.08.31-2

Released on August 31, 2026

### Bug Fixes {#bug-fixes-v2026-08-31-2}
* Fixes a bug where an Enterprise Portal self-signup code could be used after the Self-signup feature is disabled.
## v2026.08.31-1

Released on August 31, 2026

### Bug Fixes {#bug-fixes-v2026-08-31-1}
* Enterprise Portal update badges and Security Center update nudges now use the shared semver-safe update-target comparator used by instance upgrade flows, so semver downgrades are not advertised as available updates.
## v2026.08.31-0

Released on August 31, 2026

### New Features {#new-features-v2026-08-31-0}
* In the new Enterprise Portal, add `hidden: true` page frontmatter to keep a docs page in the repo and `toc.yaml` without showing it to customers until it is unpublished.
## v2026.08.28-0

Released on August 28, 2026

### Bug Fixes {#bug-fixes-v2026-08-28-0}
* Fixes a bug that would causes delays in release charts being pushed to Replicated registry.
## v2026.08.27-4

Released on August 27, 2026

### Improvements {#improvements-v2026-08-27-4}
* Improved settings copy for the new Enterprise Portal with clearer labels, descriptions, links, and loading states.

## v2026.08.27-3

Released on August 27, 2026

### Bug Fixes {#bug-fixes-v2026-08-27-3}
* Fixed Enterprise Portal docs exports, search snippets, and Ask AI context to use theme.yaml branding fields consistently.

## v2026.08.27-2

Released on August 27, 2026

### Bug Fixes {#bug-fixes-v2026-08-27-2}
* Fixes Enterprise Portal preview loading for content repositories checked out on git branches whose names contain slashes.

## v2026.08.26-9

Released on August 26, 2026

### Improvements {#improvements-v2026-08-26-9}
* Accessibility: icon-only controls now expose descriptive names to screen readers, support keyboard interaction where applicable, and decorative icons are hidden from assistive technology.

## v2026.08.26-6

Released on August 26, 2026

### Bug Fixes {#bug-fixes-v2026-08-26-6}
* Enterprise Portal now shows a clear release-unavailable message when update instructions cannot be generated because an instance's current release was demoted from its channel, instead of opening a duplicate install-options modal.

## v2026.08.25-6

Released on August 25, 2026

### Improvements {#improvements-v2026-08-25-6}
* Improved screen reader support for application icon previews and two-factor authentication setup.

## v2026.08.25-5

Released on August 25, 2026

### New Features {#new-features-v2026-08-25-5}
* Adds support for the /registry path in Proxy Registry.

### Bug Fixes {#bug-fixes-v2026-08-25-5}
* Fixed a brief loading-state flash where the Embedded Cluster install modal could show the wrong air-gap disabled reason before release versions finished loading.
* Clarified the error shown when a release promotion version does not match a Helm chart's `Chart.yaml` version.

## v2026.08.25-3

Released on August 25, 2026

### Improvements {#improvements-v2026-08-25-3}
* Helm chart files in the release editor are now displayed in a readable hierarchical tree with templates surfaced automatically.

### Bug Fixes {#bug-fixes-v2026-08-25-3}
* Fixed the release editor validation panel so warnings are surfaced automatically and the panel can always be reopened.

## v2026.08.25-2

Released on August 25, 2026

### Bug Fixes {#bug-fixes-v2026-08-25-2}
* Correctly apply CMX EKS extended-support pricing to Kubernetes 1.33 and stop applying it to Kubernetes 1.30.

## v2026.08.25-1

Released on August 25, 2026

### Bug Fixes {#bug-fixes-v2026-08-25-1}
* Improved notification webhook validation to prevent requests to private and special-purpose network destinations.

## v2026.08.24-9

Released on August 24, 2026

### Bug Fixes {#bug-fixes-v2026-08-24-9}
* Fixed excessive account unlock emails. An unlock message is sent when an account first locks, and resending the link is limited to once every 10 minutes.

## v2026.08.24-5

Released on August 24, 2026

### Improvements {#improvements-v2026-08-24-5}
* Remove discontinued Chartsmith account linking from the Vendor Portal.

## v2026.08.24-4

Released on August 24, 2026

### Bug Fixes {#bug-fixes-v2026-08-24-4}
* Fixed Release Security overview links so vulnerability, container image, and customer details open the correct Security Center tabs.

## v2026.08.24-1

Released on August 24, 2026

### Improvements {#improvements-v2026-08-24-1}
* Air gap instance record modals now accept a custom Kubernetes version instead of a hardcoded dropdown that goes stale each release.

## v2026.08.21-8

Released on August 21, 2026

### Bug Fixes {#bug-fixes-v2026-08-21-8}
* Fixed Portal Features permissions so vendors with existing custom application policies can configure all Security Center settings.

## v2026.08.21-6

Released on August 21, 2026

### Improvements {#improvements-v2026-08-21-6}
* Standardized Enterprise Portal status and error messages for a more consistent visual experience.

## v2026.08.21-3

Released on August 21, 2026

### New Features {#new-features-v2026-08-21-3}
* The Vendor Portal Security Center beta is now available by default to all vendor teams.

## v2026.08.21-1

Released on August 21, 2026

### New Features {#new-features-v2026-08-21-1}

* Vendors can enable Security Center for all current and future Enterprise Portal customers with one app-level setting.

## v2026.08.21-0

Released on August 21, 2026

### Improvements {#improvements-v2026-08-21-0}

* Standardized inline status messages across Vendor Portal for more consistent styling and accessibility.

## v2026.08.20-7

Released on August 20, 2026

### Bug Fixes {#bug-fixes-v2026-08-20-7}

* Non-admin users with read-only Enterprise Portal access permissions can now discover customer access controls as disabled controls with permission guidance instead of having them hidden.

## v2026.08.20-6

Released on August 20, 2026

### Improvements {#improvements-v2026.08.20-6}

* Vendor Portal support bundles can now be associated with their customer and instance using embedded instance-report or cluster license metadata when standard SDK collectors are missing.

## v2026.08.20-4

Released on August 20, 2026

### Bug Fixes {#bug-fixes-v2026-08-20-4}
* Fixed an issue where promoting a release without manually setting a version label could incorrectly assign version 0.0.1 instead of the suggested semantic version.

## v2026.08.20-0

Released on August 20, 2026

### Improvements {#improvements-v2026-08-20-0}
* Added a help link in Enterprise Portal repo pickers so vendors can update GitHub App permissions when a repository is missing from the dropdown.

## v2026.08.19-9

Released on August 19, 2026

### Improvements {#improvements-v2026-08-19-9}
* Standardized error alerts across general Vendor Portal modals.

## v2026.08.19-7

Released on August 19, 2026

### Improvements {#improvements-v2026-08-19-7}
* Standardized text-field behavior and styling across Vendor Portal forms.

## v2026.08.19-6

Released on August 19, 2026

### Improvements {#improvements-v2026-08-19-6}
* Security Center is now labeled Beta throughout Vendor Portal.

## v2026.08.19-4

Released on August 19, 2026

### New Features {#new-features-v2026-08-19-4}
* Improved Enterprise Portal content branch management for apps with many synced branches, including search, pagination, and grouped branch lists.

## v2026.08.18-1

Released on August 18, 2026

### Bug Fixes {#bug-fixes-v2026-08-18-1}
* Removed the app-wide Security Center enable switch from the new Enterprise Portal and moved its display controls to Content > Portal Features.
* Show channel names alongside channel IDs in release promotion audit log descriptions.

## v2026.08.13-2

Released on August 13, 2026

### Bug Fixes {#bug-fixes-v2026-08-13-2}
* Fixed Enterprise Portal license downloads for kURL customers that do not have KOTS or Embedded Cluster enabled.

## v2026.08.13-1

Released on August 13, 2026

### New Features {#new-features-v2026-08-13-1}
* Vendors can now see which customers and images are driving registry egress and view the app's daily egress trend on the Image Registries page.

## v2026.08.12-0

Released on August 12, 2026

### Improvements {#improvements-v2026-08-12-0}
* Closing the vulnerable-password banner now permanently hides it for that account.
* Updated Enterprise Portal template update copy to clarify that newly published template changes are informational and can be marked as seen.
* The new Enterprise Portal now shows release notes in Release History and during the upgrade flow.

## v2026.08.10-1

Released on August 10, 2026

### Improvements {#improvements-v2026-08-10-1}
* Removed the non-actionable Issues column from support bundle history in the new Enterprise Portal.
* Changed the Enterprise Portal local preview command to use the current directory so it can be copied and run as-is.

### Bug Fixes {#bug-fixes-v2026-08-10-1}
* Fixed support bundle history in the new Enterprise Portal showing a blank area when no bundles had been uploaded.

## v2026.08.10-0

Released on August 10, 2026

### Bug Fixes {#bug-fixes-v2026-08-10-0}
* Non-admin RBAC users can now see the portal-version toggle for the new Enterprise Portal when they have read access; the toggle remains disabled unless they are admins.

## v2026.08.07-2

Released on August 7, 2026

### Bug Fixes {#bug-fixes-v2026-08-07-2}
* Fixed the release manifest file tree so releases with many YAML files can be scrolled.

## v2026.08.07-1

Released on August 7, 2026

### Improvements {#improvements-v2026-08-07-1}
* Enterprise Portal security data now identifies the earliest vendor release that resolves each CVE.

## v2026.08.07-0

Released on August 7, 2026

### Improvements {#improvements-v2026-08-07-0}
* Made Enterprise Portal sidebar section headings more prominent.
* Clarified the Enterprise Portal sidebar by grouping each section's pages against a guide rail that marks the page you are on.
* Enterprise Portal navigation section icons are now opt-in instead of falling back to a generic icon.
* Marked the current page in the Enterprise Portal sidebar for screen readers.

### Bug Fixes {#bug-fixes-v2026-08-07-0}
* Fixed duplicate headings on Enterprise Portal pages that embed support bundle or instance components.
* Fixed Enterprise Portal sidebar text being unreadable in dark mode for portals with a light custom sidebar color.
* Fixed the Enterprise Portal sidebar divider rendering as a bright line in dark mode.

## v2026.08.05-6

Released on August 5, 2026

### Bug Fixes {#bug-fixes-v2026-08-05-6}
* Existing users of the new Enterprise Portal with pending team invites can now discover and accept those invites from login/team selection and the authenticated change-team menu.

## v2026.08.05-5

Released on August 5, 2026

### New Features {#new-features-v2026-08-05-5}
* Vendors can now read channel-specific release notes from a Changelog view on Channel Release History.

## v2026.08.05-3

Released on August 5, 2026

### Bug Fixes {#bug-fixes-v2026-08-05-3}
* CSV exports now use safe, correctly formatted filenames from download responses.

## v2026.08.05-2

Released on August 5, 2026

### Improvements {#improvements-v2026-08-05-2}
* Enterprise Portal Security Center now shows fixable vulnerabilities by default, respects vendor settings for allowing unfixable CVEs, and lets customers switch views when all CVEs are available.

## v2026.08.05-1

Released on August 5, 2026

### Bug Fixes {#bug-fixes-v2026-08-05-1}
* Show missing SBOM data as not yet available instead of displaying a loading error.

## v2026.08.05-0

Released on August 5, 2026

### Improvements {#improvements-v2026-08-05-0}
* The Enterprise Portal Security page now shows how many container images are still awaiting a vulnerability scan.

### Bug Fixes {#bug-fixes-v2026-08-05-0}
* Fixed the Enterprise Portal Security and Update tabs crashing when a container image vulnerability scan had not finished.
* Fixed the Enterprise Portal Security page counting container images without a finished vulnerability scan as though they had been assessed.
* Fixed Enterprise Portal reporting a release as having no vulnerabilities when none of its container images had been scanned yet.

## v2026.08.04-0

Released on August 4, 2026

### Bug Fixes {#bug-fixes-v2026-08-04-0}
* Customers using the new Enterprise Portal now see an actionable error page when SAML login fails to start, instead of being silently returned to a blank login form.

## v2026.08.03-1

Released on August 3, 2026

### Bug Fixes {#bug-fixes-v2026-08-03-1}
* Enforce the SAML domain allowlist on JIT-provisioned and invited Enterprise Portal users, and return actionable error messages on SAML login failures instead of a bare 403.

## v2026.08.03-0

Released on August 3, 2026

### New Features {#new-features-v2026-08-03-0}
* Vendors can configure Security Center display preferences for the new Enterprise Portal from a new Settings tab.

### Improvements {#improvements-v2026-08-03-0}
* Added an API foundation for controlling Security Center visibility, unfixable CVEs, and raw scan downloads per application.

## v2026.07.30-1

Released on July 30, 2026

### New Features {#new-features-v2026-07-30-1}
* Customer Impact now shows the security benefit and regressions of upgrading each reporting Helm or Embedded Cluster instance to the latest release available on its channel.

## v2026.07.29-2

Released on July 29, 2026

### Bug Fixes {#bug-fixes-v2026-07-29-2}
* Fixed SAML login redirects to honor each customer's selected Enterprise Portal version.

## v2026.07.29-1

Released on July 29, 2026

### Bug Fixes {#bug-fixes-v2026-07-29-1}
* Fixes a bug that could cause air gap  build status to be shown as "Not Built" when it is queued.

## v2026.07.29-0

Released on July 29, 2026

### Improvements {#improvements-v2026-07-29-0}
* Security Center now opens Customer Impact by default while keeping Release Security available from the section switch.

## v2026.07.28-0

Released on July 28, 2026

### Improvements {#improvements-v2026-07-28-0}
* Updated Enterprise Portal access messaging in Vendor Portal to reflect KOTS and kURL support in the new Enterprise Portal.

## v2026.07.27-1

Released on July 27, 2026

### New Features {#new-features-v2026-07-27-1}
* Security Center now includes a By CVE view that shows affected releases, customers, and instances.

## v2026.07.24-6

Released on July 24, 2026

### New Features {#new-features-v2026-07-24-6}
* Added version-filtered downloads for KOTS and kURL instances in the Instances & Updates card in the new Enterprise Portal, so those customers can browse releases newer than their current version and download the correct artifacts for their install type.

## v2026.07.24-5

Released on July 24, 2026

### New Features {#new-features-v2026-07-24-5}
* Support bundle metadata is now visible on the Support Bundle Analysis page.

## v2026.07.24-0

Released on July 24, 2026

### Bug Fixes {#bug-fixes-v2026-07-24-0}
* Fixed an issue where Enterprise Portal installation instructions failed when the selected release was no longer available. The portal now displays a warning and allows another release to be selected.

## v2026.07.23-6

Released on July 23, 2026

### Improvements {#improvements-v2026-07-23-6}
* Added a warning explaining that "Login as customer" opens a full customer-admin session where actions are real and visible to the customer.

## v2026.07.23-3

Released on July 23, 2026

### New Features {#new-features-v2026-07-23-3}
* Restored the ability to discard pending installations in the new Enterprise Portal.

## v2026.07.23-2

Released on July 23, 2026

### Bug Fixes {#bug-fixes-v2026-07-23-2}
* Fixed an issue that caused service account token rotation to always fail with a 500 error.

## v2026.07.23-0

Released on July 23, 2026

### Bug Fixes {#bug-fixes-v2026-07-23-0}
* Fixed SCIM user filtering so that `eq` filters match values exactly instead of matching substrings.

## v2026.07.22-1

Released on July 22, 2026

### New Features {#new-features-v2026-07-22-1}
* Security Center now shows a fleet-wide snapshot of how many customers and active instances are impacted by a given vulnerability.

## v2026.07.21-4

Released on July 21, 2026

### New Features {#new-features-v2026-07-21-4}
* The new Enterprise Portal can now create air gap KOTS and kURL installations.

### Improvements {#improvements-v2026-07-21-4}
* Clarified the Security Center copy shown for KOTS and kURL installations.

## v2026.07.21-0

Released on July 21, 2026

### Bug Fixes {#bug-fixes-v2026-07-21-0}
* Fixed vendor license downloads for Embedded Cluster customers.

## v2026.07.20-2

Released on July 20, 2026

### Improvements {#improvements-v2026-07-20-2}
* Users without the admin role can now disable accounts.

## v2026.07.20-1

Released on July 20, 2026

### New Features {#new-features-v2026-07-20-1}
* The new Enterprise Portal now displays KOTS and kURL instances.

## v2026.07.20-0

Released on July 20, 2026

### New Features {#new-features-v2026-07-20-0}
* The new Enterprise Portal now supports downloads for KOTS and kURL installations.

## v2026.07.17-7

Released on July 17, 2026

### Improvements {#improvements-v2026-07-17-7}
* Renamed the "Air gap build" status labels to "Release build".

## v2026.07.17-5

Released on July 17, 2026

### New Features {#new-features-v2026-07-17-5}
* The proxy registry now passes through the native OCI Referrers API for proxied and anonymous pulls, so that image signatures and attestations can be discovered through the proxy.

## v2026.07.17-1

Released on July 17, 2026

### Improvements {#improvements-v2026-07-17-1}
* Added accessible names to the Troubleshoot filter, search, and form controls to improve screen reader support.

## v2026.07.16-16

Released on July 16, 2026

### Bug Fixes {#bug-fixes-v2026-07-16-16}
* Fixed an issue where a customer's Security Center setting was not preserved.

## v2026.07.16-11

Released on July 16, 2026

### Bug Fixes {#bug-fixes-v2026-07-16-11}
* Restored processing of the license update queue.

## v2026.07.16-4

Released on July 16, 2026

### Improvements {#improvements-v2026-07-16-4}
* Added scope attributes to table headers to improve screen reader support.

## v2026.07.16-0

Released on July 16, 2026

### Bug Fixes {#bug-fixes-v2026-07-16-0}
* Fixed the Channels list view install modal so that it shows all entitlement-driven tabs.

## v2026.07.14-1

Released on July 14, 2026

### Bug Fixes {#bug-fixes-v2026-07-14-1}
* Made the vulnerability severity colors on the Security Center overview consistent with the rest of the Security Center.

## v2026.07.13-4

Released on July 13, 2026

### Improvements {#improvements-v2026-07-13-4}
* The Software Bill of Materials card and Download SBOM are now available on the Security Center Overview for the release in view, matching the per-release Security tab.

## v2026.07.13-3

Released on July 13, 2026

### Improvements {#improvements-v2026-07-13-3}
* Security Center now surfaces images that could not be scanned via a new "Unscanned Images" filter, a count in the incomplete-scan banner, and a deep link from the banner to those images.

## v2026.07.10-3

Released on July 10, 2026

### New Features {#new-features-v2026-07-10-3}
* The Security Center CVE details tab now has a multi-select severity filter (Critical / High / Medium / Low) with live counts and a "Showing X of Y CVEs" label.

## v2026.07.10-1

Released on July 10, 2026

### Improvements {#improvements-v2026-07-10-1}
* The customer instance Security page now uses the shared Container Images list, adding the image source-type filter and image counts for parity with the Security Center and per-release Security tabs.

## v2026.07.09-1

Released on July 9, 2026

### Improvements {#improvements-v2026-07-09-1}
* The Container Images list on the Security Center page and the per-release Security tab now use one shared component with consistent source-type filtering, image counts, and "show only vulnerable" behavior.

## v2026.07.09-0

Released on July 9, 2026

### Bug Fixes {#bug-fixes-v2026-07-09-0}
* Security Center now correctly classifies the Replicated SDK image as a Replicated Platform Image when it is bundled as a subchart of a vendor's chart, instead of counting it as a vendor application image.

## v2026.07.07-3

Released on July 7, 2026

### Improvements {#improvements-v2026-07-07-3}
* The release Overview tab now shows active instance and customer-access counts, a Helm charts breakdown (name, app version, chart version, size), and a compact SBOM reference linking to the Security tab.

## v2026.07.07-2

Released on July 7, 2026

### Improvements {#improvements-v2026-07-07-2}
* Release SBOM details and download moved from the Release Overview tab to the Release Security tab, which now includes a vulnerability summary with vendor and Replicated image breakdowns.

## v2026.07.07-0

Released on July 7, 2026

### New Features {#new-features-v2026-07-07-0}
* Added a Vendor API `GET /v3/app/{appId}/release/{sequence}/exposure` endpoint returning active-instance and customer-with-access counts, with a per-channel breakdown, for a release.

## v2026.07.06-2

Released on July 6, 2026

### New Features {#new-features-v2026-07-06-2}
* The Security Center Container Images list can now be filtered by source type (My Application Images / Replicated Platform Images), and Replicated platform images are visually distinguished.

## v2026.07.06-1

Released on July 6, 2026

### New Features {#new-features-v2026-07-06-1}
* The Vendor API image scan response now includes a `source_type` ("replicated" or "vendor") on each image and a `summary` block with per-source image and vulnerability counts.

## v2026.07.06-0

Released on July 6, 2026

### New Features {#new-features-v2026-07-06-0}
* The Vendor Portal now shows installer guidance and supported install types based on team entitlements.

### Bug Fixes {#bug-fixes-v2026-07-06-0}
* The app dashboard's "Upcoming license expiration" card now shows an error state instead of rendering blank when its data fails to load.

## v2026.06.30-3

Released on June 30, 2026

### Bug Fixes {#bug-fixes-v2026-06-30-3}
* Fixed a bug that could cause a 500 error when pulling images through the Replicated proxy registry from an ECR registry that uses OIDC authentication.

## v2026.06.25-7

Released on June 25, 2026

### Improvements {#improvements-v2026-06-25-7}
* The Vendor Portal now shows additional Embedded Cluster settings and status in places that were previously hidden unless KOTS was enabled.

## v2026.06.25-5

Released on June 25, 2026

### Bug Fixes {#bug-fixes-v2026-06-25-5}
* Fixed `replicated release create` rejecting releases where a parent Helm chart bundles its sub-charts under a directory other than `charts/`. Sub-charts bundled inside a parent chart are no longer treated as top-level charts requiring their own HelmChart custom resource.

## v2026.06.25-2

Released on June 25, 2026

### New Features {#new-features-v2026-06-25-2}
* Enterprise Portal docs navigation now supports recursively nested sidebar items.

## v2026.06.24-6

Released on June 24, 2026

### Improvements {#improvements-v2026-06-24-6}
* The "Beta" label has been removed from the Compatibility Matrix Virtual Machines feature.

## v2026.06.24-3

Released on June 24, 2026

### Bug Fixes {#bug-fixes-v2026-06-24-3}
* The Instance Uptime time-range selector now collapses to a dropdown on narrow screens instead of overflowing.

## v2026.06.24-1

Released on June 24, 2026

### Bug Fixes {#bug-fixes-v2026-06-24-1}
* Fixed modal Save and Delete buttons that could fire their request multiple times when clicked rapidly; they now disable while the action is in progress.

## v2026.06.24-0

Released on June 24, 2026

### Bug Fixes {#bug-fixes-v2026-06-24-0}
* Fixed the channel card "Latest Release" section overlapping the "Release history" link and release properties on narrow screens.

## v2026.06.23-0

Released on June 23, 2026

### Improvements {#improvements-v2026-06-23-0}
* Custom Metrics is now generally available: the "Beta" label has been removed from the Custom Metrics card in the Vendor Portal.

## v2026.06.22-0

Released on June 22, 2026

### New Features {#new-features-v2026-06-22-0}
* Enterprise Portal Helm install instructions and support bundle collection steps now include direct browser download options for Troubleshoot kubectl plugins.

## v2026.06.18-4

Released on June 18, 2026

### Bug Fixes {#bug-fixes-v2026-06-18-4}
* Fixed release notification emails so custom templates using `{{release_notes}}` render markdown release notes correctly.

## v2026.06.18-3

Released on June 18, 2026

### New Features {#new-features-v2026-06-18-3}
* Enterprise Portal Helm install instructions can now include browser download links for Helm chart tarballs.

## v2026.06.17-3

Released on June 17, 2026

### Bug Fixes {#bug-fixes-v2026-06-17-3}
* Fixed stale KOTS Release History badges after demoting a current release.

## v2026.06.16-0

Released on June 16, 2026

### New Features {#new-features-v2026-06-16-0}
* The Vendor Portal now notifies Enterprise Portal vendors when upstream content template updates are available for their linked content repo.
* Added a Vendor Portal setting to hide Enterprise Portal release versions that do not have matching versioned content.

## v2026.06.12-3

Released on June 12, 2026

### New Features {#new-features-v2026-06-12-3}
* The Enterprise Portal now supports browser downloads for Embedded Cluster air gap bundles from Linux install instructions.

## v2026.06.11-6

Released on June 11, 2026

### Bug Fixes {#bug-fixes-v2026-06-11-6}
* Custom domain configuration errors now display on separate lines instead of running together on a single line.

## v2026.06.11-5

Released on June 11, 2026

### New Features {#new-features-v2026-06-11-5}
* Enterprise Portal `theme.yaml` now supports `branding.defaultTheme` to set the default docs theme to light or dark.

## v2026.06.09-3

Released on June 9, 2026

### New Features {#new-features-v2026-06-09-3}
* Enterprise Portal v2 is now the default Enterprise Portal experience for new vendor teams. Existing teams with GitHub-backed Enterprise Portal content are migrated to the EP v2 flag model.

## v2026.06.08-2

Released on June 8, 2026

### New Features {#new-features-v2026-06-08-2}
* Support Bundle Uploaded and Support Bundle Analyzed notifications can now be filtered by instance tags, so vendors can route those notifications by instance tags when the event has validated instance context.

### Bug Fixes {#bug-fixes-v2026-06-08-2}
* Instances with zero tags now show an "Add tags" action on the instance details page.

## v2026.06.08-0

Released on June 8, 2026

### New Features {#new-features-v2026-06-08-0}
* Customers on new Enterprise Portal can now view update commands for the version an instance is already running.

## v2026.06.04-0

Released on June 4, 2026

### New Features {#new-features-v2026-06-04-0}
* New Enterprise Portal Helm install components now support showing or hiding specific charts in generated install and update instructions.
* Displays airgap bundle build status in Release History component in New Enterprise Portal.

### Bug Fixes {#bug-fixes-v2026-06-04-0}
* Helm reference generations are chart version and release specific on New Enterprise Portal.

## v2026.05.28-6

Released on May 28, 2026

### New Features {#new-features-v2026-05-28-6}
* Adds `LicenseDownload` component to the new Enterprise Portal to allow customers to download their licenses.

### Bug Fixes {#bug-fixes-v2026-05-28-6}
* Makes magic links are aware of being requested by Classic Enterprise Portal or New Enterprise Portal.

## v2026.05.27-3

Released on May 27, 2026

### New Features {#new-features-v2026-05-27-3}
* Adds new Enterprise Portal component to list images in a Helm release.

## v2026.05.27-0

Released on May 27, 2026

### New Features {#new-features-v2026-05-27-0}
* Improved new Enterprise Portal repo relinking with easier template access and clearer repo selectors.
* Adds a portal version checkbox to the customer creation screen so vendors in mixed mode can enroll new customers in the New Enterprise Portal at creation time.
* Redirects licenses to enabled enterprise portal version.

### Improvements {#improvements-v2026-05-27-0}
* Increases the maximum support bundle upload size in the New Enterprise Portal from 500 MB to 2 GB. Uploads now go directly to S3 for better performance and reliability. The Classic Enterprise Portal retains the 500 MB limit.

### Bug Fixes {#bug-fixes-v2026-05-27-0}
* Fixed an issue where New Enterprise Portal instance updates showed permanently up-to-date after a customer's channel was changed.
* Fixed New Enterprise Portal Embedded Cluster install and update push commands to use the correct private registry image paths.
* Informs user they are already logged in when visiting the new Enterprise Portal /signup page instead of immediately redirecting.

## v2026.05.19-2

Released on May 19, 2026

### New Features {#new-features-v2026-05-19-2}
* Updated the New Enterprise Portal guided setup to be more clear and made the ordering more natural.

## v2026.05.18-1

Released on May 18, 2026

### New Features {#new-features-v2026-05-18-1}
* Terraform module ingestion errors in the Vendor Portal now include a direct link to configure GitHub App repository access.

## v2026.05.15-3

Released on May 15, 2026

### New Features {#new-features-v2026-05-15-3}
* Updated links to the new Enterprise Portal documentation.

## v2026.04.16-2

Released on April 16, 2026

### Improvements {#improvements-v2026-04-16-2}
* When you submit a suppot ticket, the Vendor Portal automatically shares all attached and selected support bundles with Replicated support team.

## v2026.03.24-7

Released on March 24, 2026

### Improvements {#improvements-v2026-03-24-7}
* Adds Enterprise Portal invite permissions to the Sales RBAC role. This allows Sales users to manually send Enterprise Portal invitations, and to enable Enterprise Portal auto-invitations on new customer creation.

## v2026.03.24-2

Released on March 24, 2026

### Improvements {#improvements-v2026-03-24-2}
* Added bundle_name and metadata fields to the support.bundle.analyzed webhook event payload, Slack notifications, and email notifications.

## v2026.03.18-4

Released on March 18, 2026

### New Features {#new-features-v2026-03-18-4}
* Added a "Default Application" team setting that allows admins to configure which application new team members land on by default, instead of the first app alphabetically.

## v2026.03.16-3

Released on March 16, 2026

### Improvements {#improvements-v2026-03-16-3}
* Adds modal for editing support bundle names.
* Truncates long support bundle names with an ellipsis.

### Bug fixes {#bug-fixes-v2026-03-16-3}
* Fixes troubleshoot page scroll.

## v2026.03.12-5

Released on March 12, 2026

### New Features {#new-features-v2026-03-12-5}
* Adds ability to set custom display names for support bundles from the bundle detail page.

## V2026.02.17-3

Released on February 17, 2026

### Improvements {#improvements-v2026-02-17-3}
* Updates the Sales and Support Engineer RBAC policy defaults. For more information, see [RBAC Resource Names](/vendor/team-management-rbac-resource-names).

## V2026.02.10-2

Released on February 10, 2026

### Improvements {#improvements-v2026-02-10-2}
* Adds a dropdown in the Enterprise Portal that allows users to select a v3 Embedded Cluster version during upgrade.

## V2026.02.09-0

Released on February 9, 2026

### Improvements {#improvements-v2026-02-09-0}
* The Vendor Portal preserves history after you delete notifications.

## V2026.01.29-3

Released on January 29, 2026

### Bug fixes {#bug-fixes-v2026-01-29-3}
* Fixes bug that prevented editing the default customer license expiry in the Vendor Portal.

## V2026.01.21-4

Released on January 21, 2026

### Bug fixes {#bug-fixes-v2026-01-21-4}
* Fixes the scroll on the Support Bundle Analysis page when on smaller screen sizes.

## V2026.01.21-2

Released on January 21, 2026

### Bug fixes {#bug-fixes-v2026-01-21-2}
* Fixes a bug that caused the **Customers** page in the Vendor Portal to incorrectly label some online instances as air gap.

## V2026.01.07-3

Released on January 7, 2026

### Improvements {#improvements-v2026-01-07-3}
* Adds better error messaging when trying to set an Enterprise Managed User username as your GitHub username in the Vendor Portal.

## V2025.12.16-3

Released on December 16, 2025

### New features {#new-features-v2025-12-16-3}
* Adds Return-Path configuration and verification alongside DKIM for Enterprise Portal email sender configuration. For more information, see [Configure Email Sender](/vendor/enterprise-portal-configure#configure-email-sender). in _Customize the Enterprise Portal_.

## V2025.12.04-1

Released on December 4, 2025

### New features {#new-features-v2025-12-04-1}
* Adds email tracking for enterprise portal emails. See [View Email History and Delivery Status](/vendor/enterprise-portal-invite#email-history).

## V2025.11.25-2

Released on November 25, 2025

### Improvements {#improvements-v2025-11-25-2}
* Adds the customer ID to the license.

## V2025.11.18-1

Released on November 18, 2025

### Improvements {#improvements-v2025-11-18-1}
* Adds a link to the Submit a Support Request documentation page.

## V2025.11.07-0

Released on November 7, 2025

### New features {#new-features-v2025-11-07-0}
* Compatibility Matrix: By default, network reports show only external traffic. For more information about network reporting, see [Collect and View Network Reports](/vendor/testing-network-policy#collect-and-view-network-reports).

## V2025.11.06-3

Released on November 6, 2025

### Bug fixes {#bug-fixes-v2025-11-06-3}
* Fixes icon colors in notification page in the Vendor Portal.

## V2025.11.06-2

Released on November 6, 2025

### Improvements {#improvements-v2025-11-06-2}
* Content improvements for clarity on the Enterprise Portal configuration page.

## V2025.10.22-2

Released on October 22, 2025

### New features {#new-features-v2025-10-22-2}
* Compatibility Matrix: Updating the TTL shows the expected time when the cluster or VM will expire.


## V2025.10.20-2

Released on October 20, 2025

### New features {#new-features-v2025-10-20-2}
* Compatibility Matrix: Adds support for SSH keys that are not synchronized with GitHub. See [Use a Personal Public/Private Key](/vendor/testing-vm-create#use-a-personal-publicprivate-key) in _Use CMX VMs_.

## V2025.10.15-2

Released on October 15, 2025

### New features {#new-features-v2025-10-15-2}
* Adds rate limiting to magic link login endpoints to prevent email abuse. The endpoints are limited to 20 requests per hour per IP address.


## V2025.10.10-3

Released on October 10, 2025

### Bug fixes {#bug-fixes-v2025-10-10-3}
* Enterprise Portal instances are identified with the instance name instead of the ID (the ID can be found by clicking the name).

## V2025.10.10-0

Released on October 10, 2025

### New features {#new-features-v2025-10-10-0}
* Compatibility Matrix: Adds `show-terminated=true` setting on the `v3/networks` Vendor API endpoint to return historical and current networks.
* Compatibility Matrix: Adds current and historical Compatibility Matrix resources that have been attached to networks on the Vendor Portal **Network Policy** page and in the `v3/networks` response.

## V2025.10.09-0

Released on October 9, 2025

### New features {#new-features-v2025-10-09-0}
* Shows the status of the image list build for the airgap bundle on the channel **Release History** page.

## V2025.09.29-1

Released on September 29, 2025

### New features {#new-features-v2025-09-29-1}
* Compatibility Matrix: Adds ability to view network policy reports from terminated networks on the **History** and **Network Policy** pages.

## V2025.09.25-0

Released on September 25, 2025

### Bug fixes {#bug-fixes-v2025-09-25-0}
* Fixes an issue where semver-enabled channel releases with equal semver to the current release did not show up as available updates in the Admin Console.


## V2025.09.24-1

Released on September 24, 2025

### New features {#new-features-v2025-09-24-1}
* Adds a new type for custom license fields "Enum" that allows users to list a set of possible values for the license field.

## V2025.09.23-4

Released on September 23, 2025

### Improvements {#improvements-v2025-09-23-4}
* Users can now select a custom value of Compatibility Matrix credits to purchase in the Buy credits drop down within the Compatibility Matrix page.

## V2025.09.23-3

Released on September 23, 2025

### Bug fixes {#bug-fixes-v2025-09-23-3}
* Fixes an issue where available updates with higher semantic versions were not shown when a release with lower semantic version but higher channel sequence was installed on semver-enabled channels.

## V2025.09.09-0

Released on September 9, 2025

### Bug fixes {#bug-fixes-v2025-09-09-0}
* Fixes an issue that caused downloaded licenses to be missing entitlement field signatures.

## V2025.08.28-0

Released on August 28, 2025

### Bug fixes {#bug-fixes-v2025-08-28-0}
* Respect the channel sequence number sent by the client for the pending releases and endpoint and don't return pending releases that are already known to them.

## V2025.08.21-1

Released on August 21, 2025

### Improvements {#improvements-v2025-08-21-1}
* Makes long release names wrap when viewing the Channels page.

## V2025.08.15-1

Released on August 15, 2025

### Bug fixes {#bug-fixes-v2025-08-15-1}
* Compatibility Matrix: Fixes an issue where it was only possible to create one VM at a time.

## V2025.08.07-2

Released on August 7, 2025

### New features {#new-features-v2025-08-07-2}
* Compatibility Matrix: Any multinode k8s cluster now supports up to 20 nodes.


## V2025.08.05-1

Released on August 5, 2025

### Bug fixes {#bug-fixes-v2025-08-05-1}
* Fixes a bug where all Enterprise Portal pre-/post-install instructions treated any code in markdown as fenced code blocks.

## V2025.08.04-1

Released on August 4, 2025

### Bug fixes {#bug-fixes-v2025-08-04-1}
* Compatibility Matrix: Fixed a bug where a 412 could be returned when the kubeconfig is being retrieved.

## V2025.07.25-5

Released on July 25, 2025

### Improvements {#improvements-v2025-07-25-5}
* Sorts Helm charts across different parts of the Vendor Portal, Enterprise Portal, and Vendor API using their `weight` property from the corresponding Replicated HelmChart custom resource in the release. This addresses inconsistencies in how Helm charts were displayed in these interfaces.

## V2025.07.25-0

Released on July 25, 2025

### Improvements {#improvements-v2025-07-25-0}
* Updates the [external registry delete](https://replicated-vendor-api.readme.io/reference/deleteexternalregistry) endpoint to use the registry slug rather than the registry endpoint. For previously added registries, the slug is the same as the endpoint.
* Updates the [external registry create](https://replicated-vendor-api.readme.io/reference/deleteexternalregistry) endpoint to accept an optional slug. If not provided, the endpoint is used as the slug.

## V2025.07.16-10

Released on July 16, 2025

### Bug fixes {#bug-fixes-v2025-07-16-10}
* Fixes an issue where the preflight step of the Enterprise Portal update instructions was not included in the API response.

## V2025.07.16-6

Released on July 16, 2025

### Bug fixes {#bug-fixes-v2025-07-16-6}
* Fixes an issue where the preflight step of the Enterprise Portal install instructions could reference charts without preflights.

## V2025.07.16-3

Released on July 16, 2025

### Bug fixes {#bug-fixes-v2025-07-16-3}
* Various UX fixes and improvements in the Vendor Portal.

## V2025.07.16-0

Released on July 16, 2025

### Bug fixes {#bug-fixes-v2025-07-16-0}
* Fixes a missing protocol prefix in the curl command step of the installation and update instructions in the Enterprise Portal.

## V2025.07.15-0

Released on July 15, 2025

### Bug fixes {#bug-fixes-v2025-07-15-0}
* Updates the Helm install instructions in the Vendor Portal to always show the `--version` flag.

## V2025.06.27-2

Released on June 27, 2025

### New features {#new-features-v2025-06-27-2}
* Return `serviceAccountId` field in `instance` object returned by end points like [Get Customer](https://replicated-vendor-api.readme.io/reference/getcustomer) and [List Customer Instances](https://replicated-vendor-api.readme.io/reference/listcustomerinstances). This field will be present and populated only if the instance was installed using an Enterprise Portal Service Account.

## V2025.06.25-1

Released on June 25, 2025

### New features {#new-features-v2025-06-25-1}
* Adds a machine-readable `step_name` field to the installation instructions in the Enterprise Portal. This field is used to identify each step when tracking the user's install progress. `step_name` provides a more consistent way for the Enterprise Portal to track install progress compared to using `Title` or `Description` fields, which might change over time.

## V2025.06.23-1

Released on June 23, 2025

### New features {#new-features-v2025-06-23-1}
* Adds Vendor API route for listing install attempts. For more information, see [enterprisePortal](https://replicated-vendor-api.readme.io/reference/listinstallattempts) in the Vendor API v3 documentation.

## V2025.06.23-0

Released on June 23, 2025

### Bug fixes {#bug-fixes-v2025-06-23-0}
* Show correct updated date in Customer Manage page.

## V2025.06.18-2

Released on June 18, 2025

### New features {#new-features-v2025-06-18-2}
* Adds Vendor API routes for updating and deleting install option records. For more information, see [enterprisePortal](https://replicated-vendor-api.readme.io/reference/createinstalloptions) in the Vendor API v3 documentation.
* Adds a "(Default)" text badge next to custom domains that are set as default in the vendor portal UI.
* Adds a link to the custom domains docs if you do not have a default custom domain set and have configured domains.

## V2025.06.17-5

Released on June 17, 2025

### Improvements {#improvements-v2025-06-17-5}
* Adds an example image path to external registries on the **Images** page in the Vendor Portal.
* Improves the image tag placeholders in the test registry modal on the **Images** page in the Vendor Portal.

## V2025.06.17-4

Released on June 17, 2025

### New features {#new-features-v2025-06-17-4}
* Adds initial set of Vendor API routes for managing Enterprise Portal customer users. For more information, see [enterprisePortal](https://replicated-vendor-api.readme.io/reference/createinstalloptions) in the Vendor API v3 documentation.

## V2025.06.17-0

Released on June 17, 2025

### New features {#new-features-v2025-06-17-0}
* Add Vendor API route for deleting Enterprise Portal service accounts. For more information, see [enterprisePortal](https://replicated-vendor-api.readme.io/reference/deleteenterpriseportalserviceaccount) in the Vendor API v3 documentation.

## V2025.06.13-4

Released on June 13, 2025

### New features {#new-features-v2025-06-13-4}
* Adds initial set of Vendor API routes for managing various aspects of the Enterprise Portal. For more information, see [enterprisePortal](https://replicated-vendor-api.readme.io/reference/createinstalloptions) in the Vendor API v3 documentation.

## V2025.05.29-3

Released on May 29, 2025

### New features {#new-features-v2025-05-29-3}
* Adds a "cancel" button for in-progress airgap builds.

## V2025.05.28-4

Released on May 28, 2025

### Bug fixes {#bug-fixes-v2025-05-28-4}
* Compatibility Matrix: VMs that remain in the "queued" status for longer than 24 hours are removed and then displayed on the Compatibility Matrix **History** page as "Queued Timeout".
* Compatibility Matrix: Fixes an issue that could cause an error when creating a VM due to an unremovable network.

## V2025.05.23-2

Released on May 23, 2025

### Bug fixes {#bug-fixes-v2025-05-23-2}
* Fixes a bug that could cause API to return error 500 when creating  multiple releases in parallel.

## V2025.05.12-5

Released on May 12, 2025

### Bug fixes {#bug-fixes-v2025-05-12-5}
* Fixed an issue in the Compatibility Matrix overview where deleting the last VM after deleting previous VMs would cause the UI to crash with a "Something Went Wrong" error.

## V2025.05.07-1

Released on May 7, 2025

### Bug fixes {#bug-fixes-v2025-05-07-1}
* Compatibility Matrix: VMs created with the Vendor API v3 using `POST v3/vm` have a default `disk_gib` size of 50. This matches the size created using Replicated CLI.
* Fixed an issue which allowed teams that did not have the kURL installers entitlement enabled to create clusters with `replicated cluster create --distribution kurl`.

## V2025.05.02-0

Released on May 2, 2025

### New features {#new-features-v2025-05-02-0}
* Adds a **View expected bundle contents** button to the channel **Release History** page for releases that do not have an `.airgap` bundle.

## V2025.04.28-4

Released on April 28, 2025

### New features {#new-features-v2025-04-28-4}
* Adds support for archiving and unarchiving instances that are inactive, air gap, or that were installed with a development license. Archived instances are hidden from all views. To archive or unarchive an instance, select **Archive Instance** or **Unarchive Instance** on the instance detail page. To view a list of archived instances, enable the **Show Archived Instances** option on the **Customers > Instances** tab.

## V2025.04.17-2

Released on April 17, 2025

### Bug fixes {#bug-fixes-v2025-04-17-2}
* Fixes bug in Download Portal that resulted in the page displaying an error when only Helm installs are enabled for a customer.

## V2025.03.27-1

Released on March 27, 2025

### Bug fixes {#bug-fixes-v2025-03-27-1}
* If the custom domain override in the channel matches the default domain, do not fail validation on promoting an Embedded Cluster release.

## V2025.03.25-0

Released on March 25, 2025

### Bug fixes {#bug-fixes-v2025-03-25-0}
* Fixes an issue where custom domains were not returned for KOTS installations with version `v1.124.9`.

## V2025.03.21-5

Released on March 21, 2025

### Bug fixes {#bug-fixes-v2025-03-21-5}
* Compatibility Matrix: Fix cluster and VM provisioning when the network fails to create.

## V2025.03.17-8

Released on March 17, 2025

### Bug fixes {#bug-fixes-v2025-03-17-8}
* Fixes an issue that could cause a crash when users clicked the **Embedded Cluster install instructions** button on the **Customer** page.

## V2025.03.13-5

Released on March 13, 2025

### New features {#new-features-v2025-03-13-5}
* Enforces that the custom domains set in the Embedded Cluster Config match the custom domains set on the channel when promoting a release. For more information about using custom domains for Embedded Cluster installations, see [domains](https://docs.replicated.com/embedded-cluster/v3/embedded-config#domains) in _Embedded Cluster Config_.

## V2025.03.08-0

Released on March 8, 2025

### Bug fixes {#bug-fixes-v2025-03-08-0}
* Fixes an issue on the Compatibility Matrix **Usage History** page that caused the `pageSize` parameter to be set to an incorrect value.

## V2025.03.06-1

Released on March 6, 2025

### Bug fixes {#bug-fixes-v2025-03-06-1}
* Updates the Download Portal to no longer show KOTS pre-releases.

## V2025.02.27-1

Released on February 27, 2025

### Bug fixes {#bug-fixes-v2025-02-27-1}
* Fixes an issue where `replicated cluster update ttl` did not return a distribution or kind value.

## V2025.02.07-1

Released on February 7, 2025

### Bug fixes {#bug-fixes-v2025-02-07-1}
* Fixes a bug that caused the behavior of check boxes for instance events filters to be reversed.

## V2025.02.06-2

Released on February 6, 2025

### Bug fixes {#bug-fixes-v2025-02-06-2}
* Fixes a bug when viewing a release that caused the **Help** sidebar to be unopenable after it was closed.

## V2025.02.04-2

Released on February 4, 2025

### Bug fixes {#bug-fixes-v2025-02-04-2}
* Fixes an issue on the Compatibility Matrix Usage History page which caused items to appear outside the range of the selected date time.

## V2025.02.03-4

Released on February 3, 2025

### Bug fixes {#bug-fixes-v2025-02-03-4}
* Fixes a bug that could cause private application images hosted in Docker Hub to be shown using anonymous commands in the [Download Portal](https://docs.replicated.com/vendor/helm-install-airgap).

## V2025.01.31-2

Released on January 31, 2025

### Bug fixes {#bug-fixes-v2025-01-31-2}
* Updates the Helm instructions in the Download Portal to use the correct file name for `values.yaml` depending on if there is more than one Helm chart in the given release. For releases with multiple Helm charts, the values file for each Helm chart is named according to the name of the chart. This avoids file name conflicts for users when downloading and editing each values file.

## V2025.01.31-1

Released on January 31, 2025

### New features {#new-features-v2025-01-31-1}
* Adds a new `instance_kurl_install_started_at` column to the customer instance exports. `instance_kurl_install_started_at` is the date and time when the install for the given kURL instance was reported to start.

## V2025.01.30-0

Released on January 30, 2025

### New features {#new-features-v2025-01-30-0}
* Adds a link to download Embedded Cluster installation assets in the Download Portal.
* Adds a button to log out of the Download Portal.

### Bug fixes {#bug-fixes-v2025-01-30-0}
* Fixes a bug that would prevent demoting a channel release when it was the only release on the channel.
* Fixes a bug that could have marked the wrong release as active if the semantic version for a demoted release was reused by multiple releases on the given channel.

## V2025.01.29-4

Released on January 29, 2025

### Bug fixes {#bug-fixes-v2025-01-29-4}
* Removes a duplicated section from the Download Portal.
* Fixes a bug where app name would be missing from the app bundle header in the Download Portal.

## V2025.01.29-1

Released on January 29, 2025

### Bug fixes {#bug-fixes-v2025-01-29-1}
* Fixes bug that would result in the "Next" button being hidden from the support form.

## V2025.01.28-1

Released on January 28, 2025

### New features {#new-features-v2025-01-28-1}
* Adds `(demoted)` text label to any demoted channel releases in the Embedded Cluster install instructions accessed from the Vendor Portal customer manage page.

## V2025.01.27-0

Released on January 27, 2025

### New features {#new-features-v2025-01-27-0}
* Adds support for demoting and un-demoting releases from the **Release History** page in the Vendor Portal.

## V2025.01.23-1

Released on January 23, 2025

### New features {#new-features-v2025-01-23-1}
* Adds pagination and search to the **Channels** page in Vendor Portal.

## V2025.01.17-3

Released on January 17, 2025

### New features {#new-features-v2025-01-17-3}
* Compatibility Matrix: Adds `/v3/cmx/stats` to query historical Compatibility Matrix usage data. See [Get CMX usage stats](https://replicated-vendor-api.readme.io/reference/getcmxstats) in the Vendor API v3 documentation.

## V2025.01.15-4

Released on January 15, 2025

### New features {#new-features-v2025-01-15-4}
* Show the vendor's GitHub Collab repository in the Vendor Portal.

## V2025.01.06-5

Released on January 6, 2025

### New features {#new-features-v2025-01-06-5}
* Adds the Vendor API v3 [/cmx/history](https://replicated-vendor-api.readme.io/reference/listcmxhistory) endpoint, which can be used to get historical data on Compatibility Matrix usage.

## V2025.01.06-2

Released on January 6, 2025

### Bug fixes {#bug-fixes-v2025-01-06-2}
* Fixes a bug that could cause instances to not receive updates on [semver](/vendor/releases-about#semantic-versioning) enabled channels when [--app-version-label](/reference/kots-cli-install#usage) flag is used during the install.

## V2025.01.02-1

Released on January 2, 2025

### Bug fixes {#bug-fixes-v2025-01-02-1}
* Fixes a bug that caused the Download Portal to display a blank screen.

## V2024.12.31-2

Released on December 31, 2024

### New features {#new-features-v2024-12-31-2}
* Adds ability to enable and disable [Development Mode](/vendor/replicated-sdk-development) per customer in the Replicated SDK.

## V2024.12.27-1

Released on December 27, 2024

### Bug fixes {#bug-fixes-v2024-12-27-1}
* Fixes a bug that would cause the configured GitHub username to not show up on the Account Settings page when logging in with Google.

## V2024.12.17-1

Released on December 17, 2024

### New features {#new-features-v2024-12-17-1}
* Compatibility Matrix: View your remaining credit balance using the `v3/cluster/status` endpoint via 'credit_balance'. The value is in cents.

## V2024.12.11-5

Released on December 11, 2024

### Bug fixes {#bug-fixes-v2024-12-11-5}
* Fixes a bug that would hide air gap instances on the **Customer Reporting** page even if they existed.

## V2024.12.11-1

Released on December 11, 2024

### New features {#new-features-v2024-12-11-1}
* Downloaded support bundle file names will now include customer name and instance name or ID if available.

## V2024.12.10-0

Released on December 10, 2024

### Bug fixes {#bug-fixes-v2024-12-10-0}
* Compatibility Matrix: Fix `update ttl` for VM-based clusters (including k3s, OpenShift, rke2, and so on).

## V2024.12.06-4

Released on December 6, 2024

### Bug fixes {#bug-fixes-v2024-12-06-4}
* Compatiblity Matrix: Fix for `cluster ls` not taking into account end-time when including terminated clusters.

## V2024.12.06-2

Released on December 6, 2024

### Bug fixes {#bug-fixes-v2024-12-06-2}
* Fixes a bug that could cause the Replicated CLI to fail to promote a new release to a channel.

## V2024.12.05-5

Released on December 5, 2024

### Bug fixes {#bug-fixes-v2024-12-05-5}
* Compatibility Matrix: Display time in local timezone on the **Cluster History** page.

## V2024.12.04-2

Released on December 4, 2024

### Bug fixes {#bug-fixes-v2024-12-04-2}
* Fixes a bug that could cause the "email is required for customers with helm install enabled" error when creating or updating customers.

## V2024.12.04-1

Released on December 4, 2024

### Bug fixes {#bug-fixes-v2024-12-04-1}
* Compatibility Matrix: Fix cluster assignment for EKS, AKS, GKE and OKE in case no warm clusters are available.

## V2024.12.02-2

Released on December 2, 2024

### Bug fixes {#bug-fixes-v2024-12-02-2}
* Fixes a bug that could cause the [kURL Embedded Cluster](https://docs.replicated.com/vendor/licenses-install-types#install-types) option to be disabled for customers even though there is a kURL Installer spec available.

## V2024.12.02-0

Released on December 2, 2024

### New features {#new-features-v2024-12-02-0}
* Adds support for `kots.io/installer-only` annotation on Kuberntes specs. For more information, see [Understanding Install Types](/vendor/licenses-install-types#install-types) in _Managing Install Types for a License (Beta)_.

## V2024.11.27-1

Released on November 27, 2024

### Bug fixes {#bug-fixes-v2024-11-27-1}
* Fixes an issue where a KOTS release was incorrectly identified as a [Helm CLI-only](/vendor/licenses-install-types#install-types) release, preventing it from being promoted.
## V2024.11.27-0

Released on November 27, 2024

### Bug fixes {#bug-fixes-v2024-11-27-0}
* Fixes a bug where Helm install instructions in the [Download Portal](/vendor/helm-install-airgap) didn't use custom domains.

## V2024.11.26-6

Released on November 26, 2024

### Bug fixes {#bug-fixes-v2024-11-26-6}
* Fixes a bug where it causes the Customer Portal to show a blank screen when missing data from an endpoint.

## V2024.11.26-2

Released on November 26, 2024

### Bug fixes {#bug-fixes-v2024-11-26-2}
* Fixes a bug that caused images to be excluded from the Helm air gap install instructions.

## V2024.11.20-5

Released on November 20, 2024

### New features {#new-features-v2024-11-20-5}
* Allows the user to edit cluster tags from the **Edit Cluster** page.

## V2024.11.20-2

Released on November 20, 2024

### Bug fixes {#bug-fixes-v2024-11-20-2}
* Fixes a bug that could cause the [Channel installation command](/vendor/releases-about#channels-page) to use a kURL Installer other than the latest.

## V2024.11.18-0

Released on November 18, 2024

### Bug fixes {#bug-fixes-v2024-11-18-0}
* Fixes a bug where the Helm install instructions would not appear on the **Customer** pages if the KOTS install license option was not enabled.

## V2024.11.13-0

Released on November 13, 2024

### Bug fixes {#bug-fixes-v2024-11-13-0}
* Fixes a bug that could cause an error message similar to the following to display when attempting to update an existing customer: "This team cannot create customers with kurl install enabled".

## V2024.11.12-4

Released on November 12, 2024

### Bug fixes {#bug-fixes-v2024-11-12-4}
* Fixes a bug on the **Customer** page that caused the **Embedded Cluster Install Instructions** to be hidden when the Embedded Cluster install type was enabled for the license.

## V2024.11.12-2

Released on November 12, 2024

### Improvements {#improvements-v2024-11-12-2}
* Updates the styles and removes irrelevant content for errored clusters on the Compatibility Matrix Clusters page.

## V2024.11.11-0

Released on November 11, 2024

### Improvements {#improvements-v2024-11-11-0}
* Compatibility Matrix: Clusters in error will remain visible for about 5 minutes before they will be transferred to the cluster history.

### Bug fixes {#bug-fixes-v2024-11-11-0}
* Fixes exception raised when submitting a support case without a GitHub username.
* When downloading an Embedded Cluster installation asset, a 400 status code and message will now be returned when an air gap bundle does not exist and `airgap=true` is set in the URL.

## V2024.11.06-1

Released on November 6, 2024

### Bug fixes {#bug-fixes-v2024-11-06-1}
* Fixes a bug in the Helm Install Instructions modal when entering an email address.

## V2024.11.01-1

Released on November 1, 2024

### Bug fixes {#bug-fixes-v2024-11-01-1}
* Fix default license install options when creating new license.

## V2024.10.28-3

Released on October 28, 2024

### Bug fixes {#bug-fixes-v2024-10-28-3}
* Fixes a bug that could cause the **Customer Email** field to be required.

## V2024.10.25-8

Released on October 25, 2024

### Bug fixes {#bug-fixes-v2024-10-25-8}
* Fixes a bug where users could not create a new customer when there are required license fields.

## V2024.10.25-3

Released on October 25, 2024

### Improvements {#improvements-v2024-10-25-3}
* Add GitHub issue URL to feature request confirmation modal.

## V2024.10.24-2

Released on October 24, 2024

### Improvements {#improvements-v2024-10-24-2}
* Renames "Embedded cluster" to "Embedded Kubernetes" and "Bring my own cluster" to "Bring my own Kubernetes" in the Download Portal side bar.

## V2024.10.23-6

Released on October 23, 2024

### Bug fixes {#bug-fixes-v2024-10-23-6}
* Compatibility Matrix: Fixes a bug where the `--min-nodes` count could be specified without specifying `--max-nodes` count.

## V2024.10.23-3

Released on October 23, 2024

### New features {#new-features-v2024-10-23-3}
* Compatibility Matrix: Oracle Kubernetes Engine (OKE) now available in Beta.

## V2024.10.17-1

Released on October 17, 2024

### Improvements {#improvements-v2024-10-17-1}
* Makes the wording and styling consistent on the Helm and Embedded Cluster install instructions modals.
* Presents users a new step to update their GitHub username when creating support cases or feature requests.

## V2024.10.16-0

Released on October 16, 2024

### Improvements {#improvements-v2024-10-16-0}
* Capitalize "Embedded Cluster" in the support workflow.

## V2024.10.10-5

Released on October 10, 2024

### Bug fixes {#bug-fixes-v2024-10-10-5}
* Adds the "Copy URL" button for the Download Portal link back into the Download Portal section of the **Customer Reporting** page.

## V2024.10.01-0

Released on October 1, 2024

### New features {#new-features-v2024-10-01-0}
* Compatibility Matrix: Adds API support for VM create, versions, update ttl, ls.

## V2024.09.30-2

Released on September 30, 2024

### Bug fixes {#bug-fixes-v2024-09-30-2}
* Fixes a bug that could cause release notes to not be shown on the [Channel History](/vendor/releases-about#properties) page.

## V2024.09.27-4

Released on September 27, 2024

### Bug fixes {#bug-fixes-v2024-09-27-4}
* Fixes a bug where you could not disable the Embedded Cluster license entitlement once it was enabled.
* Fixes a bug that would show an error when estimating the cost of a Compatibility Matrix cluster, even when the request was successful.

## V2024.09.27-1

Released on September 27, 2024

### Bug fixes {#bug-fixes-v2024-09-27-1}
* Fixes a bug in Customer Portal that would result in "Unauthorized"  message when downloading Embedded Cluster installer.

## V2024.09.26-4

Released on September 26, 2024

### Improvements {#improvements-v2024-09-26-4}
* Improves styles in order to make it more obvious that license ID is required when creating a cluster using Embedded Cluster on the Compatibility Matrix Create Cluster page and modal.

## V2024.09.26-2

Released on September 26, 2024

### New features {#new-features-v2024-09-26-2}
* Compatibility Matrix: Alpha support for creating clusters of ubuntu servers (20.04).

## V2024.09.25-2

Released on September 25, 2024

### New features {#new-features-v2024-09-25-2}
* Adds ability to remove a node group in the Compatibility Matrix Create Cluster page and modal.

## V2024.09.25-1

Released on September 25, 2024

### New features {#new-features-v2024-09-25-1}
* Adds persistent sessions in the Customer Portal.

### Bug fixes {#bug-fixes-v2024-09-25-1}
* Fixes an issue that caused registry proxy authentication requests to be redirected to proxy.replicated.com instead of the custom hostname when one is configured.

## V2024.09.18-3

Released on September 18, 2024

### New features {#new-features-v2024-09-18-3}
* Removes the "Helm-only" release option from the releases page.

## V2024.09.18-2

Released on September 18, 2024

### Improvements {#improvements-v2024-09-18-2}
* Compatibility Matrix: Improved error handling when creating clusters for Embedded Cluster.

## V2024.09.17-1

Released on September 17, 2024

### Bug fixes {#bug-fixes-v2024-09-17-1}
* Adds a PATCH method for updating channels.

## V2024.09.17-0

Released on September 17, 2024

### Bug fixes {#bug-fixes-v2024-09-17-0}
* Fixes updating the custom domain override on channels in the Vendor Portal.

## V2024.09.13-1

Released on September 13, 2024

### New features {#new-features-v2024-09-13-1}
* Compatibility Matrix: Adds Alpha support for Embedded Cluster multinode.

## V2024.09.13-0

Released on September 13, 2024

### Bug fixes {#bug-fixes-v2024-09-13-0}
* The correct error status code is now returned when downloading an Embedded Cluster release fails.


## V2024.09.12-3

Released on September 12, 2024

### New features {#new-features-v2024-09-12-3}
* Compatibility Matrix: Adds new instance shapes for OKE (Oracle) distribution.

## V2024.09.11-2

Released on September 11, 2024

### Bug fixes {#bug-fixes-v2024-09-11-2}
* Compatibility Matrix: Fixes the "Update TTL" section of the Edit Cluster page and disallows setting a lower TTL than one that was previously configured.
* Compatibility Matrix: Fixes an issue where you could not purchase more usage credits if you had a zero credit balance.

### Improvements {#improvements-v2024-09-11-2}
* Compatibility Matrix: Improves styles of the Edit Tags modal on the Cluster History page.

## V2024.09.09-0

Released on September 9, 2024

### New features {#new-features-v2024-09-09-0}
* Adds support for setting custom passwords for the customer's Download Portal. See [Sharing Assets Through the Download Portal](/vendor/releases-share-download-portal).

## V2024.09.05-3

Released on September 5, 2024

### New features {#new-features-v2024-09-05-3}
* Compatibility Matrix: Adds support for EKS EC2 instance types m5 and c5.

## V2024.09.04-0

Released on September 4, 2024

### New features {#new-features-v2024-09-04-0}
* Comaptibility Matrix: Added capability to create ws and wss tunnels from the web UI.

## V2024.08.30-0

Released on August 30, 2024

### New features {#new-features-v2024-08-30-0}
* After uploading a support bundle, if instance insights detects a Kubernetes distribution/version combination, the distribution and version will be preloaded when creating a cluster with Compatibility Matrix.

## V2024.08.28-0

Released on August 28, 2024

### Bug fixes {#bug-fixes-v2024-08-28-0}
* Click docs link will open a new window to related documentation in the Compatbility Matrix versions available modal.

## V2024.08.23-2

Released on August 23, 2024

### New features {#new-features-v2024-08-23-2}
* Adds new `channels` column to customers csv export containing basic channels json blob.
* Adds new `customer_channels` object to customer instances csv exports containing basic channels json blob.
* Adds `channels` object to customer instances json export.

## V2024.08.20-5

Released on August 20, 2024

### New features {#new-features-v2024-08-20-5}
* Adds support for the [`dropdown`](/reference/custom-resource-config#dropdown) and [`radio`](/reference/custom-resource-config#radio) Config item types in the Config preview.

## V2024.08.20-4

Released on August 20, 2024

### Bug fixes {#bug-fixes-v2024-08-20-4}
* Fixes a bug that caused Embedded Cluster installation artifacts to not be shown in the Download Portal.

## V2024.08.19-1

Released on August 19, 2024

### New features {#new-features-v2024-08-19-1}
* Update Embedded Cluster install instructions to use custom domain when applicable.

## V2024.08.15-2

Released on August 15, 2024

### New features {#new-features-v2024-08-15-2}
* Adds a PATCH method for `/v3/customer/:customerId` path that allows updating a customer without having to resend the entire customer object.

## V2024.08.13-1

Released on August 13, 2024

### Bug fixes {#bug-fixes-v2024-08-13-1}
* The Proxy Registry now includes scope in the WWW-Authenticate auth challenge response header. This fixes support for the Registry Proxy as a Sonatype Nexus Docker proxy.

## V2024.08.12-0

Released on August 12, 2024

### Improvements {#improvements-v2024-08-12-0}
* Streamlines design of the rows on the **Customers** page hybrid view, as well as the customer info header on the **Manage Customer** and **Customer Reporting** pages.

## V2024.08.09-5

Released on August 9, 2024

### Bug fixes {#bug-fixes-v2024-08-09-5}
* Fixes an issue that could cause anonymous image pulls from proxy.replicated.com to fail to resume when interrupted.

## V2024.08.09-0

Released on August 9, 2024

### New features {#new-features-v2024-08-09-0}
* The Compatibility Matrix cluster usage endpoint now also includes channel_id, channel_sequence and version_label.

## V2024.08.06-0

Released on August 6, 2024

### Bug fixes {#bug-fixes-v2024-08-06-0}
* Fixes a bug that caused /require-2fa page to render blank.

## V2024.08.01-0

Released on August 1, 2024

### Improvements {#improvements-v2024-08-01-0}
* Updates the Embedded Cluster install instructions to include relevant flags for showing server errors if the release download fails.

## V2024.07.24-0

Released on July 24, 2024

### New features {#new-features-v2024-07-24-0}
* Adds an "Estimate cluster cost" button on the **Create a cluster** page for Compatibility Matrix.

### Bug fixes {#bug-fixes-v2024-07-24-0}
* Fixes inconsistent lint results when editing KOTS releases.

## V2024.07.23-1

Released on July 23, 2024

### New features {#new-features-v2024-07-23-1}
* Adds the `--dry-run` flag for Compatibility Matrix, which shows the estimated cost of a cluster before you create the cluster.

## V2024.07.22-2

Released on July 22, 2024

### Bug fixes {#bug-fixes-v2024-07-22-2}
* Fixes a bug where customer channels were not being updated when using the Replicated CLI.

## V2024.07.22-0

Released on July 22, 2024

### Improvements {#improvements-v2024-07-22-0}
* Improves responsive styles on the Compatibility Matrix **Create Cluster** page and on the **Troubleshoot** page.

## V2024.07.19-4

Released on July 19, 2024

### New features {#new-features-v2024-07-19-4}
* Adds Compatibility Matrix support for port expose using websockets.

## V2024.07.19-3

Released on July 19, 2024

### New features {#new-features-v2024-07-19-3}
* Enables the "Buy $500 additional credits" button on the **Compatibility Matrix** page for any vendor with a valid contract.

## V2024.07.19-0

Released on July 19, 2024

### New features {#new-features-v2024-07-19-0}
* Adds Compatibility Matrix support for ARM based nodes in Oracle OKE.

## V2024.07.15-0

Released on July 15, 2024

### New features {#new-features-v2024-07-15-0}
* Adds a dropdown to select a specific release in the Embedded Cluster installation instructions dialog.

## V2024.07.09-0

Released on July 9, 2024

### Improvements {#improvements-v2024-07-09-0}
* UI improvements for Embedded Cluster installation instructions.

## V2024.07.08-0

Released on July 8, 2024

### Bug fixes {#bug-fixes-v2024-07-08-0}
* Fixed Oracle Compatibility Matrix Pricing. Pricing is now following Oracle's cost estimator.

## V2024.06.26-4

Released on June 26, 2024

### New features {#new-features-v2024-06-26-4}
* Adds a new "Upcoming license expiration" section to the Dashboard page.

## V2024.06.25-1

Released on June 25, 2024

### Bug fixes {#bug-fixes-v2024-06-25-1}
* Use the correct Embedded Cluster icon on the customer page.
* Release API now returns a 400 with a more descriptive error message when a release includes duplicate chart names.

## V2024.06.24-1

Released on June 24, 2024

### Bug fixes {#bug-fixes-v2024-06-24-1}
* Replicated proxy registry no longer requires access to proxy-auth.replicated.com.

## V2024.06.24-0

Released on June 24, 2024

### Improvements {#improvements-v2024-06-24-0}
* Support form product list renames **Troubleshoot** to **Support bundles and preflights**.

## V2024.06.21-2

Released on June 21, 2024

### New features {#new-features-v2024-06-21-2}
* Adds the ability to pull public images through the proxy registry without credentials using the prefix `proxy.replicated.com/anon`. For example `docker pull proxy.replicated.com/anon/docker.io/library/mysql:latest`.

## V2024.06.17-1

Released on June 17, 2024

### New features {#new-features-v2024-06-17-1}
* Replicated SDK support bundles details are now visible in Troubleshoot.

## V2024.06.13-0

Released on June 13, 2024

### New features {#new-features-v2024-06-13-0}
* Adds a direct link to the **License Fields** page from the **Manage Customer** and **Create New Customer** pages if the user has no custom license fields configured under the "Custom fields" section.

## V2024.06.12-0

Released on June 12, 2024

### Improvements {#improvements-v2024-06-12-0}
* Improves mobile styles on the table views on the **Customers** and **Channels** pages, as well as some mobile styles on the **Releases** page.

## V2024.05.30-7

Released on May 30, 2024

### Bug fixes {#bug-fixes-v2024-05-30-7}
* Fixes incorrectly displayed "No records to display" message, which appeared on the **Cluster History** page while loading data.

## V2024.05.30-5

Released on May 30, 2024

### New features {#new-features-v2024-05-30-5}
* Adds Sonatype Nexus Repository to the list of providers on the **Images** page.
* Adds support for linking and proxying images from anonymous registries.

## V2024.05.28-3

Released on May 28, 2024

### New features {#new-features-v2024-05-28-3}
* Add support for Oracle OKE 1.29.

### Bug fixes {#bug-fixes-v2024-05-28-3}
* Fix Compatibility Matrix available credits rounding.

## V2024.05.28-0

Released on May 28, 2024

### Bug fixes {#bug-fixes-v2024-05-28-0}
* Users can create GitHub support tickets with large support bundle analysis results.

## V2024.05.24-6

Released on May 24, 2024

### New features {#new-features-v2024-05-24-6}
* Added support for Sonatype Nexus registry.

## V2024.05.24-2

Released on May 24, 2024

### Bug fixes {#bug-fixes-v2024-05-24-2}
* Fixes a bug that caused version string for Replicated SDK chart have an invalid "v" prefix.

## V2024.05.23-2

Released on May 23, 2024

### Bug fixes {#bug-fixes-v2024-05-23-2}
* Adds validation to compatibility matrix object-store add-on bucket prefix input.

## V2024.05.21-1

Released on May 21, 2024

### New features {#new-features-v2024-05-21-1}
* Adds API support for Oracle Cloud Infrastructure Container Engine for Kubernetes (OKE) to compatibility matrix.

### Bug fixes {#bug-fixes-v2024-05-21-1}
* Fixes a bug where users could not restore password policies to default.
* Disables the edit and archive channel options and displays helpful hover text on the **Channels** page table view when the user does not have permission to edit channels.
* Fixes a bug that caused "airgap:true" or "airgap:false" customer searches to fail with error 500.

## V2024.05.21-0

Released on May 21, 2024

### New features {#new-features-v2024-05-21-0}
* Compatibility matrix automatically sends an email notification to team admins when a team is low on credits.

## V2024.05.20-1

Released on May 20, 2024

### New features {#new-features-v2024-05-20-1}
* Adds support for IP dual-stack Kind clusters to compatibility matrix.

## V2024.05.16-3

Released on May 16, 2024

### Bug fixes {#bug-fixes-v2024-05-16-3}
* Fixes an issue that would cause embedded cluster installs to fail with error 404 when downloading public files.

## V2024.05.14-2

Released on May 14, 2024

### New features {#new-features-v2024-05-14-2}
* Adds Beta support for collecting telemetry from instances running in air gap environments with no outbound internet access. For more information, see [Collecting Telemetry for Air Gap Instances](/vendor/telemetry-air-gap).

### Improvements {#improvements-v2024-05-14-2}
* Allows installations with the Helm CLI to upload a support bundle on the **Customer Reporting** page.
* Improves mobile responsiveness of the sign up and login flow in the vendor portal.

## V2024.05.14-1

Released on May 14, 2024

### Bug fixes {#bug-fixes-v2024-05-14-1}
* Fixes a bug that would cause downloaded licenses to not include custom hostname in the `endpoint` field.

## V2024.05.10-1

Released on May 10, 2024

### New features {#new-features-v2024-05-10-1}
* Adds support for creating compatibility matrix ports with wildcard domains and TLS certificates.

## V2024.05.10-0

Released on May 10, 2024

### Improvements {#improvements-v2024-05-10-0}
* Moves release information for the bundle under "Versions Behind" on the **Support Bundle Analysis** page.

### Bug fixes {#bug-fixes-v2024-05-10-0}
* Fixes a bug where product options are not updated correctly when changing installation type in the create a support issue modal.

## V2024.05.08-0

Released on May 8, 2024

### New features {#new-features-v2024-05-08-0}
* Adds "Not Recommended" label to the "GitOps Enabled" option on the **Manage Customer** and **Create New Customer** pages.
* Improves Airgap Bundle Contents modal size for long image names.
* Shows the Replicated domain next to the headers on the **Custom Domains** page.

### Bug fixes {#bug-fixes-v2024-05-08-0}
* Remove native sorting on Customers and Instances table.

## V2024.05.06-2

Released on May 6, 2024

### Bug fixes {#bug-fixes-v2024-05-06-2}
* Adds validation when creating and deleting license fields.

## V2024.05.06-1

Released on May 6, 2024

### New features {#new-features-v2024-05-06-1}
* Adds additional bundle validation when uploading a support bundle for air gap telemetry (alpha feature).

## V2024.05.03-1

Released on May 3, 2024

### Bug fixes {#bug-fixes-v2024-05-03-1}
* Fixes an issue that caused compatibility matrix addons to stay in a pending state for multi-node clusters.

## V2024.05.01-2

Released on May 1, 2024

### New features {#new-features-v2024-05-01-2}
* Adds support for creating RKE2 clusters with compatibility matrix using the vendor portal UI.

## V2024.04.29-0

Released on April 29, 2024

### New features {#new-features-v2024-04-29-0}
* Adds support for creating RKE2 clusters with compatibility matrix using the Vendor API v3.

## V2024.04.26-5

Released on April 26, 2024

### Bug fixes {#bug-fixes-v2024-04-26-5}
* Fixes Embedded Cluster support on the compatibility matrix create cluster page.

## V2024.04.26-3

Released on April 26, 2024

### Bug fixes {#bug-fixes-v2024-04-26-3}
* Displays error when creating an embedded cluster with the compatibility matrix and the `--version` flag is a non-numeric string.

## V2024.04.26-1

Released on April 26, 2024

### Bug fixes {#bug-fixes-v2024-04-26-1}
* Only users with the `team/support-issues/write` RBAC policy can submit support tickets on the **Support Bundle Analysis** page.

## V2024.04.25-0

Released on April 25, 2024

### Bug fixes {#bug-fixes-v2024-04-25-0}
* Users can sort customers by the date they were created on the **Customers** page.

## V2024.04.23-1

Released on April 23, 2024

### Bug fixes {#bug-fixes-v2024-04-23-1}
* When a user selects a customer-supplied Kubernetes cluster in the support form, the end of life (EOL) alert about the deprecated Docker and Weave kURL add-ons will not apply for the latest channel kURL installer.

## V2024.04.22-1

Released on April 22, 2024

### Bug fixes {#bug-fixes-v2024-04-22-1}
* Fixes a bug with the 'Reset' filters button on the **Customers** page.

## V2024.04.18-2

Released on April 18, 2024

### Bug fixes {#bug-fixes-v2024-04-18-2}
* Fixes styling on the 'Reset password' modal and 'Trial expired' modal on the **Login** page.
* Fixes a stray '0' rendering under the "Latest Release" sections on the **Channels** page for Builders Plan users.


## V2024.04.16-1

Released on April 16, 2024

### New features {#new-features-v2024-04-16-1}
* Adds support for Postgres as an addon for EKS clusters in compatibility matrix.

## V2024.04.12-5

Released on April 12, 2024

### New features {#new-features-v2024-04-12-5}
* Adds the ability to expose NodePorts on VM clusters in compatibility matrix.
* Adds the ability to attach new S3 buckets to EKS clusters in compatibility matrix.

## V2024.04.11-2

Released on April 11, 2024

### Bug fixes {#bug-fixes-v2024-04-11-2}
* Eliminates excessive page reloads on the **Support Bundle Analysis** page that would cause users to lose their place.

## V2024.04.11-1

Released on April 11, 2024

### Bug fixes {#bug-fixes-v2024-04-11-1}
* Fix selected default instance type on Compatibility Matrix.

## V2024.04.11-0

Released on April 11, 2024

### Bug fixes {#bug-fixes-v2024-04-11-0}
* Fixes an issue that prevented add-ons from multi-node compatibility matrix clusters from working properly.

## V2024.04.10-0

Released on April 10, 2024

### New features {#new-features-v2024-04-10-0}
* Allows sev 1 and 2 support issues to be submitted for the Replicated host service, including the compatibility matrix and vendor portal.

### Improvements {#improvements-v2024-04-10-0}
* Highlights required fields that are not filled on the support issue form on the **Support** page.

## V2024.04.09-2

Released on April 9, 2024

### New features {#new-features-v2024-04-09-2}
* Adds advanced cluster creation form for compatibility matrix.

## V2024.04.04-0

Released on April 4, 2024

### New features {#new-features-v2024-04-04-0}
* Adds channel sequence and updates row styles on the **Release History** page.

## V2024.04.02-2

Released on April 2, 2024

### Bug fixes {#bug-fixes-v2024-04-02-2}
* Fixes an issue that caused collisions in kubeconfig context naming when using the `replicated cluster kubeconfig` command resulting in contexts being overwritten.

## V2024.04.01-3

Released on April 1, 2024

### New features {#new-features-v2024-04-01-3}
* Makes the granular resource status view generally available (GA). For more information, see [Instance Details](/vendor/instance-insights-details#current-state).

## V2024.03.27-3

Released on March 27, 2024

### Improvements {#improvements-v2024-03-27-3}
* Moves the **Audit Log** page to be nested under the **Team** section. Shows a message to the user if they visit the **Audit Log** from the account dropdown in the top right, and informs them that the **Audit Log** will be permanently moving to the **Team** section in the near future.

## V2024.03.27-1

Released on March 27, 2024

### New features {#new-features-v2024-03-27-1}
* Allows user to attach both existing support bundles and upload new bundles on the support request form on the **Support** page.
* Displays the latest release in the channel at time of bundle collection and the release sequence that was installed at time of bundle collection on **Support Bundle Analysis** pages.

## V2024.03.27-0

Released on March 27, 2024

### Bug fixes {#bug-fixes-v2024-03-27-0}
* Shows certificate errors on the **Custom Domains** page if certificates cannot be renewed.

## V2024.03.26-5

Released on March 26, 2024

### New features {#new-features-v2024-03-26-5}
* Compatibility matrix supports Standard_DS and GPU based instance types for AKS clusters.

### Improvements {#improvements-v2024-03-26-5}
* Removes the "Download license" and "Install Instructions" buttons from the **Instance Details** page, as they are not relevant on that page.

## V2024.03.26-1

Released on March 26, 2024

### Improvements {#improvements-v2024-03-26-1}
* Changes the **Instances** option in the **Download CSV** dropdown on the **Customers** page to **Customers + Instances** to better communicate that it is a superset that contains both customers *and* instances.

## V2024.03.25-0

Released on March 25, 2024

### New features {#new-features-v2024-03-25-0}
* Adds a **View bundle contents** link on airgap bundles that have a warning status on the vendor portal **Release History** page.

## V2024.03.22-1

Released on March 22, 2024

### Improvements {#improvements-v2024-03-22-1}
* Hides the "View bundle contents" link on the **Release History** page if an airgap bundle contains no images. To view image lists, rebuild your bundle.

## V2024.03.21-8

Released on March 21, 2024

### Bug fixes {#bug-fixes-v2024-03-21-8}
* Fixes an issue where online embedded cluster downloads failed if airgap download was not enabled for the customer / license.

## V2024.03.21-5

Released on March 21, 2024

### New features {#new-features-v2024-03-21-5}
* Adds the ability to view more granular app status updates in the Instance Activity section on the **Instance Details** page via a tooltip. To get access to this feature, log in to your vendor portal account, select Support > Request a feature, and submit a feature request for "granular app status view".
* Adds a **View bundle contents** link on the **Release History** page to view a list of images in a given airgap bundle.

    :::note
    This link appears only for releases built or rebuilt after this implementation.
    ::: 

## V2024.03.21-3

Released on March 21, 2024

### Bug fixes {#bug-fixes-v2024-03-21-3}
* Fixes pagination on the compatibility matrix **Cluster History** page.

## V2024.03.21-1

Released on March 21, 2024

### Bug fixes {#bug-fixes-v2024-03-21-1}
* Fixes a bug that could cause the **Channels** page table view to fail to load.

## V2024.03.21-0

Released on March 21, 2024

### Bug fixes {#bug-fixes-v2024-03-21-0}
* Fixes a bug that could cause the compatibility matrix **Cluster History** page to fail to load.

## V2024.03.20-0

Released on March 20, 2024

### New features {#new-features-v2024-03-20-0}
* Adds new cluster addon API.

### Bug fixes {#bug-fixes-v2024-03-20-0}
* Fixes a bug where users with a "proton.me" email domain could enable auto-join for their team.

## V2024.03.18-1

Released on March 18, 2024

### Bug fixes {#bug-fixes-v2024-03-18-1}
* Adds a **Helm CLI** option to the **Install Commands** modal on the **Release History** page.
* Fixes an issue that could cause a draft KOTS release to not contain KOTS specs by default.

## V2024.03.15-2

Released on March 15, 2024

### Bug fixes {#bug-fixes-v2024-03-15-2}
* Fixes a styling bug in the granular app status tooltip.

## V2024.03.14-2

Released on March 14, 2024

### Bug fixes {#bug-fixes-v2024-03-14-2}
* Corrects the `helm package` command provided in the **Add the Replicated SDK to your Helm Chart** dialog.

## V2024.03.14-1

Released on March 14, 2024

### New features {#new-features-v2024-03-14-1}
* Adds the ability to view a more granular app status via a tooltip on the **Instance Details** page. To get access to this feature, log in to your vendor portal account, select **Support > Request a feature**, and submit a feature request for "granular app status view".

    :::note
    Due to a backend API fix, if the application's status informers are templatized, there might be formatting issues until another app release is promoted.
    :::

## V2024.03.14-0

Released on March 14, 2024

### Improvements {#improvements-v2024-03-14-0}
* Returns a friendly error message when attempting to download an embedded cluster release with an unknown version.

## V2024.03.13-0

Released on March 13, 2024

### New features {#new-features-v2024-03-13-0}
* Adds the ability to search customers by their email address. For more information, see [Filter and Search Customers](/vendor/releases-creating-customer#filter-and-search-customers) in _Creating and Managing Customers_.

## V2024.03.12-1

Released on March 12, 2024

### Improvements {#improvements-v2024-03-12-1}
* Makes the **Gitops Enabled** entitlement false by default when creating a customer. Also updates the description of the **Gitops Enabled** entitlement.

## V2024.03.11-0

Released on March 11, 2024

### Bug fixes {#bug-fixes-v2024-03-11-0}
* Fixes a bug that could result in a bad URL when downloading an airgap bundle for Replicated kURL from the download portal.

## V2024.03.08-3

Released on March 8, 2024

### Bug fixes {#bug-fixes-v2024-03-08-3}
* Fixes a bug in the vendor portal UI related to allowing license download when a channel does not have a release.

## V2024.03.08-2

Released on March 8, 2024

### New features {#new-features-v2024-03-08-2}
* Adds support for E2 family and GPU Tesla T4 on GKE clusters created with the compatibility matrix.

## V2024.03.07-5

Released on March 7, 2024

### Bug fixes {#bug-fixes-v2024-03-07-5}
* Fixes a bug that caused "An unknown actor performed the action" message to be shown in the Audit Log.

## V2024.03.07-0

Released on March 7, 2024

### New features {#new-features-v2024-03-07-0}
* Adds the Replicated embedded cluster (Beta) distribution to the compatibility matrix. For more information, see [Using Embedded Cluster](/embedded-cluster/v3/embedded-overview).

## V2024.03.06-3

Released on March 6, 2024

### New features {#new-features-v2024-03-06-3}
* Adds node autoscaling for EKS, GKE and AKS clusters created with the compatibility matrix.

## V2024.02.29-3

Released on February 29, 2024

### New features {#new-features-v2024-02-29-3}
* Adds support for nodegroups to compatibility matrix clusters that use VM-based Kubernetes distributions and support multinode.

## V2024.02.29-0

Released on February 29, 2024

### New features {#new-features-v2024-02-29-0}
* Enables the Embedded Cluster option on the customer license page. For more information, see [Using Embedded Cluster](/embedded-cluster/v3/embedded-overview).


## V2024.02.27-1

Released on February 27, 2024

### New features {#new-features-v2024-02-27-1}
* Adds ARM support for Compatibility Matrix GKE clusters.

## V2024.02.26-0

Released on February 26, 2024

### New features {#new-features-v2024-02-26-0}
* v3 API for `/customer_instances` endpoint supports filtering with the `customerIds=".."` query parameter.

## V2024.02.23-2

Released on February 23, 2024

### New features {#new-features-v2024.02.23-2}
* Adds the ability to pin a license to a specific release sequence. To get access to this feature, log in to your vendor portal account. Select Support > Request a feature, and submit a feature request for "license release pinning".

## V2024.02.21-1

Released on February 21, 2024

### New features {#new-features-v2024-02-21-1}
* Adds the EKS g4dn instance types to Compatibility Matrix.
* Adds the AKS Standard_D2ps_v5 and higher instance types to Compatibility Matrix.
* Labels and comments on support cases with End of Life (EOL) addons in kURL installer specs embedded in application releases.

## V2024.02.21-0

Released on February 21, 2024

### New features {#new-features-v2024-02-21-0}
* Adds release info to the **Support bundle analysis** page.

## V2024.02.19-0

Released on February 19, 2024

### New features {#new-features-v2024-02-19-0}
* Adds support for Node Groups on the **Cluster History** page.

## V2024.02.14-0

Released on February 14, 2024

### New features {#new-features-v2024-02-14-0}
* Adds ability to add a Custom ID to a Customer through the vendor portal.
* Shows Custom ID and License ID on the Customers and Instances table views on the **Customers** page.

## V2024.02.13-3

Released on February 13, 2024

### New features {#new-features-v2024-02-13-3}
* Adds support for creating multiple nodegroups in compatibility matrix EKS clusters.

## V2024.02.09-3

Released on February 9, 2024

### New features {#new-features-v2024-02-09-3}
* Adds support for Google Artifact Registry.

### Improvements {#improvements-v2024-02-09-3}
* Adds pagination to the list of customer instances on the customer details page.

### Bug fixes {#bug-fixes-v2024-02-09-3}
* pageSize and offset properties are no longer required for the `/v3/customers/search` Vendor API endpoint.  API consumers must provide at least one inclusion criteria for a valid customer search.

## V2024.02.08-2

Released on February 8, 2024

### Bug fixes {#bug-fixes-v2024-02-08-2}
* Replaces GMT timezone value with UTC label.

## V2024.02.08-1

Released on February 8, 2024

### New features {#new-features-v2024-02-08-1}
* Updates the pricing for compatibiliy matrix clusters that use Amazon Elastic Kubernetes Service (EKS) versions with extended support. For more information, see [Compatibility Matrix Platform Pricing](https://www.replicated.com/matrix/pricing) on the Replicated website.

## V2024.02.07-7

Released on February 7, 2024

### Bug fixes {#bug-fixes-v2024-02-07-7}
* Custom Metrics chart tooltip displays two digits for the minutes field. Also adds GMT TZ for clarity.

## V2024.02.05-1

Released on February 5, 2024

### New features {#new-features-v2024-02-05-1}
* Adds status indicator to Customer rows on the **Customers** page Hybrid view.
* Adds entitlement badges to Customer rows on the **Customers** page Hybrid view.

## V2024.02.05-0

Released on February 5, 2024

### New features {#new-features-v2024-02-05-0}
* Label and comment on support cases with End Of Life (EOL) addons in Installer specs pinned to channels.

## V2024.02.01-4

Released on February 1, 2024

### Improvements {#improvements-v2024-02-01-4}
* Improves the display of large quantities of Custom Metrics on the **Instance Reporting** page.

## V2024.01.29-0

Released on January 29, 2024

### Improvements {#improvements-v2024-01-29-0}
* Adds link to documentation for updating team member email addresses.

## V2024.01.26-3

Released on January 26, 2024

### Bug fixes {#bug-fixes-v2024-01-26-3}
* Display accurate active instance count on the **Customers** page.

## V2024.01.25-4

Released on January 25, 2024

### New features {#new-features-v2024-01-25-4}
* Adds ability to filter customers by channel version on the **Customers** page.
* Adds links to filter customers by adopted version from the **Channels** page.

## V2024.01.25-0

Released on January 25, 2024

### Improvements {#improvements-v2024-01-25-0}
* Adds more helpful messaging on the **Support Bundle Analysis** page if your bundle does not contain an instance ID.

## V2024.01.23-1

Released on January 23, 2024

### Improvements {#improvements-v2024-01-23-1}
* Application release information is extracted from an attached support bundle and displayed in the Github support case for better reference.

## V2024.01.19-1

Released on January 19, 2024

### Bug fixes {#bug-fixes-v2024-01-19-1}
* Adds the ability to scroll on the **License Fields** page.


## V2024.01.18-3

Released on January 18, 2024

### Improvements {#improvements-v2024-01-18-3}
* Displays air gap build status on the **Channels** page.

## V2024.01.18-2

Released on January 18, 2024

### Bug fixes {#bug-fixes-v2024-01-18-2}
* Instances CSV export shows relevant `.airgap` bundle downloaded timestamp, channel_id, and channel_sequence data.

## V2024.01.17-1

Released on January 17, 2024

### New features {#new-features-v2024-01-17-1}
* Adds support to the compatibility matrix for running Openshift clusters with multiple nodes.

## V2024.01.11-1

Released on January 11, 2024

### Bug fixes {#bug-fixes-v2024-01-11-1}
* Fixes bug in the **Customers** page search feature, where it would not display the ‘not found’ state if no results were found.

## V2024.01.10-2

Released on January 10, 2024

### Bug fixes {#bug-fixes-v2024-01-10-2}
* Adds an error state for the **Support Bundle Analysis** page if there is an invalid bundle slug in the URL.

## V2024.01.10-1

Released on January 10, 2024

### Improvements {#improvements-v2024-01-10-1}
* Adds pagination to the **Kubernetes Installers* page.

## V2024.01.10-0

Released on January 10, 2024

### Improvements {#improvements-v2024-01-10-0}
* Improve refetching on **Customers** page.

## V2024.01.09-4

Released on January 9, 2024

### Bug fixes {#bug-fixes-v2024-01-09-4}
* Fixes the install links on the **Channels** page for Native applications.

## V2024.01.09-3

Released on January 9, 2024

### Improvements {#improvements-v2024-01-09-3}
* Adds pagination for the **Customers** page table view.

## V2024.01.08-6

Released on January 8, 2024

### Bug fixes {#bug-fixes-v2024-01-08-6}
* Fixes back button behavior when navigating to the **Customers** page from a link on the **Channels** page.

## V2024.01.08-5

Released on January 8, 2024

### Improvements {#improvements-v2024-01-08-5}
* Adds an 'Add support bundle' button the the **Customer Support Bundles** page.
* Adds an error state when user visits an invalid release.
* Simplifies the search design on the **Troubleshoot** pages.
* Adds an empty state when there are no search results on the **Troubleshoot** pages.
* Persists the search query and shows correct results when switching between the application-level **Troubleshoot** page and the top-level **Troubleshoot** page.

### Bug fixes {#bug-fixes-v2024-01-08-5}
* Fixes bug where the search box would disappear on the top-level **Troubleshoot** page if the query returned no results.

## V2024.01.08-1

Released on January 8, 2024

### New features {#new-features-v2024-01-08-1}
* Adds both TTL and Duration to the **Cluster History** page.
* Fixes sort by TTL and sort by duration to work with paginated results.
* Adds filter by Kubernetes distribution to the **Cluster History** page.
* Adds filter by Cost to the **Cluster History** page.
* Adds filter by Node Count to the **Cluster History** page.

## V2024.01.08-0

Released on January 8, 2024

### Bug fixes {#bug-fixes-v2024-01-08-0}
* Fixes a bug where the support bundle and customer name would not be prefilled on the support request form if you navigated there from one of the "Submit support ticket" links on the **Troubleshoot** or **Dashboard** pages.

## V2024.01.04-2

Released on January 4, 2024

### Improvements {#improvements-v2024-01-04-2}
* Adds ability to edit instance name on the **Customers** page.

### Bug fixes {#bug-fixes-v2024-01-04-2}
* Shows an error state when you visit a customer page with an invalid app slug or customer ID in the URL.

## V2024.01.03-3

Released on January 3, 2024

### Improvements {#improvements-v2024-01-03-3}
* Improves the wording and styling of the Adoption Rate section of the channels on the **Channels** page.

### Bug fixes {#bug-fixes-v2024-01-03-3}
* Fixes the filtering for the active/inactive customer links on the **Channels** page.

## V2024.01.03-2

Released on January 3, 2024

### Improvements {#improvements-v2024-01-03-2}
* Includes instance name on the **Support Bundle Analysis** page.

## V2024.01.03-0

Released on January 3, 2024

### Improvements {#improvements-v2024-01-03-0}
* Displays instance tags in Instance table view.

## V2024.01.02-0

Released on January 2, 2024

### Improvements {#improvements-v2024-01-02-0}
* Displays instance name on the **Customers** page hybrid view.

## V2023.12.30-0

Released on December 30, 2023

### Bug fixes {#bug-fixes-v2023-12-30-0}
* Fixes an issue where the instance name failed to render after creating an instance tag with the key "name.".

## V2023.12.29-5

Released on December 29, 2023

### New features {#new-features-v2023-12-29-5}
* Adds the ability to add a custom name to a given instance along with other vendor-defined instance tags. 

## V2023.12.28-0

Released on December 28, 2023

### Bug fixes {#bug-fixes-v2023-12-28-0}
* Removes references to the deprecated support@replicated.com email address.

## V2023.12.27-1

Released on December 27, 2023

### New features {#new-features-v2023-12-27-1}
* Adds additional bundle and instance metadata to the **Support Bundle Analysis** page.

## V2023.12.21-3

Released on December 21, 2023

### Bug fixes {#bug-fixes-v2023-12-21-3}
* Fixes incorrect link for releases and customers created by Service Accounts.

## V2023.12.20-1

Released on December 20, 2023

### Bug fixes {#bug-fixes-v2023-12-20-1}
* Improves error messaging for the **Instance Details** page when there is an invalid app slug, customer ID, or instance ID in the URL.
* Fixes installation failures for applications with Helm charts that contain empty files.

## V2023.12.19-3

Released on December 19, 2023

### Bug fixes {#bug-fixes-v2023-12-19-3}
* Allows user to press 'Enter' to submit when logging in to the download portal.

## V2023.12.19-2

Released on December 19, 2023

### Bug fixes {#bug-fixes-v2023-12-19-2}
* Fixes scrolling on **Kubernetes Installers** teaser page.

## V2023.12.19-1

Released on December 19, 2023

### Improvements {#improvements-v2023-12-19-1}
* Redesigns the **Customers** page search to make it more streamlined.

## V2023.12.19-0

Released on December 19, 2023

### New features {#new-features-v2023-12-19-0}
* Release Embedded Cluster v1.28.4+ec.5 replacing v1.28.4+ec.4.
* Shows max disk size on create cluster form (CMX) based on entitlement value.

### Bug fixes {#bug-fixes-v2023-12-19-0}
* Disables create cluster button when loading team entitlement.

## V2023.12.18-0

Released on December 18, 2023

### New features {#new-features-v2023-12-18-0}
* Adds ability to extend cluster Time to Live (TTL) after creation with the compatibility matrix.

### Improvements {#improvements-v2023-12-18-0}
* Adds Embedded Cluster `v1.28.4+ec.4` as the default version.
* Removes the 'NEW' badge from the Instances CSV download.

## V2023.12.14-4

Released on December 14, 2023

### Improvements {#improvements-v2023-12-14-4}
* Persists inputs on the **Compatibility Matrix > Create Cluster** dialog when there is an error.

## V2023.12.14-3

Released on December 14, 2023

### Improvements {#improvements-v2023-12-14-3}
* Displays maintenance notifications per distro in create cluster form.
* Adds ability to select the date time range filter in **Cluster History** page. Cluster stats can be filtered by `start-time` and `end-time`.

## V2023.12.14-0

Released on December 14, 2023

### Bug fixes {#bug-fixes-v2023-12-14-0}
* Fixes the default product options on the support request form. These will be generated based on enabled entitlements.

## V2023.12.13-1

Released on December 13, 2023

### Improvements {#improvement-v2023-12-13-1}
* Uses `sortColumn=tag` and `tag-sort-key` to sort clusters on the values for a tag key.

### Bug fixes {#bug-fixes-v2023-12-13-1}
* Shows error message when updating Compatibility Matrix quotas to the same value or less than the current value.

## V2023.12.13-0

Released on December 13, 2023

### Improvements {#improvements-v2023-12-13-0}
* Adds "Created By" and "Updated By" columns to the Customers and Instances table views.

## V2023.12.11-3

Released on December 11, 2023

### Improvements {#improvements-v2023-12-11-3}
* Adds "Last Airgap Download Version" and "Last Airgap Download Date" columns to the Customers and Instances table views.

### Bug fixes {#bug-fixes-v2023-12-11-3}
* Fixes issues with customer instances CSV row repetition.

## V2023.12.11-2

Released on December 11, 2023

### Improvements {#improvements-v2023-12-11-2}
* Improves usability of the Download Portal by providing descriptions, better button names, and improved styles.
* Improves messaging when RBAC prevents requesting more credits in CMX.

### Bug fixes {#bug-fixes-v2023-12-11-2}
* Fixes version label on customer instances table.

## V2023.12.11-1

Released on December 11, 2023

### Improvements {#improvements-v2023-12-11-1}
* Shows the release version that was most recently downloaded from the Download Portal on the **Customer Reporting** page.

## V2023.12.11-0

Released on December 11, 2023

### Improvements {#improvements-v2023-12-11-0}
* Re-orders the support request form to ensure that the customer (or "no customer") is selected prior to the selection of the product area, and auto fill the form smartly.

## V2023.12.08-4

Released on December 8, 2023

### Bug fixes {#bug-fixes-v2023-12-08-4}
* Persists column visibility on Compatibility Matrix cluster history.

## V2023.12.08-1

Released on December 8, 2023

### Bug fixes {#bug-fixes-v2023-12-08-1}
* Fixes bug where the selected file in the editor would be reset after saving changes to a KOTS release.

## V2023.12.08-0

Released on December 8, 2023

### Improvements {#improvements-v2023-12-08-0}
* Adds ability to upload multiple support bundles when opening a support issue on the **Troubleshoot** or **Support** pages.

## V2023.12.07-2

Released on December 7, 2023

### Improvements {#improvements-v2023-12-07-2}
* Adds ability to specify tags at cluster creation with the compatibility matrix.

## V2023.12.07-1

Released on December 7, 2023

### Bug fixes {#bug-fixes-v2023-12-07-1}
* Fixes a bug that prompts the user about unsaved changes when clicking "Create release" on the Draft Release page.

## V2023.12.06-2

Released on December 6, 2023

### Improvements {#improvements-v2023-12-06-2}
* Shows 'Created by' and 'Last modified by' information on the **Customers**, **Reporting**, and **Customer details** pages.

## V2023.12.06-0

Released on December 6, 2023

### Bug fixes {#bug-fixes-v2023-12-06-0}
* Fixes a bug that could occur when generating the embedded cluster binary for channels where semantic versioning was not enabled.
* Fixes bug in the **Channel Settings** modal where the user could not return custom domains to the Replicated default.

## V2023.12.05-1

Released on December 5, 2023

### Improvements {#improvements-v2023-12-05-1}
* Shows 'Created by' and 'Last modified by' on the **Releases**, **View Release**, **Edit Release**, and **Release History** pages.

## V2023.12.04-4

Released on December 4, 2023

### Bug fixes {#bug-fixes-v2023-12-04-4}
* Fixes the **Copy download URL** button for airgap builds on the **Release History** page in Safari.

## V2023.12.04-3

Released on December 4, 2023

### Improvements {#improvements-v2023-12-04-3}
* Adds the ability to update a test cluster TTL.

## V2023.12.04-1

Released on December 4, 2023

### New features {#new-features-v2023-12-04-1}
* Adds the "installer support enabled" license option to the customer create and manage pages. This option is only visibile to vendors with the associated entitlement enabled. 

## V2023.12.01-4

Released on December 1, 2023

### Improvements {#improvements-v2023-12-01-4}
* Unifies the Customers page search, sort, and filter results across all tabs.

## V2023.11.29-3

Released on November 29, 2023

### Improvements {#improvements-v2023-11-29-3}
* Adds the ability to subscribe to custom metrics notifications.
* Splits notifications for "All" events into "App Status" and "System Events".

## V2023.11.29-2

Released on November 29, 2023

### New features {#new-features-v2023-11-29-2}
* Adds Custom Metrics timeseries graphing on the Instance Details page.

## V2023.11.29-0

Released on November 29, 2023

### Improvements {#improvements-v2023-11-29-0}
* Adds support for opening a new tab on right click in the Application drop down.

### Bug fixes {#bug-fixes-v2023-11-29-0}
* Fixes an issue that could cause the user to not be able to upload support bundles on the Instance Insights page.

## V2023.11.28-1

Released on November 28, 2023

### Bug fixes {#bug-fixes-v2023-11-28-1}
* Aligns Helm icon with helm chart in release editor.

## V2023.11.28-0

Released on November 28, 2023

### Bug fixes {#bug-fixes-v2023-11-28-0}
* Fixes an issue that caused linter results to not be displayed when opening a KOTS release for editing.
* Fixes loading state on the Customers table view.

## V2023.11.27-1

Released on November 27, 2023

### Bug fixes {#bug-fixes-v2023-11-27-1}
* Fixes a bug with automatic air gap builds in the Channel Settings modal, where it would show false even if automatic air gap builds were enabled.

## V2023.11.23-0

Released on November 23, 2023

### New features {#new-features-v2023-11-23-0}
* Supports multi-node kURL clusters up to 10 nodes with the compatibility matrix.

## V2023.11.22-1

Released on November 22, 2023

### Bug fixes {#bug-fixes-v2023-11-22-1}
* Fixes an issue where the compatibility matrix kURL version displayed in the `create cluster` command was incorrect.

## V2023.11.20-2

Released on November 20, 2023

### Improvements {#improvements-v2023-11-20-2}
* Hides inactive instances from the Instances table view by default. Add checkbox to show inactive instances in table.

## V2023.11.17-2

Released on November 17, 2023

### Improvements {#improvements-v2023-11-17-2}
* Hides the 'NEW' badge on the Instances CSV download after it has been clicked.

## V2023.11.15-0

Released on November 15, 2023

### Improvements {#improvements-v2023-11-15-0}
* Saves Channels ordering, sorting, and hidden columns table settings when the user updates them.
* Standardize tooltips on Dashboard, Customers, and Channels pages.
* Disallow adding a .zip file when uploading a bundle in the support request form.

### Bug fixes {#bug-fixes-v2023-11-15-0}
* Fixes button alignment in empty state on the **Releases** page when the KOTS installer is not enabled.

## V2023.11.13-0

Released on November 13, 2023

### Improvements {#improvements-v2023-11-13-0}
* Standardizes button styles on the Compatibility Matrix pages.

## V2023.11.10-1

Released on November 10, 2023

### Improvements {#improvements-v2023-11-10-1}
* Updates button styles on Troubleshoot, License Fields, Images, Kubernetes Installers, and Custom Domains.
* Standardizes button styles on Team and Account Settings pages.

## V2023.11.10-0

Released on November 10, 2023

### Improvements {#improvements-v2023-11-10-0}
* Adds the ability to save table settings (column order, column visibility, sort by, page size) on Customer and Instances table.
* Standardizes button styles on Releases, Channels, and Customers pages.

### Bug fixes {#bug-fixes-v2023-11-10-0}
* Show promoted channel(s) when viewing a KOTS release.

## V2023.11.06-1

Released on November 6, 2023

### Improvements {#improvements-v2023-11-06-1}
* Improves the way large amounts of custom metrics display on the Instance Details page, in both the Filters dropdown and the Custom Metrics section on the left.

## V2023.11.03-2

Released on November 3, 2023

### Improvements {#improvements-v2023-11-03-2}
* Redirects user to the most recently managed application upon login.

## V2023.11.03-1

Released on November 3, 2023

### Bug fixes {#bug-fixes-v2023-11-03-1}
* Filters out "read" events in the audit log initial search query.

## V2023.10.30-3

Released on October 30, 2023

### Bug fixes {#bug-fixes-v2023-10-30-3}
* Fixes style bug on the Audit Log page where the search input border is partially hidden.

## V2023.10.30-2

Released on October 30, 2023

### Improvements {#improvements-v2023-10-30-2}
* Makes some columns hidden by default in the Instances view on the Customers page and updates column names.

## V2023.10.30-1

Released on October 30, 2023

### Improvements {#improvements-v2023-10-30-1}
* Updates styles on **Instance Details** page.
* Updates tab styles throughout the vendor portal.

## V2023.10.27-2

Released on October 27, 2023

### Improvements {#improvements-v2023-10-27-2}
* Standardizes breadcrumbs across the site.

## V2023.10.27-1

Released on October 27, 2023

### Improvements {#improvements-v2023-10-27-1}
* Various style improvements to the **Images**, **Kubernetes Installer**, **Custom Domains**, and **App Settings** pages.

## V2023.10.26-3

Released on October 26, 2023

### Improvements {#improvements-v2023-10-26-3}
* Various style improvements to the compatibility matrix **Cluster History**, **Customers**, **Troubleshoot**, and **License Fields** pages.

## V2023.10.26-2

Released on October 26, 2023

### Bug fixes {#bug-fixes-v2023-10-26-2}
* Fixes query timeout issues with the `/events` API endpoint.

## V2023.10.26-0

Released on October 26, 2023

### Improvements {#improvements-v2023-10-26-0}
* Allows editing tags in the Cluster History table.
* Allows adding tags as separate columns in the Cluster History table.
* Shows some statistics at the top of the Cluster History table.

## V2023.10.24-0

Released on October 24, 2023

### Improvements {#improvements-v2023-10-24-0}
* Adds links to release notes in the vendor portal.

## V2023.10.23-0

Released on October 23, 2023

### Bug fixes {#bug-fixes-v2023-10-23-0}
* Shows multiple instances for a single customer in the customer instance table view.

## V2023.10.18-1

Released on October 18, 2023

### New features {#new-features-v2023-10-18-1}
* Compatibility matrix retries on an error provisioning a cluster up to 2 times for a total of 3 attempts before returning an error.

## V2023.10.18-0

Released on October 18, 2023

### Improvements {#improvements-v2023-10-18-0}
* Shows tags on the cluster and cluster history table.

### Bug fixes {#bug-fixes-v2023-10-18-0}
* Limits release size to 16MiB when compressed using the [Vendor API v3 to create a release](https://replicated-vendor-api.readme.io/reference/createrelease).
* Shows error message if user encounters an error during application creation.
* Fixes a bug that would allow creating accounts using an email address with trailing or leading white spaces.

## V2023.10.16-0

Released on October 16, 2023

### Improvements {#improvements-v2023-10-16-0}
* Adds table views for customers and instances on Customers page.

### Bug fixes {#bug-fixes-v2023-10-16-0}
* Fixes a bug in the copy create cluster command.
* Fixes the "by" in cluster history to not show "web ui" most of the time.
* Fixes the display of cost in cluster history table.

## V2023.10.13-0

Released on October 13, 2023

### Improvements {#improvements-v2023-10-13-0}
* Adds the name of the entity that created the cluster to the cluster page.
* Various design imporvements to the **Cluster History** page to improve the user experience.

## V2023.10.11-1

Released on October 11, 2023

### New features {#new-features-v2023-10-11-1}
* Adds **Settings** page for the Compatibility Matrix, granting users the ability to access quota and capacity information and submit requests for increasing their quotas.

### Improvements {#improvements-v2023-10-11-1}
* Adds updated table view for the **Channels** page.

### Bug fixes {#bug-fixes-v2023-10-11-1}
* Fixes an issue that could prevent users from logging in because they do not have an RBAC role assigned.
* Fixes bug on Dashboard where user was unable to delete a support bundle.
* Fixes bug on the Kubernetes Installer History page where breadcrumbs were not displaying correctly.

## V2023.10.10-0

Released on October 10, 2023

### Improvements {#improvements-v2023-10-10-0}
* Adds a verification stage when provisioning bare metal clusters of type Kind, K3s, kURL, and HelmVM to check that the cluster is running and healthy.

## V2023.10.09-1

Released on October 9, 2023

### Bug fixes {#bug-fixes-v2023.10.09-1}
* Updates the icon for custom metrics events on the Instance Details pages.

## V2023.10.09-0

Released on October 9, 2023

### Improvements {#improvements-v2023.10.09-0}
* Sets `false` as the default value for any new boolean license fields.
* Changes boolean license field options to a "True"/"False" dropdown on the **Customer Manage** and **Create Customer** pages.
