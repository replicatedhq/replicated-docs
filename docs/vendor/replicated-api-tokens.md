import TeamTokenNote from "../partials/vendor-api/_team-token-note.mdx"

# Generate API tokens

This topic describes the available types of API tokens and how to generate them for use with the Replicated CLI and Replicated Vendor API v3.

The Replicated CLI also supports creating multiple authentication profiles for managing tokens across different accounts or environments. For more information, see [Authenticate](/reference/replicated-cli-installing#auth) in _Installing the Replicated CLI_.

## About API tokens

The Vendor API v3 is the API that manages applications in the Replicated Vendor Portal. The Replicated CLI is an implementation of the Vendor API v3.

Using the Replicated CLI and Vendor API V3 requires an API token for authorization. Tokens are primarily used for automated customer, channel, and release management. You create your first token in the Vendor Portal. After that, you can also create, list, and revoke tokens with the Vendor API.

The following types of tokens are available:

- [Service accounts](#service-accounts)
- [User API tokens](#user-api-tokens)

<TeamTokenNote/>

### Service accounts

Service accounts are assigned a token and an RBAC policy. Users with the proper permissions can create, view, and revoke service accounts.

Service accounts are useful for operations that are not tied to a particular user, such as CI/CD or integrations.

When a service account is removed, its tokens are also invalidated.

You can optionally configure a service account to expire on a fixed date, to be disabled automatically after a period of inactivity, or both. Expired and disabled service accounts remain in the list on the **Service Accounts** page but can no longer authenticate to the Vendor API, the Replicated CLI, or the Replicated registry. You can't change these settings or re-enable a service account after you create it. To restore access, create a new service account.

### User API tokens

User API tokens are private to the user creating the token. User tokens assume the user's account when used, including any RBAC permissions.

Updates to a user's RBAC role are applied to all of the tokens belonging to that user.

Revoking a user token immediately invalidates that token. When a user account is deleted, its user tokens are also deleted.

## Create a service account

To create a service account:

1. In the Vendor Portal, go to [**Team > Service Accounts**](https://vendor.replicated.com/team/serviceaccounts).
1. Click **Create Service Account**.
1. Edit the fields in the **New Service Account** dialog:

     1. For **Nickname**, enter a name for the service account. Service account names must be unique within the team.

     1. For **RBAC**, select an RBAC policy to assign to the service account. For more information about how to create custom RBAC policies, see [Configure RBAC Policies](team-management-rbac-configuring).

        Note the following:
         * Admin users can assign any RBAC policy to a service account. Non-admin users can only assign an RBAC policy with their same level of access to avoid permission elevation.
         * After you create a service account, you can't change which RBAC policy is assigned to the service account. If you need to change the RBAC for an existing service account that uses a custom RBAC policy, then you can update the custom RBAC policy itself. Updates to the RBAC policy are automatically applied to the service account's associated token. Or, you can create a new service account and assign it a different RBAC policy.

     1. (Optional) Select **Limit to read-only version of above policy** if you selected a custom RBAC policy that has Read/Write permissions but you want to limit this service account to read-only. This option lets you maintain one version of a custom RBAC policy and use it two ways: as read/write and as read-only.

     1. (Optional) For **Expiration**, select how long the service account remains valid. The expiration date is set when you create the service account and does not change when the token is used. The default is **Never**.

     1. (Optional) Select **Automatically disable this service account after inactivity**, then select an **Inactivity period**. The inactivity period starts when you create the service account and restarts each time its token successfully authenticates. If you also set an expiration, the inactivity period must be equal to or shorter than the expiration period.

1. Click **Create Service Account**.

1. Copy the service account token and save it in a secure location. The token will not be available to view again.

1. (Recommended) Add the token to a Replicated authentication profile. See [Authenticate](/reference/replicated-cli-installing#auth) in _Installing the Replicated CLI_.

### Create a service account with the Vendor API

To create a service account with the Vendor API, run the following command, where `POLICY_ID` is the ID of the RBAC policy to assign. To get policy IDs, run `replicated policy ls`.

```bash
replicated api post /v3/team/serviceaccount --body '{"name": "NAME", "policy_id": "POLICY_ID"}'
```

The response includes the service account token in `access_token`. Save it in a secure location. The token will not be available to view again.

You can add the following optional fields to the request body. The API returns a 400 error for an `expires_in_days` or `inactivity_timeout_days` value that isn't listed, or for an inactivity period longer than the expiration.

| Field | Description |
|---|---|
| `permissions` | Set to `read-only` to limit the service account to the read-only version of the policy. |
| `expires_in_days` | The number of days until the service account expires: `1`, `3`, `7`, `30`, `90`, `180`, or `365`. |
| `inactivity_timeout_days` | The number of days of inactivity after which the service account is disabled: `1`, `3`, `7`, `30`, or `90`. If you also set `expires_in_days`, this value can't be greater than it. |

## List and revoke service accounts

To list service accounts with the Vendor API, run:

```bash
replicated api get /v3/team/serviceaccounts
```

The Replicated CLI doesn't have a delete command. To revoke a service account, call the Vendor API with the name of the service account. Revoking a service account invalidates its token.

```bash
curl --request DELETE \
  --url https://api.replicated.com/vendor/v3/team/serviceaccount \
  --header "Authorization: $REPLICATED_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{"name": "NAME"}'
```

## Generate a user API token

To generate a user API token:

1. Log in to the Vendor Portal and go to the [Account Settings](https://vendor.replicated.com/account-settings) page.
1. Under **User API Tokens**, select **Create a user API token**. If one or more tokens already exist, you can add another by selecting **New user API token**.

   <img alt="User API Token Page" src="/images/user-token-list.png" width="600px"/>

   [View a larger version of this image](/images/user-token-list.png)

1. In the **New user API token** dialog, enter a name for the token in the **Nickname** field. Names for user API tokens must be unique per user. 

   <img alt="Create New User Token Dialog" src="/images/user-token-create.png" width="400px"/>

   [View a larger version of this image](/images/user-token-create.png)

1. Select the required permissions or use the default **Read and Write** permissions. Then select **Create token**.

   :::note
   The token must have `Read and Write` access to create new releases.
   :::

1. Copy the user API token that displays and save it in a secure location. The token will not be available to view again.

1. (Recommended) Add the token to a Replicated authentication profile. See [Authenticate](/reference/replicated-cli-installing#auth) in _Installing the Replicated CLI_.

:::note
To revoke a token, select **Revoke token** for the token that you want to delete.
:::

### Manage user API tokens with the Vendor API

User API token requests act on the tokens of the user whose token makes the request.

* To create a user API token, run the following command. To create a read-only token, add `"read_only": true` to the request body. The response includes the token in `access_token`. Save it in a secure location. The token will not be available to view again.

    ```bash
    replicated api post /v3/user/token --body '{"name": "NAME"}'
    ```

* To list your user API tokens, run `replicated api get /v3/user/tokens`. The list doesn't include token values.

* To revoke a user API token, call the Vendor API with the name of the token. If you revoke the token that makes the request, it stops working immediately, so use a different token for any later requests. If no token of yours has that name, the API returns a 400 error.

    ```bash
    curl --request DELETE \
      --url https://api.replicated.com/vendor/v3/user/token \
      --header "Authorization: $REPLICATED_API_TOKEN" \
      --header "Content-Type: application/json" \
      --data '{"name": "NAME"}'
    ```
