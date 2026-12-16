# Use custom domains

This topic describes how to use the Replicated Vendor Portal or the Vendor API v3 to add and manage custom domains to alias Replicated endpoints, including the Replicated registry, the Replicated proxy registry, the Replicated app service, the Replicated Download Portal, and the Classic Enterprise Portal. The new Enterprise Portal manages its own domains. See [Configure Enterprise Portal domains](#enterprise-portal).

For the full request and response reference, see the [customHostnames](https://replicated-vendor-api.readme.io/reference/createcustomhostname) section in the Vendor API v3 documentation.

For more information about custom domains, see [About Custom Domains](custom-domains).

## Add a custom domain in the Vendor Portal {#add-domain}

To add and verify a custom domain:

1. In the [Vendor Portal](https://vendor.replicated.com), go to **Custom Domains**. 

1. In the **Add custom domain** dropdown, select the target Replicated endpoint.

    :::note
    There is a known issue when using a custom domain for the Enterprise Portal if any of your customers use link transformers such as Microsoft Defender Safe Links. For more information, see [Known Issue](custom-domains#known-issue) in _About Custom Domains_.
    :::

    The **Configure a custom domain** wizard opens.

    <img src="/images/custom-domains-download-configure.png" alt="custom domain wizard" width="500"/>

    [View a larger version of this image](/images/custom-domains-download-configure.png)

1. For **Domain**, enter the custom domain. Click **Save & continue**.

1. For **Create CNAME**, copy the text string and use it to create a CNAME record in your DNS account. Click **Continue**.

1. For **Verify ownership**, ownership will be validated automatically using an HTTP token when possible.

    If ownership cannot be validated automatically, copy the text string provided and use it to create a TXT record in your DNS account. Click **Validate & continue**. Your changes can take up to 24 hours to propagate.

1. For **TLS cert creation verification**, TLS verification will be performed automatically using an HTTP token when possible.

    If TLS verification cannot be performed automatically, copy the text string provided and use it to create a TXT record in your DNS account. Click **Validate & continue**. Your changes can take up to 24 hours to propagate.

    :::note
    If this hostname or any of its parent domains has [CAA records](https://letsencrypt.org/docs/caa/), you must allow all Certificate Authorities (CAs) that Cloudflare uses. For the current list and the CAA record value for each CA, see [CAA records](https://developers.cloudflare.com/ssl/reference/certificate-authorities/#caa-records) in the Cloudflare documentation.

    A CA checks the hostname first. If the hostname has no CAA records, the CA checks each parent domain in turn and uses the first CAA records it finds. For example, CAA records on `example.com` apply to `updates.example.com` when `updates.example.com` has no CAA records of its own.

    Failing to allow any of these CAs might prevent certificate issuance or renewal, which can result in downtime for your customers. For additional security, you can add an IODEF record to receive notifications about certificate requests:

    ```dns
    @ IN CAA 0 iodef "mailto:your-security-team@example.com"
    ```
    :::

1. For **Use Domain**, to set the new domain as the default, click **Yes, set as default**. Otherwise, click **Not now**.

    :::note
    Replicated recommends that you do _not_ set a domain as the default until you are ready for it to be used by customers.
    :::

    After the verification checks for ownership and TLS certificate creation are complete, the Vendor Portal marks the domain as **Configured**. 

1. (Optional) After a domain is marked as **Configured**, you can remove any TXT records that you created in your DNS account.

## Add a custom domain with the Vendor API {#add-domain-api}

To add a custom domain with the Vendor API:

1. Add the domain, where `APP_ID` is the ID of the application. The key in the request body is the Replicated endpoint for the domain: `registry`, `proxy`, `downloadPortal`, or `replicatedApp`. Use `downloadPortal` for the domain that the Download Portal and the Classic Enterprise Portal share. Domains for the new Enterprise Portal are configured separately. See [Configure Enterprise Portal domains](#enterprise-portal). To get application IDs, run `replicated app ls`.

   ```bash
   replicated api post /v3/app/APP_ID/custom-hostname --body '{"proxy": {"hostname": "proxy.example.com"}}'
   ```

1. Create a CNAME record in your DNS account that points the domain to the Replicated endpoint. To get the endpoint, list the custom domains for the application. The `origin_server` field of the domain is the CNAME target.

   ```bash
   replicated api get /v3/app/APP_ID/custom-hostnames
   ```

1. Check the verification status with the same command. The `domain_verification_status` field is for ownership, and the `tls_verification_status` field is for the TLS certificate. If ownership or the TLS certificate can't be verified automatically, create the TXT records in the `domain_txt_record_name` and `domain_txt_record_value` fields, or in the `tls_txt_record_name` and `tls_txt_record_value` fields. Changes can take up to 24 hours to propagate.

   When both statuses are `active`, the domain is configured.

## Use custom domains

After you add one or more custom domains, you can configure your application to use the domains. 

### Configure Enterprise Portal domains {#enterprise-portal}

The Classic Enterprise Portal and the Download Portal share a domain. You add and manage it on the **Custom Domains** page, using the steps in [Add a custom domain in the Vendor Portal](#add-domain), or with the Vendor API, using the steps in [Add a custom domain with the Vendor API](#add-domain-api).

The new Enterprise Portal is the exception. It manages its own domains from **Enterprise Portal > Domains** instead of the **Custom Domains** page. For the steps, see [Configure a custom domain](/vendor/enterprise-portal-v2-domains). Teams that use only the new Enterprise Portal do not see Download Portal domains on the **Custom Domains** page.

### Configure Embedded Cluster to use custom domains {#ec}

You can configure Replicated Embedded Cluster to use your custom domains for the Replicated proxy registry and Replicated app service. For more information about Embedded Cluster, see [Embedded Cluster Overview](/embedded-cluster/v3/embedded-overview).

Set your custom domains in the Embedded Cluster Config even if you set a default domain or assign domains to channels. The license included in the Embedded Cluster download uses the domains from the Embedded Cluster Config, or the default Replicated domains if the Config does not set them. In Embedded Cluster v2, Embedded Cluster and the Admin Console also use only the domains in the Embedded Cluster Config. For more information, see [domains](/embedded-cluster/v3/embedded-config#domains) in _Embedded Cluster Config_, or [domains](/embedded-cluster/v2/embedded-config#domains) for Embedded Cluster v2.

To configure Embedded Cluster to use your custom domains for the proxy registry and app service:

1. In the [Embedded Cluster Config](/embedded-cluster/v3/embedded-config) spec for your application, add `domains.proxyRegistryDomain` and `domains.replicatedAppDomain`. Set each field to your custom domain for the given service.

    **Example:**

    ```yaml
    apiVersion: embeddedcluster.replicated.com/v1beta1
    kind: Config
    spec:
      domains:
        # Your proxy registry custom domain
        proxyRegistryDomain: proxy.yourcompany.com
        # Your app service custom domain
        replicatedAppDomain: updates.yourcompany.com   
    ```
    For more information, see [domains](/embedded-cluster/v3/embedded-config#domains) in _Embedded Cluster Config_.

1. Add the Embedded Cluster Config to a new release. Promote the release to a channel that your team uses for testing, and install with Embedded Cluster in a development environment to test your changes.

### Set a default domain

Setting a default domain is useful for ensuring that the same domain is used across channels for all your customers.

When you set a custom domain as the default, it is used by default for all new releases promoted to any channel, as long as the channel does not have a different domain assigned in its channel settings.

Only releases that are promoted to a channel _after_ you set a default domain use the new default domain. Any existing releases that were promoted before you set the default continue to use the same domain that they used previously.

:::note
For Embedded Cluster installations, also set your custom domains in the Embedded Cluster Config. For more information about custom domains in Embedded Cluster, see [Configure Embedded Cluster to use custom domains](#ec) in this document.
:::

To set a custom domain as the default:

1. In the Vendor Portal, go to **Custom Domains**.

1. Next to the target domain, click **Set as default**.

1. In the confirmation dialog that opens, click **Yes, set as default**.

To set a custom domain as the default with the Vendor API, run the following command. Use the same endpoint key as when you added the domain. To stop using the domain as the default, send the same request to `/v3/app/APP_ID/custom-hostname/default/unset`.

```bash
replicated api put /v3/app/APP_ID/custom-hostname/default/set --body '{"proxy": {"hostname": "proxy.example.com"}}'
```

### Assign a domain to a channel {#channel-domain}

You can assign a domain to an individual channel by editing the channel settings. When you specify a domain in the channel settings, new releases promoted to the channel use the selected domain even if there is a different domain set as the default on the **Custom Domains** page.

Assigning a domain to a release channel is useful when you need to override either the default Replicated domain or a default custom domain for a specific channel. For example:
* You need to use a different domain for releases promoted to your Beta and Stable channels.
* You need to test a domain in a development environment before you set the domain as the default for all channels.

:::note
For Embedded Cluster installations, also set your custom domains in the Embedded Cluster Config. For more information about custom domains in Embedded Cluster, see [Configure Embedded Cluster to use custom domains](#ec) in this document.
:::

To assign a custom domain to a channel:

1. In the Vendor Portal, go to **Channels** and click the settings icon for the target channel.

1. Under **Custom domains**, in the drop-down for the target Replicated endpoint, select the domain to use for the channel. For more information about channel settings, see [Channel Settings](releases-about#channel-settings) in _About Channels and Releases_.

    <img alt="channel settings dialog" src="/images/channel-settings.png" width="500px"/>

    [View a larger version of this image](/images/channel-settings.png)

## Reuse a custom domain for another application

If you have configured a custom domain for one application, you can reuse the custom domain for another application in the same team without going through the ownership and TLS certificate verification process again.

To reuse a custom domain for another application:

1. In the Vendor Portal, select the application from the dropdown list.

1. Click **Custom Domains**.

1. In the section for the target endpoint, click **Add your first custom domain** for your first domain, or click **Add new domain** for additional domains.

    The **Configure a custom domain** wizard opens.

1. In the text box, enter the custom domain name that you want to reuse. Click **Save & continue**.
  
    The last page of the wizard opens because the custom domain was verified previously.

1. Do one of the following:

    - Click **Set as default**. In the confirmation dialog that opens, click **Yes, set as default**.
   
    - Click **Not now**. You can come back later to set the domain as the default. The Vendor Portal shows shows that the domain has a Configured status because it was configured for a previous application, though it is not yet assigned as the default for this application.


## Remove a custom domain

You can remove a custom domain at any time, but you should plan the transition so that you do not break any existing installations or documentation.

Removing a custom domain for the Replicated registry, proxy registry, or Replicated app service will break existing installations that use the custom domain. Existing installations need to be upgraded to a version that does not use the custom domain before it can be removed safely.

If you remove a custom domain for the download portal, it is no longer accessible using the custom URL. You will need to point customers to an updated URL.

To remove a custom domain:

1. Log in to the [Vendor Portal](https://vendor.replicated.com) and click **Custom Domains**.

1. Verify that the domain is not set as the default nor in use on any channels. You can edit the domains in use on a channel in the channel settings. For more information, see [Channel Settings](releases-about#channel-settings) in _About Channels and Releases_.

    :::important
    When you remove a registry or Replicated app service custom domain, any installations that reference that custom domain will break. Ensure that the custom domain is no longer in use before you remove it from the Vendor Portal.
    :::

1. Click **Remove** next to the unused domain in the list, and then click **Yes, remove domain**.

To remove a custom domain with the Vendor API, send a `DELETE` request with the endpoint key and the domain. The same warnings apply. The Replicated CLI doesn't have a delete command, so this example uses `curl`. Set `REPLICATED_API_TOKEN` to a Vendor API token. For more information, see [Generate API Tokens](replicated-api-tokens).

```bash
curl --request DELETE \
  --url https://api.replicated.com/vendor/v3/app/APP_ID/custom-hostname \
  --header "Authorization: $REPLICATED_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{"proxy": {"hostname": "proxy.example.com"}}'
```

## Troubleshoot TLS certificates {#troubleshoot-tls}

CAA records are a common cause of the following TLS certificate issues:

* The **TLS cert creation verification** step does not complete when you add a custom domain.
* A custom domain that was working starts returning TLS errors because its certificate could not be renewed.

To troubleshoot TLS certificate issues:

1. Check the CAA records that apply to the custom domain. Replace `updates.example.com` with your custom domain:

    ```bash
    dig updates.example.com CAA +short
    ```

    If the command returns no records, check each parent domain in turn and stop at the first one that returns records. Those records apply to the custom domain. For example, for `updates.eu.example.com`, check `eu.example.com` and then `example.com`:

    ```bash
    dig eu.example.com CAA +short
    dig example.com CAA +short
    ```

1. If CAA records apply to the custom domain, confirm that they allow every CA that Cloudflare uses. For the current list, see [CAA records](https://developers.cloudflare.com/ssl/reference/certificate-authorities/#caa-records) in the Cloudflare documentation. Add any missing records.

1. Check the issuer and validity dates of the certificate that the custom domain currently serves:

    ```bash
    openssl s_client -connect updates.example.com:443 -servername updates.example.com </dev/null 2>/dev/null | openssl x509 -noout -issuer -dates
    ```

    If the command prints an error instead of an issuer and dates, the custom domain is not serving a certificate. This is expected while the **TLS cert creation verification** step is incomplete.

1. If the certificate has already expired, or the issue continues after you update the CAA records, open a support request. Include the custom domain, the output of the `dig` commands, and when the errors started. See [Submit a support request](support-submit-request).  
