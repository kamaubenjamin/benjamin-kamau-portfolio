# BenKai website maintenance

## Schedule and reports

- **Website health** runs every other Monday at 06:17 UTC (09:17 East Africa Time), anchored to December 14, 2026. The weekly trigger checks the date; the full suite runs on alternate weeks. Use **Actions → Website health → Run workflow** on `main` for an immediate check. A maintenance PR runs the same jobs before merge.
- **Website uptime** checks the production HTTPS homepage hourly at minute 23, retrying once before declaring an outage. It opens one GitHub issue per outage. The first successful probe posts a recovery comment and closes the issue. This is hourly, single-location monitoring, not a real-time SLA. GitHub can delay or drop scheduled runs and disables public-repo schedules after 60 days without repository activity; re-enable both workflows in Actions if needed.
- The health run summary and `website-health` artifact contain `health.md` (business report) and `health.json` (schema v1; retained 30 days). Use `gh run download RUN_ID --name website-health` to get the report for ChatGPT. A non-healthy report fails the workflow so it can notify the workflow's scheduled actor.

## How to read it

- **Healthy:** all checks passed. **Needs Attention:** an external destination, asset, synthetic speed budget, dependency audit, build or tooling check needs review. **Critical:** a first-party HTTPS, internal route or browser journey check failed; independently verify before escalating.
- The suite checks the main pages, sitemap-listed case studies and historical URL; mobile light and desktop dark browser journeys; and HTTP availability of Slim T, GymBolt and QuoteFlows separately. HTTP probes do not load tracking scripts. The performance budget is 2.5 seconds for synthetic homepage response start; it is not a field Core Web Vitals measurement.
- The form and GA4 configuration/events are tested with interception: no enquiry or analytics event is transmitted. The Assistant test uses one known grounded prompt per viewport, removes the analytics session ID, and sets the provider counter to its limit to prevent fallback calls. These tests do not certify third-party delivery or AI provider availability.
- Repository checks reuse the pinned Node/npm, lockfile, lint, RSC and Assistant tests, production build/typecheck and both dependency audits. They do not deploy or apply fixes. Standard Actions runners in this public repository are free; no additional services or subscriptions are required.

## Owner notification setup

1. In the repository's **Watch** menu, subscribe to **Issues** (or all activity). In GitHub **Settings → Notifications**, enable email for **Watching** and **Actions** as desired; disable **Only notify for failed workflows** if success emails are wanted. Scheduled Actions notifications go to the actor who last changed the cron or re-enabled the schedule.
2. On `main` run **Actions → Website uptime → Run workflow** with **notification_drill** enabled. It checks the live homepage, opens a clearly labeled `TEST ONLY` issue, adds a recovery comment and closes it, without touching actual incident issues. Confirm that both alerts reach the intended inbox; an issue/comment URL does not prove email delivery.
3. Review the health report and any active incident issue. Follow **Action required** and re-run the monitor after investigating. No automatic application changes or deploys are performed.