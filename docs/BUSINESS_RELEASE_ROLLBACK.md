# Business website deployment and rollback

## Official deployment path

The official website is `https://benkaisystems.co.ke`, served by Worker
`benkai-systems-business` in account `a9968e365a6bee7bb86a380662067095`.
From `C:\Data Engineering\benjamin-kamau-portfolio`, use:

```powershell
npm run cf:business:check
npm run cf:business:deploy
```

The check is read-only. The deployment command checks the explicit business
configuration and authenticated account membership before building, builds with
the official origin, checks again before deployment, and invokes Wrangler with
`--config wrangler.business.jsonc` and the pinned business account ID.
Authentication failures, account mismatches, configuration mismatches, a selected
`CLOUDFLARE_ENV`, or additional deployment arguments stop execution. It never
logs in, switches accounts, or falls back to `wrangler.jsonc`.

For GitHub/Cloudflare build automation, install dependencies with `npm ci` and use
`npm run cf:business:deploy` as the deployment command. Supply business-account
authentication through the deployment platform's encrypted secrets, never Git.
This repository change does not enable an automatic build integration or deploy.

### Toolchain and release evidence

Use the exact Node.js version in `.node-version` and the bundled npm version
declared in `package.json`. Check `node --version` and `npm --version` before
`npm ci`; use the same pair in the isolated validation workflow. Do not use
`npm install` as a fallback when a clean install fails. Review proposed lockfile
changes and run both `npm audit` and `npm audit --omit=dev`.

