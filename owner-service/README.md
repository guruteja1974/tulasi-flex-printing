# Owner service

A small Cloudflare Worker (free plan) that lets the owner change pictures, the phone number and the
email from the website itself. GitHub Pages can only show files, so this service checks the login and
saves each change to this repository as a commit. The normal deployment then publishes it.

- The site shows the login button only when `src/data/ownerService.js` has the address of the Worker.
- Every change needs a session, which the Worker signs and which ends after 4 hours. The Edit buttons
  in the site are only a convenience; the Worker refuses changes without a session.
- Five wrong logins from one connection lock that connection for 15 minutes.
- The owner's photos never replace the original pictures in `src/assets/images/supplied/`. Deleting a
  photo makes the site use the original again.
- `lists` in `src/data/owner.json` holds the items the owner added to or deleted from the product
  lists of `src/data/serviceProducts.js`, which itself is not changed.
- Changes are written to `src/data/owner.json` and `src/assets/images/owner/`, and nowhere else.

## Secrets

Set in the Cloudflare dashboard: Workers & Pages > `tulasi-owner` > Settings > Variables and Secrets,
each with type **Secret**. Never write them in a file, a chat or an email.

| Name | Value |
|---|---|
| `OWNER_USERNAME` | The username for the login |
| `OWNER_PASSWORD` | At least 12 characters; the service does not work with a shorter one |
| `GITHUB_TOKEN` | A fine-grained GitHub token for this repository only, with Contents: Read and write |

Changing any of them ends all sessions. When the GitHub token expires, make a new one and replace
`GITHUB_TOKEN`; the site says so when the owner saves a change.

## Deploy

```sh
cd owner-service
npx wrangler login
npx wrangler deploy
```
