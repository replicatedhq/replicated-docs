# Configure Workload Identity Federation for Google Artifact Registry

Use Google Cloud Workload Identity Federation to give Replicated pull access to private images in Google Artifact Registry (GAR). Replicated exchanges its team identity for short-lived credentials for a Google Cloud service account.

## Prerequisites

You need a private Docker repository in Artifact Registry with an image to test. You also need permission to configure a workload identity pool and update Identity and Access Management (IAM) policies for the service account and repositories.

## Get your Replicated issuer and team ID

1. In the [Vendor Portal](https://vendor.replicated.com), open your application and go to **Image Registries**.
1. To connect a repository, click **Add external registry** and select **Google Artifact Registry** as the **Provider**. To migrate an existing registry, click **Edit** on its registry card.
1. For **Auth Type**, select **Workload Identity Federation**. Expand **Set up access in Google Cloud** and copy the issuer URL and the team ID shown in the attribute condition. The production issuer URL is `https://api.replicated.com/vendor`.

## Set up the workload identity pool and permissions

1. Create a workload identity pool for Replicated and add an OpenID Connect (OIDC) provider. Set the issuer URI to the URL from the Vendor Portal. Use the default audience.
1. Map `google.subject` to `assertion.sub`. Set the attribute condition to `assertion.sub == 'TEAM_ID'`, replacing `TEAM_ID` with your Replicated team ID. This condition limits federation through the provider to your team.
1. Copy the provider resource name. Use the numeric project number of the project that owns the pool. For example, `projects/123456789/locations/global/workloadIdentityPools/replicated-pool/providers/replicated-provider`.
1. On the service account that Replicated uses, grant **Workload Identity User** (`roles/iam.workloadIdentityUser`) to your team's federated principal. Use the following member format:

   ```text
   principal://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/subject/TEAM_ID
   ```

   Replace `PROJECT_NUMBER` and `POOL_ID` with the project number and ID of your workload identity pool. Replace `TEAM_ID` with the same Replicated team ID used in the attribute condition.

1. On each Artifact Registry repository that Replicated pulls from, grant the service account **Artifact Registry Reader** (`roles/artifactregistry.reader`).

For Google Cloud permissions, required APIs, and steps to grant the roles, see [Configure Workload Identity Federation with other identity providers](https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-other-providers) and [Access control with IAM](https://docs.cloud.google.com/artifact-registry/docs/access-control).

## Test and save the registry

1. For a new entry, enter the repository hostname in **Hostname**, such as `us-east1-docker.pkg.dev`.
1. In **Workload identity provider**, enter the provider resource name. In **Service account email**, enter the email of the service account with repository access.
1. To scope the entry to a project or repository, enter its path in **Repository prefix (optional)**. For example, use `my-project` or `my-project/my-repository`.
1. For **App Access**, select the applications that need access. When editing an existing entry, keep the app access settings you want to retain.
1. Click **Test** for a new entry or **Test connection** for an existing entry. In **Private image**, enter a private image within that scope, such as `my-project/my-repository/my-image:v1.0.0`. Click **Test**.
1. After the test passes, click **Save** for a new entry or **Save changes** for an existing entry.

When multiple workload identity entries share a hostname and apply to the same app, Replicated selects the longest matching repository prefix. Give those entries distinct prefixes or use the registry name in the proxy image reference to select an entry. For hostname-based pulls, a matching JSON-key entry takes precedence over a workload identity entry with an empty prefix.

## Verify the registry connection in a test release

1. Use a fresh private image in a test release. Confirm that a customer with a valid test license can pull it through the Replicated proxy registry using your application's normal installation method.
1. If you distribute air gap bundles, build a fresh bundle for that test release and confirm that it contains the private image. See [View the images in an air gap bundle](replicated-onboarding-air-gap#view-the-images-in-an-air-gap-bundle).

When you migrate an existing registry in place, Replicated keeps its registry name and replaces the saved JSON key. Once you verify the migration, retire the old key in Google Cloud if no other workload uses it.

To switch back before retiring the key, edit the registry, select **Service Account JSON Key**, re-enter the key, and click **Save changes**.
