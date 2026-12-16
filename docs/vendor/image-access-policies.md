# Image access policies

Use image access policies to control which repositories each customer can pull from during online installations. Policies apply to images in the Replicated registry and images pulled through the authenticated proxy. Existing registry and application access checks still apply. Image access policies apply at the repository level and cover manifest and blob requests, including requests by digest. Air gap bundles and vendor credentials are outside the policy's scope.

An application uses the built-in policy, which allows all otherwise eligible repositories, until you save an application default. Customers inherit that default automatically. A customer override replaces the application default entirely. Include any shared repositories the customer still needs.

## Write a policy

Use canonical `host/repository` names in policy rules.

- For images hosted in the Replicated registry, use `registry.replicated.com` and the app's primary slug in place of custom hostnames and app slug aliases.
- For linked registries, use the upstream hostname and repository path with the Replicated proxy prefix omitted.

For example, if customers pull `images.example.com/my-app-alias/nginx` and the primary slug is `my-app`, write the rule as `registry.replicated.com/my-app/nginx`.

Use `*` to match exactly one path segment and `**` to match zero or more path segments. For example, `quay.io/example/shared/**` matches both `quay.io/example/shared` itself and repositories beneath it.

The most specific matching rule takes precedence. An identical allow and deny resolves to deny. Repositories without a matching allow are denied. An explicit policy with both lists empty denies all covered pulls.

To limit customers who inherit the application policy to images hosted in their application's namespace, set the following application default. Replace `my-app` with the primary slug of the application.

```json
{
  "v1": {
    "images": {
      "allowed": [
        "registry.replicated.com/my-app/**"
      ],
      "denied": []
    }
  }
}
```

The following application default allows the shared repositories under `shared` in a linked registry:

```json
{
  "v1": {
    "images": {
      "allowed": [
        "quay.io/example/shared/**"
      ],
      "denied": []
    }
  }
}
```

To give one customer access to its custom images, add an override that repeats the shared rule:

```json
{
  "v1": {
    "images": {
      "allowed": [
        "quay.io/example/shared/**",
        "quay.io/example/customer-a/**"
      ],
      "denied": []
    }
  }
}
```

## Configure policies in the Vendor Portal

1. On the application's **Image Registries** page, edit **Image Access Policy** and click **Save**. Test an installation before changing the application's default. Running workloads might continue using local images until a reschedule, scale-up, or upgrade triggers a new pull.
2. To configure an override, open **Manage customer** or **Create a new customer** and enter the policy JSON in the **Image Access Policy** text box. When the box is empty, it shows the application policy as placeholder text.
3. Save the customer to apply the override. On **Manage customer**, click **Remove Policy** to clear the text box and see the application policy placeholder again. Click **Save changes** to apply the removal.

The portal displays policy text read-only for users without the corresponding write permission.

## Automate policy management

See the [Replicated CLI reference](/reference/replicated-cli-image-access-policy) for commands that read, set, and clear policies. The Vendor API accepts the same spec:

| Operation | Vendor API request |
| --- | --- |
| Read the effective application policy | `GET /v3/app/{appId}/image_access_policy` |
| Set or replace the application policy | `PUT /v3/app/{appId}/image_access_policy` with `{"policy": "<policy JSON text>"}` |
| Read the effective customer policy | `GET /v3/app/{appId}/customer/{customerId}` (read `customer.imageAccessPolicy`) |
| Create a customer with an override | `POST /v3/customer` with the policy JSON text in `image_access_policy` |
| Replace or clear an override | `PATCH /v3/customer/{customerId}` with `{"image_access_policy": "<policy JSON text>"}` or `{"image_access_policy": null}` |

The application endpoint returns the effective policy as a JSON string in `policy`. If the app has no saved policy, the endpoint returns the built-in default.

Customer details return the effective policy as a JSON string in `customer.imageAccessPolicy`. The `customer.isImageAccessPolicySet` field is `true` when the customer has an override and `false` when the customer inherits the application's effective policy.
