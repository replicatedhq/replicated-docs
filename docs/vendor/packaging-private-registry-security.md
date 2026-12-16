# Replicated registry security

This document lists the security measures and processes in place for the Replicated registry.

The Replicated registry is a private OCI registry hosted by Replicated at `registry.replicated.com`. When you promote a release, the Replicated Vendor Portal automatically extracts any Helm charts included in the release and pushes them as OCI objects to the Replicated registry.

## Single tenant isolation

The registry is deployed and managed as a multi-tenant application, but each tenant is completely isolated from data that is created and pulled by other tenants. Docker images have shared base layers, but the private registry does not share these between tenants. For example, if a tenant creates an image `FROM postgres:10.3` and pushes the image to Replicated, all of the layers are uploaded, even if other tenants have this base layer uploaded.

A tenant in the private registry is a team on the Replicated [Vendor Portal](https://vendor.replicated.com). Licenses and customers created by the team are also granted some permissions to the registry data, as specified in the following sections. Cross-tenant access is never allowed in the private registry.


## Authentication and authorization

The private registry supports several methods of authentication. Public access is never allowed because the registry only accepts authenticated requests.


### Vendor authentication

All accounts with read/write access on the Vendor Portal have full access to all images pushed by the tenant to the registry. These users can push and pull images to and from the registry.


### End customer authentication

End customer access to the registry is read-only (pull access only). The specific credential used depends on the installation method:

- **KOTS and Embedded Cluster v2 installations**: Replicated builds the image pull secret automatically using credentials derived from the customer's license ID and includes it in the release payload delivered to the admin console. Embedded Cluster v2 installations accessed through the Enterprise Portal can also use an enterprise portal service account token.

- **Helm CLI and Embedded Cluster v3 installations**: Customers authenticate using either a license ID or an enterprise portal service account token. The credentials are provided during `helm registry login` or `docker login` before installation.

In all cases, pull access is scoped to images belonging to the vendor's account. Vendors can further limit which applications' customers can pull an application's Replicated registry images using **App Access** on its **Replicated Private Registry** card. The default is **All apps**, and the current application is always included. For details, see [Limit image access to specific applications](/vendor/private-images-replicated#limit-image-access). All requests to pull images and Helm charts are denied when a customer's license expires or the expiration date is changed to a past date.

Vendors can also configure [image access policies](/vendor/image-access-policies) to limit which image repositories individual customers can pull during online installation.

When a customer pulls a Helm chart, the registry adds customer-specific license, credential, and release values to the chart before serving it. The chart that the customer receives is a different archive from the chart in the release. For more information, see [How the registry modifies your chart](/vendor/helm-install-values-schema#how-the-registry-modifies-your-chart).


## Networking and infrastructure

A dedicated cluster is used to run the private registry and is not used for any services.

The registry metadata is stored in a shared database instance. This database contains information about each layer in an image, but not the image data itself.

The registry image data is securely stored in an encrypted S3 bucket. Each layer is encrypted at rest, using a shared key stored in [Amazon Key Management Service](https://aws.amazon.com/kms/). Each tenant has a unique directory in the shared bucket and access is limited to the team or license making the request.

The registry cluster runs on a hardened operating system image (CentOS-based), and all instances are on a private virtual private cloud (VPC). Public IP addresses are not assigned to the instances running the cluster and the registry images. Instead, only port 443 traffic is allowed from a layer 7 load balancer to these servers.

There are no SSH public keys on these servers, and password-based SSH login is disallowed. The servers are not configured to have any remote access. All deployments to these servers are automated using tools such as Terraform and a custom-built CI/CD process. Only verified images are pulled and run.


## Runtime monitoring

Replicated uses a Web Application Firewall (WAF) on the cluster that monitors and blocks any unusual activity. When unusual activity is detected, access from that endpoint is automatically blocked for a period of time, and a Replicated site reliability engineer (SRE) is alerted.


## Penetration testing

Replicated completed a formal pen test that included the private registry in the scope of the test. Replicated also runs a bug bounty program and encourages responsible disclosure on any vulnerabilities that are found.
