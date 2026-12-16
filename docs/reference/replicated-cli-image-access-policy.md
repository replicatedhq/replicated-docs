# Replicated CLI image access policy commands

Manage image access policies using JSON policy files. Pass the application slug or ID with `--app`. Customer commands accept a customer name or ID.

For more information about writing policies, see [Image access policies](/vendor/image-access-policies).

```shell
replicated app image-access-policy get --app my-app
replicated app image-access-policy set --file ./app-policy.json --app my-app

replicated customer image-access-policy get acme --app my-app
replicated customer image-access-policy set acme --file ./acme-policy.json --app my-app
replicated customer image-access-policy clear acme --app my-app

replicated customer create --app my-app --channel stable --name acme --image-access-policy-file ./acme-policy.json
```

For either `set` command, pass a policy file with `--file` or use `--file -` to read the policy JSON from standard input.

```bash
replicated app image-access-policy set --app my-app --file - < ./app-policy.json
replicated customer image-access-policy set acme --app my-app --file - < ./acme-policy.json
```

Both `get` commands print the effective policy as JSON text. The application command prints the built-in default when the app has no saved policy. The customer command prints the customer override when one is set and the application's effective policy otherwise.

Clearing a customer override restores inheritance from the application's default.