Before an approved deployment, confirm the clean checkout's full `git rev-parse
HEAD` and tree ID (`git rev-parse HEAD^{tree}`) against the approved final commit.
Record them with the PR, validation run, UTC time, account and Worker before
running the guarded business release command. Preserve the deployment output
and immediately capture authenticated `wrangler deployments status --config
wrangler.business.jsonc --json` and `wrangler versions view <version-id> --config
wrangler.business.jsonc --json`. In the approved release record, associate the
exact SHA and tree with the resulting deployment ID, version ID and traffic
split, the previously active and retrievable rollback version, and hosted smoke
results. Store sanitized evidence only. Do not pass arbitrary flags to the
guarded deployment command; the record is the SHA-to-deployment mapping.

### December 10, 2026 pre-PR #10 checkpoint

Deployment `182fb099-d7ff-465a-b58e-80590bff546f` serves version
`1d5ae356-100d-40a6-ad77-3d8de9148a05` (v15) at 100%. That retrievable version is
the immediate rollback target for a future PR #10 release, subject to rechecking
at approval. The previous version `740efa4c-5673-4b8f-a45e-08d0d352d5ff` (v14)
is also retrievable. The Wrangler upload log and hosted QuoteFlows content are
consistent with the expected pre-PR #10 tree, but neither the log, the Worker
metadata, nor GitHub deployment history attests to an exact v15 source SHA.
Treat historic provenance as unverified rather than backfilling an assumed SHA.

The Web3Forms identifier in `cf:business:build` is intentionally public: it is
embedded in the browser bundle and matches the business site's existing form.
It is not a Cloudflare API token or the Gemini runtime secret.
`GEMINI_API_KEY` remains an encrypted Cloudflare runtime secret; do not put its
value in configuration, Git, build arguments, or documentation. Normal code
deployments retain existing runtime secrets. Keep `BENKAI_ANALYTICS` bound to
`benkai_assistant_events`; do not create a replacement dataset or change plans.

The architecture remains a Next.js static export in `out/`, with only `/api/*`
running Worker code. Generated assets, local environment files and credentials
must remain ignored and uncommitted.

The legacy `wrangler.jsonc` and `cf:deploy` command are preserved for the personal
Worker `benkai-systems` in account `88282d780270d0a574ff0253667c9305`.
They are not the business deployment path. Do not run them for the business site.

### Open Graph release gate

The Next.js export writes `out/opengraph-image` as an extensionless PNG.
`public/_headers` is copied to `out/_headers` during the business build and
sets the MIME type through Workers Static Assets, without changing the URL
or running the API Worker. Keep the rule scoped to `/opengraph-image`.

In local business preview, check GET and HEAD for `/opengraph-image` and
the query-string URL in `og:image`. Both methods must return `200` without
a redirect and with `Content-Type: image/png`. GET must match the exported
PNG bytes; HEAD must have no body. Check that a branded PNG, `/services`,
and the custom 404 still return their normal MIME types and statuses.
Repeat these read-only checks on the business domain after an approved release.

## Business rollback

### Social integration (PR #9) — pre-release checkpoint, 2026-11-26

GitHub `main` and the validated production source are at
`eaee29ea2502c7eb602693f400993798c862792e`. Authenticated Wrangler checks confirmed
Worker version `8c23af49-8fd1-464d-a9e7-6e3301d38a90` (version 13) at 100% and
retrievable with its static assets configuration. This is the rollback target,
not a version created by PR #9. Recheck the version and active deployment at the
owner gate. A version rollback does not roll back connected resource data.

After explicit owner approval and Codex clearance on the exact PR head, perform
the following as sequential gates, stopping on any mismatch or failed command:

1. Confirm a clean tree, unchanged base, and validated PR head. Use
   `gh pr merge 9 --repo kamaubenjamin/benjamin-kamau-portfolio --merge --match-head-commit <reviewed-head>`
   (no `--admin` or auto-merge). Fetch `origin` and verify that the final GitHub
   commit contains the reviewed PR and that its tree matches the validated candidate.
2. In the original repository, temporarily check out the verified merged SHA
   (`git switch --detach <merged-sha>`). Run `npm ci`,
   `npm run cf:business:check`, and `npm run cf:business:deploy`. Do not use the
   personal Worker path. Record the new deployment and version identifiers.
3. Run hosted HTTP, asset/MIME, RSC, footer, Contact, project and Assistant smoke
   checks. Keep GA4 and Web3Forms intercepted unless the corresponding live
   checks are separately approved. Once hosted acceptance passes, fast-forward
   local `main` to the exact deployed SHA (`git switch main`; then
   `git merge --ff-only <deployed-sha>`). Verify local and GitHub main and the
   recorded deployed SHA match. Never reset or discard local changes.

If a hosted regression requires an authorized rollback, confirm the account
and target with `npm run cf:business:check`, then run:

```powershell
npx wrangler rollback 8c23af49-8fd1-464d-a9e7-6e3301d38a90 --config wrangler.business.jsonc --message "Rollback social integration"
```

Verify Worker traffic, hosted assets and runtime afterward. Reconcile Git via
a reviewed revert before any subsequent deployment; do not rewrite main.

### Assistant provider (2026-10-15)

Business configuration pins `CHAT_PROVIDER=groq` and `GROQ_MODEL=openai/gpt-oss-120b`.
Install `GROQ_API_KEY` only as an encrypted business Worker secret. Keep
`GEMINI_API_KEY` and `GEMINI_MODEL` for rollback. No subscription or new service
is introduced; free-tier capacity is limited and uptime is not guaranteed.

Console-confirmed organization/project: BenKai Systems. Organization Free limits:
30 RPM, 1,000 RPD, 8,000 TPM, 200,000 TPD. Authenticated response headers confirm
1,000 requests/day and 8,000 tokens/minute. Project overrides and billing status
are not independently accessible with the inference key. Context capacity is not
daily allowance. Each Groq request allows 1,200 completion tokens, keeps the full
company system prompt, and drops oldest complete history turns above 2,000 UTF-8
bytes. Rate-limit responses are sanitized and never automatically retried.

The legacy `geminiTurns` request/storage field continues counting all provider
answers to preserve the existing four-answer session budget and stored sessions.
Groq analytics use `chat_groq_request` / `chat_groq_answer` with source `groq`;
existing Gemini events remain valid. Include both event pairs in historical queries.

For immediate pre-migration rollback, first run `npm run cf:business:check`, then:

```powershell
npx wrangler rollback d3ea5fc1-088b-48f4-a838-6b5b1f5602f4 --config wrangler.business.jsonc --message "Rollback Groq migration"
```

Also revert the migration commit before the next guarded deployment; otherwise
the pinned business configuration will re-enable Groq. Do not delete either secret.

Acceptance: Worker version `2d6c9984-bc7a-44d4-ab7d-c57a5d364564` returned a
genuine `source: groq` production answer in 1,081 ms. Chrome automation submitted
an open-ended question through the existing UI, observed HTTP 200 / `source: groq`,
confirmed the answer in the rendered DOM, two stored conversation messages and
the legacy session counter incremented to one, with no browser exceptions.
Main pages returned 200; local founder answer, 400 validation, 429 session budget
and 204 analytics checks passed. A 15-second Worker tail observed two `ok`
invocations and no exceptions. Focused tests: 20/20; TypeScript, ESLint and guarded
production build passed. Contact form source is unchanged; built form, endpoint
and public business identifier are preserved. No live enquiry was sent, and
Analytics Engine persisted rows were not independently queried.

Only operate on account `a9968e365a6bee7bb86a380662067095` and Worker
`benkai-systems-business`. Confirm `wrangler whoami` before execution.

Pre-branding release: `b6178646-f8a2-4cdb-b00f-6d2e462576c5`.
It contains the business form identifier and Gemini secret.

From `C:\Data Engineering\benjamin-kamau-portfolio`, the rollback command is:

```powershell
npx wrangler rollback b6178646-f8a2-4cdb-b00f-6d2e462576c5 --config wrangler.business.jsonc --message "Rollback business release"
```

Review the confirmation before applying. Verify active secrets, bindings,
HTTPS pages and Assistant afterwards. Do not deploy the personal configuration.

If a Custom Domain is subsequently attached and must be withdrawn, remove only
that domain association from this business Worker through Settings > Domains &
Routes. Coordinate DNS rollback with the recorded pre-attachment state; do not
change unrelated records, nameservers or DNSSEC.

The original personal Worker remains operational and must not be modified.
No legacy redirect is authorized by this release.