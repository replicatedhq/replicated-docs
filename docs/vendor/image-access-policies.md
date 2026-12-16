# Control which images each customer can pull

By default, any customer with a valid license can pull every image that their application can access, both from the Replicated registry and from registries linked through the Replicated proxy registry. That works well when all of your customers run the same images. If some images are meant only for certain customers, such as a build made for one customer, you can use image access policies to decide which image repositories each customer can pull.

If you don't configure a policy, nothing changes. Customers can pull the same images they can pull today.

## When to use image access policies

Consider image access policies if:

* You build custom images for specific customers and ship them alongside images that every customer uses.
* Some images are only for customers who purchased an add-on or a particular edition, and it matters that other customers can't download them. See [How policies relate to license fields](#how-policies-relate-to-license-fields).
* You publish pre-release images that only customers on a beta or early access channel should pull. Policies are set per customer, not per channel, so put the pre-release images in their own repository, deny that repository in the application default, and allow it for each customer you assign to the beta channel. When you move a customer to a different channel, update their policy too.

You probably don't need image access policies if:

* All of your customers can pull the same images.
* You only want to keep one application's customers from pulling another application's images. Use **App Access** instead. See [Limit image access to specific applications](/vendor/private-images-replicated#limit-image-access) for the Replicated registry and [Scope a registry to specific applications](/vendor/packaging-private-images#scope-a-registry-to-specific-applications) for linked registries.
* Your customers install in air gap environments. Policies don't apply to air gap bundles. See [Air gap installations](#air-gap-installations).

## How image access policies work

A customer's access is decided by the first of these that is set:

1. **Customer policy (optional).** Applies to one customer. A customer policy replaces the application default entirely, so it must also list any shared images that the customer still needs. If it doesn't, that customer loses access to the shared images.
1. **Application default (optional).** Applies to every customer of the application who doesn't have their own policy, including customers you create later. Each application has its own default. There's no team-wide policy, so if you have more than one application and want the same rules for each, set the default on each application.
1. **Built-in default.** Allows every image. Applies when the application has no default.

Policies can only narrow access. A customer still needs a valid license, and **App Access** and registry application scoping still apply. A policy can't give a customer access to an image they couldn't already pull.

Policies apply to:

* Online installations that pull images from the Replicated registry or through the Replicated proxy registry, including pulls through a custom domain.
* Pulls by tag and by digest.

Policies don't apply to:

* Helm charts, preflight specs, and support bundle specs from your releases.
* The Replicated SDK image.
* Requests that use your vendor credentials, so your own pulls, air gap bundle builds, and Security Center scans keep working.

When a policy blocks a pull, the registry returns an HTTP 403 error with the message `denied by vendor image access policy`. How much of that message the customer sees depends on the client they use. For example, some clients report only a failed token request.

### How policies relate to license fields

Many vendors use custom license fields to decide which parts of their application a customer installs, for example by checking an entitlement in a Helm chart before deploying an add-on. License fields and image access policies handle different parts of that:

* A license field controls what your application deploys. If the entitlement is off, the chart doesn't render the add-on, so its image isn't pulled during installation. The image is still part of the application the customer has access to, though, so they can pull it directly from the registry with their license.
* An image access policy controls what the registry lets the customer pull. It blocks the image even when someone requests it directly.

Policies aren't connected to license fields. Changing a customer's license field doesn't change their policy, and changing their policy doesn't change their license fields. If you use both for the same add-on, update both when a customer's entitlement changes, for example in the same automation that sets the license field.

If you only need to keep an add-on from being installed, a license field is usually enough. Add a policy when it also matters that customers without the entitlement can't download the image. For more information about license fields, see [Manage customer license fields](/vendor/licenses-adding-custom-fields) and [Check entitlements in Helm charts before deployment](/vendor/licenses-reference-helm).

### Air gap installations

Image access policies don't apply to air gap installations. An air gap bundle includes every image in the release, regardless of the customer's policy, so a customer who downloads an air gap bundle receives all of the images in it.

## Plan your policies

Before you write a policy, decide which images are shared and which belong to specific customers. Rules match image repositories, not tags, so keep each customer's images in their own repository path, such as `quay.io/example/customers/customer-a/api`. Different tags in a shared repository can't be separated by a policy.

A common setup looks like this:

1. Put shared images in one path and each customer's custom images under a per-customer path.
1. Set an application default that blocks the per-customer paths for everyone.
1. Give each customer with custom images a policy that allows their own path.
1. Create a test customer with the same policy and test an installation before you apply it to real customers.

The [examples](#examples) show the policies for this setup.

## Write a policy

A policy is a JSON document with lists of allowed and denied image repositories:

```json
{
  "v1": {
    "images": {
      "allowed": ["**/*"],
      "denied": []
    }
  }
}
```

Rules use the upstream name of each image repository, in `host/repository` format:

* For images in the Replicated registry, use `registry.replicated.com` followed by your application's primary slug, even if customers pull through a custom domain or an older app slug. For example, if customers pull `images.example.com/my-app-alias/nginx` and the primary slug is `my-app`, write `registry.replicated.com/my-app/nginx`.
* For images in a linked registry, use the upstream registry hostname and repository path, without the Replicated proxy registry prefix. For example, write `quay.io/example/shared/api`.

Because rules use upstream names, they keep working if you change your custom domain or add a new one.

Use wildcards to match more than one repository:

* `*` matches exactly one path segment. For example, `quay.io/example/shared/*` matches `quay.io/example/shared/api` but not `quay.io/example/shared/tools/cli`.
* `**` matches zero or more path segments. For example, `quay.io/example/shared/**` matches `quay.io/example/shared` and every repository beneath it.

When more than one rule matches a repository, the most specific rule wins, meaning the rule with more exact path segments. If an allow rule and a deny rule are equally specific, the deny rule wins. Repositories that don't match any allow rule are denied, and a policy with empty `allowed` and `denied` lists denies every pull it covers.

:::note
A policy that lists only specific repositories in `allowed` denies everything else, including third-party images that your application pulls through the proxy registry, such as a database image from Docker Hub. List every repository your application needs, or allow everything with `**/*` and deny only the repositories you want to restrict.
:::

### Examples

The following application default allows every image except the per-customer images under `quay.io/example/customers`:

```json
{
  "v1": {
    "images": {
      "allowed": ["**/*"],
      "denied": ["quay.io/example/customers/**"]
    }
  }
}
```

The following customer policy gives one customer access to their own images. Because a customer policy replaces the application default, it repeats the default's rules and adds an allow rule for the customer's path. The allow rule for `customers/customer-a/**` is more specific than the deny rule for `customers/**`, so it wins.

```json
{
  "v1": {
    "images": {
      "allowed": [
        "**/*",
        "quay.io/example/customers/customer-a/**"
      ],
      "denied": ["quay.io/example/customers/**"]
    }
  }
}
```

The following application default limits customers to images in the application's namespace in the Replicated registry. Replace `my-app` with the application's primary slug. With this default, customers can't pull images from linked registries unless their own policy allows them.

```json
{
  "v1": {
    "images": {
      "allowed": ["registry.replicated.com/my-app/**"],
      "denied": []
    }
  }
}
```

## Set the application default

:::note
Test an installation before you change the application default. The new default applies right away to every customer who doesn't have their own policy. Running workloads keep using images that are already on their nodes, so a blocked image might not fail until a pod is rescheduled, scaled up, or upgraded, which can be days later.
:::

You can set the application default in the Vendor Portal, with the Replicated CLI, or with the Vendor API. To return to allowing every image, set a policy that allows `**/*` and denies nothing.

### Vendor Portal

To set the application default in the Vendor Portal:

1. Go to **Image Registries**.
1. In **Image Access Policy**, enter the policy JSON.
1. Click **Save**.

Users without permission to update the application see the policy as read-only.

### Replicated CLI

To set the application default with the Replicated CLI, save the policy to a file and run:

```bash
replicated app image-access-policy set --app APP_SLUG --file app-policy.json
```

To read the current default, run `replicated app image-access-policy get --app APP_SLUG`. If the application has no default, the command prints the built-in default. For more information, see [replicated app image-access-policy](/reference/replicated-cli-app-image-access-policy).

### Vendor API

To set the application default with the Vendor API, run the following command, where `APP_ID` is the application ID. To get application IDs, run `replicated app ls`.

```bash
replicated api put /v3/app/APP_ID/image_access_policy --body '{
  "policy": {
    "v1": {
      "images": {
        "allowed": ["**/*"],
        "denied": ["quay.io/example/customers/**"]
      }
    }
  }
}'
```

To read the current default, run `replicated api get /v3/app/APP_ID/image_access_policy`. The response returns the policy as a JSON string in `policy`. If the application has no default, the response contains the built-in default.

## Set a customer policy

You can give a customer their own policy when you create the customer or at any time afterward. Remember that a customer policy replaces the application default, so include any shared images the customer still needs.

### Vendor Portal

To set a customer policy in the Vendor Portal:

1. Go to **Customers**. To create a customer, click **Create customer**. To update an existing customer, open the customer's **Manage customer** page.
1. In **Image Access Policy**, enter the policy JSON. When the field is empty, it shows the application default as placeholder text, which is the policy the customer gets if you leave it empty.
1. Click **Create customer** or **Save changes**.

To remove a customer policy, click **Remove Policy**, then click **Save changes**. The customer goes back to using the application default.

### Replicated CLI

To set or replace a customer's policy, run:

```bash
replicated customer image-access-policy set CUSTOMER --app APP_SLUG --file customer-policy.json
```

Where `CUSTOMER` is the customer name or ID.

To create a customer with a policy, add `--image-access-policy-file` to `replicated customer create`:

```bash
replicated customer create --app APP_SLUG --channel CHANNEL --name CUSTOMER_NAME --image-access-policy-file customer-policy.json
```

To see which policy applies to a customer, run `replicated customer image-access-policy get CUSTOMER --app APP_SLUG`. The command prints the customer's own policy if they have one and the application default if they don't.

To remove a customer's policy so they go back to using the application default, run `replicated customer image-access-policy clear CUSTOMER --app APP_SLUG`.

For more information, see [replicated customer image-access-policy](/reference/replicated-cli-customer-image-access-policy).

### Vendor API

To set or replace a customer's policy with the Vendor API, run the following command, where `CUSTOMER_ID` is the customer ID. To get customer IDs, run `replicated customer ls --app APP_SLUG`.

```bash
replicated api patch /v3/customer/CUSTOMER_ID --body '{
  "image_access_policy": {
    "v1": {
      "images": {
        "allowed": ["**/*", "quay.io/example/customers/customer-a/**"],
        "denied": ["quay.io/example/customers/**"]
      }
    }
  }
}'
```

To remove a customer's policy, send `{"image_access_policy": null}` to the same endpoint.

To create a customer with a policy, include `image_access_policy` in the body of `POST /v3/customer`.

To see which policy applies to a customer, run `replicated api get /v3/app/APP_ID/customer/CUSTOMER_ID`. The response returns the policy that applies as a JSON string in `customer.imageAccessPolicy`. The `customer.isImageAccessPolicySet` field is `true` when the customer has their own policy and `false` when they use the application default.
