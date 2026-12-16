# Add and manage external registries

This topic describes how to add credentials for an external private registry using the Replicated Vendor Portal or Replicated CLI. Adding an external registry allows you to grant proxy access to private images using the Replicated proxy registry. You also need to add any public registry, such as Docker Hub, that you pull images from through the proxy registry. For more information, see [About the Replicated Proxy Registry](private-images-about).

For information about adding a registry with the Vendor API v3, see [Create an external registry with the specified parameters](https://replicated-vendor-api.readme.io/reference/createexternalregistry) in the Vendor API v3 documentation.

## Supported registries

Replicated recommends that application vendors use one the following external private registries:

* Amazon Elastic Container Registry (ECR)
* DockerHub
* GitHub Container Registry
* Google Artifact Registry
* Google Container Registry (Deprecated)
* Sonatype Nexus 
* Quay.io

These registries have been tested for compatibility with KOTS.

You can also configure access to most other external registries if the registry conforms to the Open Container Initiative (OCI) standard. 

## Add credentials for an external registry

All applications in your team have access to the external registry that you add. This means that you can use the images in the external registry across multiple apps in the same team.

### Using the Vendor Portal

To add an external registry using the Vendor Portal:

1. Log in to the [Vendor Portal](https://vendor.replicated.com) and go to **Image Registries**.

1. Click **Add External Registry**.

1. In the **Provider** drop-down, select your registry provider. 

1. For **Registry Name**, optionally add a unique name for the registry. This can be useful if you intend to add multiple registries or want a simplified image proxy URI (`/name/` instead of `/registry-domain/`).

1. Complete the fields in the dialog, depending on the provider that you chose:

   :::note
   Replicated stores your credentials encrypted and securely. Your credentials and the encryption key do not leave Replicated servers.
   :::

    * **Amazon ECR**
       <table>
         <tr>
           <th width="30%">Field</th>
           <th width="70%">Instructions</th>
         </tr>
         <tr>
           <td>Hostname</td>
           <td>Enter the host name for the registry, such as 123456689.dkr.ecr.us-east-1.amazonaws.com</td>
         </tr>
         <tr>
           <td>Auth Type</td>
           <td>
             <p>Select the authentication type for the registry:</p>
             <ul>
               <li><strong>Access Key</strong>: Enter an Access Key ID and Secret Access Key for a Service Account User that has pull access to the registry. See <a href="tutorial-ecr-private-images#setting-up-the-service-account-user">Setting up the Service Account User</a>.</li>
                <li><strong>IAM Authentication</strong>: Enter an AWS Identity and Access Management (IAM) role Amazon Resource Name (ARN). You must also configure an OpenID Connect (OIDC) identity provider and trust policy in AWS Identity and Access Management (IAM). For more information, see <a href="packaging-private-images-ecr-iam">Configure OpenID Connect authentication with Amazon ECR</a>.</li>
             </ul>
           </td>
         </tr>
         <tr>
           <td>Access Key ID</td>
           <td>(Access Key only) Enter the Access Key ID for a Service Account User that has pull access to the registry. See <a href="tutorial-ecr-private-images#setting-up-the-service-account-user">Setting up the Service Account User</a>.</td>
         </tr>
         <tr>
           <td>Secret Access Key</td>
           <td>(Access Key only) Enter the Secret Access Key for the Service Account User.</td>
         </tr>
          <tr>
            <td>AWS Role ARN</td>
            <td>(IAM Authentication only) Enter the Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that the Replicated proxy registry assumes to pull images. For example, <code>arn:aws:iam::123456789012:role/ReplicatedECRPullRole</code>. For more information, see <a href="packaging-private-images-ecr-iam">Configure OpenID Connect authentication with Amazon ECR</a>.</td>
          </tr>
       </table>  

    * **DockerHub**

      <table>
        <tr>
          <th width="30%">Field</th>
          <th width="70%">Instructions</th>
        </tr>
        <tr>
          <td>Hostname</td>
          <td>Enter the host name for the registry, such as index.docker.io.</td>
        </tr>
        <tr>
          <td>Auth Type</td>
          <td>Select the authentication type for a DockerHub account that has pull access to the registry.</td>
        </tr>
        <tr>
          <td>Username</td>
          <td>Enter the host name for the account.</td>
        </tr>
        <tr>
          <td>Password or Token</td>
          <td>Enter the password or token for the account, depending on the authentication type you selected.</td>
        </tr>
      </table> 

    * **GitHub Container Registry**

      <table>
        <tr>
          <th width="30%">Field</th>
          <th width="70%">Instructions</th>
        </tr>
        <tr>
          <td>Hostname</td>
          <td>Enter the host name for the registry.</td>
        </tr>
        <tr>
          <td>Username</td>
          <td>Enter the username for an account that has pull access to the registry.</td>
        </tr>
        <tr>
          <td>GitHub Token</td>
          <td>Enter the token for the account.</td>
        </tr>
      </table>

    * **Google Artifact Registry**

      If you use Workload Identity Federation, see [Configure Workload Identity Federation for Google Artifact Registry](packaging-private-images-gar-wif) for the Google Cloud setup and required image test.

      <table>
        <tr>
          <th width="30%">Field</th>
          <th width="70%">Instructions</th>
        </tr>
        <tr>
          <td>Hostname</td>
          <td>Enter the host name for the registry, such as <br/>us-east1-docker.pkg.dev</td>
        </tr>   
        <tr>
          <td>Auth Type</td>
          <td>Select Service Account JSON Key, Token, or Workload Identity Federation.</td>
        </tr>   
        <tr>
          <td>Service Account JSON Key or Token</td>         
          <td>
          <p>(Service Account JSON Key or Token only) For JSON key authentication, use a key for a service account with the Artifact Registry Reader role. For token authentication, enter a token for an account with pull access.</p>
          <p>For more information, see <a href="https://docs.cloud.google.com/artifact-registry/docs/access-control">Access control with IAM</a> in the Google Cloud documentation.</p>
          </td>
        </tr>
        <tr>
          <td>Workload identity provider</td>
          <td>(Workload Identity Federation only) Enter the provider resource name with the numeric project number of the project that owns the workload identity pool.</td>
        </tr>
        <tr>
          <td>Service account email</td>
          <td>(Workload Identity Federation only) Enter the email of the service account that has the Artifact Registry Reader role on your repositories.</td>
        </tr>
        <tr>
          <td>Repository prefix (optional)</td>
          <td>(Workload Identity Federation only) Enter a project or repository path, such as <code>my-project/my-repository</code>, to limit this entry to matching images.</td>
        </tr>
      </table>   
    * **Google Container Registry**
      :::important
      Google Container Registry is deprecated. For more information, see <a href="https://cloud.google.com/container-registry/docs/deprecations/container-registry-deprecation">Container Registry deprecation</a> in the Google documentation.
      :::
      <table>
        <tr>
          <th width="30%">Field</th>
          <th width="70%">Instructions</th>
        </tr>
        <tr>
          <td>Hostname</td>
          <td>Enter the host name for the registry, such as gcr.io.</td>
        </tr>
        <tr>
          <td>Service Account JSON Key</td>
          <td><p>Enter the JSON Key for a Service Account in Google Cloud Platform that is assigned the Storage Object Viewer role.</p><p>For more information about creating a Service Account, see <a href="https://cloud.google.com/container-registry/docs/access-control">Access Control with IAM</a> in the Google Cloud documentation.</p></td>
        </tr>
      </table>   

    * **Quay.io**

      <table>
        <tr>
          <th width="30%">Field</th>
          <th width="70%">Instructions</th>
        </tr>
        <tr>
          <td>Hostname</td>
          <td>Enter the host name for the registry, such as quay.io.</td>
        </tr>
        <tr>
          <td>Username and Password</td>
          <td>Enter the username and password for an account that has pull access to the registry.</td>
        </tr>
      </table>

    * **Sonatype Nexus**

      <table>
        <tr>
          <th width="30%">Field</th>
          <th width="70%">Instructions</th>
        </tr>
        <tr>
          <td>Hostname</td>
          <td>Enter the host name for the registry, such as nexus.example.net.</td>
        </tr>
        <tr>
          <td>Username and Password</td>
          <td>Enter the username and password for an account that has pull access to the registry.</td>
        </tr>
      </table>

    * **Other**

      <table>
        <tr>
          <th width="30%">Field</th>
          <th width="70%">Instructions</th>
        </tr>
        <tr>
          <td>Hostname</td>
          <td>Enter the host name for the registry, such as example.registry.com.</td>
        </tr>
        <tr>
          <td>Username and Password</td>
          <td>Enter the username and password for an account that has pull access to the registry.</td>
        </tr>
      </table>

1. For **App Access**, select one of these options:
    * **All Apps**: Make the registry available to all applications in your Vendor Portal team. This means that all customers have pull-through access to the images in this registry with their valid license. (This is the default behavior for registries added before August of 2025.)
    * **Specific apps**: Make this registry available only to the applications that you specify. When the registry is scoped to specific applications, only customers with a valid license for the specified applications have pull-through access to the images in the registry.

1. Click **Test** and provide your image name and tag (for example, `api:v1.0.1` or `my-app/api:v1.01`.). Click **Test** to confirm that the Vendor Portal can access the image.

   :::note
   This tests credential validity only. Replicated strongly recommends that you still test your application end-to-end in a development environment.
   :::
 
1. Click **Save**.

### Using the CLI

The `replicated registry add ecr` command supports access key authentication only. For ECR IAM authentication, use the Vendor Portal or Vendor API v3. See [Configure OpenID Connect authentication with Amazon ECR](packaging-private-images-ecr-iam).

The `replicated registry add gar` command supports service account JSON keys and tokens. For Workload Identity Federation, use the Vendor Portal or Vendor API v3. See [Configure Workload Identity Federation for Google Artifact Registry](packaging-private-images-gar-wif).

To configure access to private images in an external registry using the Replicated CLI:

1. Install and configure the Replicated CLI. See [Install the Replicated CLI](/reference/replicated-cli-installing).

1. Run the `registry add` command for your external private registry. For more information about the `registry add` command, see [registry add](/reference/replicated-cli-registry-add) in _Replicated CLI_.

   For example, to add a DockerHub registry:

   ```bash
   replicated registry add dockerhub --username USERNAME \
     --password PASSWORD
   ```
  
   Where:
   * `USERNAME` is the username for DockerHub credentials with access to the registry.
   * `PASSWORD` is the password for DockerHub credentials with access to the registry.

   :::note
   To prevent the password from being saved in your shell history, Replicated recommends that you use the `--password-stdin` flag and entering the password when prompted.
   :::

## Test external registry credentials

Replicated recommends that you test external registry credentials to ensure that the saved credentials on Replicated servers can pull the specified image.

To validate that the configured registry can pull specific images:

```bash
replicated registry test HOSTNAME \
    --image IMAGE_NAME
```

Where:
* `HOSTNAME` is the name of the host, such as `index.docker.io`.
* `IMAGE_NAME` is the name of the target image in the registry.

For example:

```bash
replicated registry test index.docker.io --image my-company/my-image:v1.2.3
```

## Scope a registry to specific applications

You can scope each external registry to one or more applications in your Vendor Portal team.

This section covers external registries. For images hosted in the Replicated registry, edit **App Access** on the application's **Replicated Private Registry** card instead. See [Limit image access to specific applications](/vendor/private-images-replicated#limit-image-access).

When the registry is scoped to specific applications, only customers with a valid license for the specified applications have pull-through access to the images in the registry. Additionally, when you add new applications to your team, those applications do not automatically get access to the registry.

To limit which repositories individual customers can pull from a linked registry, configure [image access policies](/vendor/image-access-policies).

To scope a registry to specific applications:

1. In the **Vendor Portal**, go to **Image Registries** and click **Edit** next to the target registry.

1. For **App Access**, select one of these options:
   * **All Apps**: Make the registry available to all applications in your Vendor Portal team. This means that all customers have pull-through access to the images in this registry with their valid license.
   * **Specific apps**: Make this registry available only to the applications that you specify.

1. Click **Save**.  

When you add a registry with the Replicated CLI, use the `--app-ids` flag with a comma-separated list of application IDs to scope it to specific applications. To get application IDs, run `replicated app ls`. For more information, see [registry add](/reference/replicated-cli-registry-add).

To change the scope of an existing registry with the Vendor API, run the following command, where `REGISTRY_SLUG` is the slug of the registry. To allow all applications, set `appIds` to `[]`. The registry's other settings and credentials don't change. To get registry slugs, run `replicated registry ls`.

```bash
replicated api put /v3/external_registry/REGISTRY_SLUG --body '{"appIds": ["APP_ID"]}'
```

## Duplicate a registry

You can duplicate an existing registry. This can be useful when you want to add an external registry with the same credentials, but change the proxy URI to use the `/name/` instead of the full upstream endpoint. 

To duplicate an existing external registry:

1. In the Vendor Portal, go to **Image Registries** and click **Edit** next to the registry that you want to duplicate.

1. Click **Duplicate**.

   The fields are automatically populated with the credentials and provider from the duplicated registry.

1. For **Registry Name**, provide a name for the registry.

1. For **App access**, specify the application or applications that have access to the images in this registry. 

1. Click **Save**.

To duplicate a registry with the Vendor API, create a registry with a new `slug`. Set `originalSlug` to the slug of the original registry and `copyPassword` to `true`, and the new registry reuses the original's username and password. Set `provider`, `endpoint`, and `authType` to the original registry's values, which `replicated registry ls` shows. The request fails if `authType` differs from the original. You can't duplicate a registry that uses Workload Identity authentication this way.

```bash
replicated api post /v3/external_registry --body '{
  "provider": "ORIGINAL_PROVIDER",
  "endpoint": "ORIGINAL_ENDPOINT",
  "authType": "ORIGINAL_AUTH_TYPE",
  "slug": "NEW_REGISTRY_NAME",
  "originalSlug": "ORIGINAL_REGISTRY_SLUG",
  "copyPassword": true,
  "appIds": ["APP_ID"]
}'
```

## View pull activity

You can view image pull activity for each of your external registries that are connected to the Replicated proxy registry. This includes a summary of recent pull activity as well as the full history of image pulls. For aggregate download volume across all your registries, see [View registry egress](#view-registry-egress) below.

You can also use the Replicated Vendor API `/v3/external_registry/logs` endpoint to get image pull activity. For more information, see [Get the logs for a specific external registry either by endpoint or slug, or both](https://replicated-vendor-api.readme.io/reference/externalregistrylogs) in the Vendor API documentation.

* To view a summary of recent pull activity: In the **Vendor Portal**, go to **Image Registries > Available Image Registries > [Registry Name] > Recent Pull Activity**.

  ![Recent pull activity log](/images/proxy-registry-view-recent-pull-activity.png)
  [View a larger version of this image](/images/proxy-registry-view-recent-pull-activity.png)

* To view pull activity history: In the **Vendor Portal**, go to **Image Registries > Available Image Registries > [Registry Name] > Recent Pull Activity** and click **View all logs**.
    
  The following describes the fields in the image pull logs:

  <table>
    <tr>
      <th>Field</th>
      <th>Description</th>
    </tr>
    <tr>
      <td>Date</td>
      <td>The timestamp of the event</td>
    </tr>
    <tr>
      <td>Customer</td>
      <td>
        <p>The name of the customer license used to authenticate with the proxy registry.</p>
        <p>If Replicated systems performed the pull using the application's registry key rather than a specific customer's license (for example, when testing installations using the Replicated Compatibility Matrix), then "Replicated Infrastructure" is listed for Customer. </p>
      </td>
    </tr>
    <tr>
      <td>Action</td>
      <td>
        <p>The type of registry operation:</p>
        <ul>
          <li>`auth`: Authentication request to the registry</li>
          <li>`manifest`: Image pull</li>
          <li>`HEAD`: Check if a manifest exists</li>
          <li>`blob`: Blob/layer download request</li>
        </ul>  
      </td>
    </tr>
    <tr>
      <td>Image</td>
      <td>The name of the image</td>
    </tr>
    <tr>
      <td>Tag</td>
      <td>The image tag or version, when applicable</td>
    </tr>
    <tr>
      <td>Status code</td>
      <td>For failed operations, the HTTP status code returned by the registry (such as 401, 403, 500, 502). If the operation was successful, the status code is null.</td>
    </tr>
    <tr>
      <td>Was successful</td>
      <td>If the registry operation was successful</td>
    </tr>
  </table>

## View registry egress

The **Image Registries** page displays a **Registry egress this month** summary at the top. It shows the volume of image data downloaded through Replicated during the current calendar month in Coordinated Universal Time (UTC).

This egress includes image pulls by your customers and your systems through the Replicated proxy registry or the Replicated registry.

The summary breaks the total down as follows:

<table>
  <tr>
    <th>Field</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>Team total</td>
    <td>The combined egress for all applications in your team for the current month.</td>
  </tr>
  <tr>
    <td>Proxy registry</td>
    <td>Egress from images pulled through the Replicated proxy registry, which delivers images from your external private registries.</td>
  </tr>
  <tr>
    <td>Replicated registry</td>
    <td>Egress from images pulled from the Replicated registry.</td>
  </tr>
  <tr>
    <td>This app</td>
    <td>The portion of the team total attributable to the application you are currently viewing.</td>
  </tr>
</table>

:::note
Image layer caching can reduce the number of pulls that reach your external registry, which lowers the egress costs that you pay your registry provider. Caching does not reduce the egress that Replicated delivers, which is what this summary shows. For more information, see [About image delivery and caching](/vendor/private-images-about#delivery).
:::

### View egress by customer and image

The **Customer egress** section shows which customers account for the current application's egress during the month. The table shows each customer's egress and percentage of the application total. It also identifies archived customers and groups traffic without a customer ID as **Unattributed**.

You can sort the table by egress volume or customer name. Each expandable customer row contains egress totals for its images, including the registry host, image name, and image reference.

You must have permission to view all customers for the application to see customer-level egress. If your role cannot view one or more customers, the section does not display customer-level egress.

### View daily egress

The **Daily egress** section charts the current application's egress for each UTC day in the month.

:::note
To get alerted when your monthly registry egress reaches a configured volume, use the **Egress Threshold Reached** notification event. For more information, see [Event types and filters](/reference/notifications-events-filters#egress-threshold-reached).
:::

### Get egress with the Vendor API

To get the monthly egress summary with the Vendor API, run the following command. Without `app_id`, the totals are for your whole team. To get application IDs, run `replicated app ls`.

```bash
replicated api get '/v3/registry/egress/summary?app_id=APP_ID'
```

To get the egress by customer or by day for an application, replace `summary` with `customers` or `daily`. To get a customer's egress by image, run:

```bash
replicated api get '/v3/registry/egress/images?app_id=APP_ID&customer_id=CUSTOMER_ID'
```

By default, these endpoints return the current month. Sizes are in bytes. Getting egress by customer requires read access to every customer with egress for the application. Getting a customer's egress by image requires read access to that customer. Read access to a customer is the `kots/app/[:appid]/license/[:customerid]/read` RBAC permission. Without it, the request returns a 403 error. See [RBAC resource names](/vendor/team-management-rbac-resource-names).
