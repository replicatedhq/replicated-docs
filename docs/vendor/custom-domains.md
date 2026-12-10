# About custom domains

This topic provides an overview and the limitations of using custom domains to alias the Replicated proxy registry, the Replicated app service, the Replicated Download Portal, and the Replicated registry.

For information about adding and managing custom domains, see [Use Custom Domains](custom-domains-using).

## Overview

You can use custom domains to alias Replicated endpoints by creating Canonical Name (CNAME) records for your domains.

Replicated domains are external to your domain and can require additional security reviews by your customer. Using custom domains as aliases can bring the domains inside an existing security review and reduce your exposure.

You can configure custom domains for the following services:

- **Proxy registry:** Images can be proxied from external private registries using the Replicated proxy registry. By default, the proxy registry uses the domain `proxy.replicated.com`. Replicated recommends using a CNAME such as `proxy.{your app name}.com`.

     The image used by the [Replicated SDK](replicated-sdk-overview) Helm chart is automatically pulled through the Replicated proxy registry during deployment. This means that, when you add a custom domain for the proxy registry, the SDK image also uses that custom domain automatically. No additional configuration is required. For the default Replicated SDK image properties, see [values.yaml](https://github.com/replicatedhq/replicated-sdk/blob/main/chart/values.yaml#L52) in the replicated-sdk repository in GitHub.

     :::note
     If you use a custom domain for the proxy registry, you might see `/v2/token` authentication endpoints in logs or network traffic. These token requests are part of the standard Docker Registry v2 API and are expected behavior. For public images, these tokens are anonymous and do not contain sensitive information.
     :::

- **Replicated app service:** Upstream application YAML and metadata, including a license ID, are pulled from the app service. By default, this service uses the domain `replicated.app`. Replicated recommends using a CNAME such as `updates.{your app name}.com`. 

- **Enterprise Portal:** The Enterprise Portal is a web-based portal that provides end customers with a centralized location for managing their installation. How you configure a custom domain depends on which version of the Enterprise Portal you use:

     - For the Classic Enterprise Portal, configure the custom domain on this **Custom Domains** page. The Classic Enterprise Portal shares the Download Portal domain (`get.replicated.com`). Replicated recommends using a CNAME such as `portal.{your app name}.com` or `enterprise.{your app name}.com`.

     - The new Enterprise Portal manages its own domains separately and is not configured on the **Custom Domains** page. By default it uses `{appSlug}.enterpriseportal.app`. To add a custom domain for the new Enterprise Portal, see [Configure a custom domain](/vendor/enterprise-portal-v2-domains).

- **Download Portal:** The Download Portal can be used to share customer license files, air gap bundles, and so on. By default, the Download Portal uses the domain `get.replicated.com`. Replicated recommends using a CNAME such as `portal.{your app name}.com` or `enterprise.{your app name}.com`. 

- **Replicated registry:** Images and Helm charts can be pulled from the Replicated registry. By default, the Replicated registry uses the domain `registry.replicated.com`. Replicated recommends using a CNAME such as `registry.{your app name}.com`.

For Embedded Cluster v2 installations, you must set your custom domains in the Embedded Cluster Config. Embedded Cluster v2 does not use default custom domains or the custom domains assigned to channels. See [Configure Embedded Cluster to use custom domains](custom-domains-using#ec) in _Use custom domains_.

## Limitations

Using custom domains has the following limitations:

- A single custom domain cannot be used for multiple endpoints. For example, a single domain can map to `registry.replicated.com` for any number of applications, but cannot map to both `registry.replicated.com` and `proxy.replicated.com`, even if the applications are different.

- Custom domains cannot be used to alias `api.replicated.com` (legacy customer-facing APIs) or kURL.

- Multiple custom domains can be configured, but only one custom domain can be the default for each Replicated endpoint. All configured custom domains work whether or not they are the default.

- Each custom domain can only be used by one team.

- For [Replicated Embedded Cluster](/embedded-cluster/v3/embedded-overview) installations, any Helm [`extensions`](/embedded-cluster/v3/embedded-config) that you add in the Embedded Cluster Config do not use custom domains. During deployment, Embedded Cluster pulls both the repo for the given chart and any images in the chart as written. Embedded Cluster does not rewrite image names to use custom domains.

## Known issue

If you use a custom domain for the [Classic Enterprise Portal](/vendor/enterprise-portal-about) or the [new Enterprise Portal](/vendor/enterprise-portal-v2-about), and any of your customers use link transformers such as Microsoft Defender Safe Links, then there is a known issue where legitimate URLs in emails generated by the Enterprise Portal can break due to rewrapping. To avoid this issue, request a "Do not rewrite the following URLs" exclusion policy for your custom Enterprise Portal domain.