"""Run the same checks locally or in Actions; emit a versioned JSON and Markdown report."""

import json
import os
import shutil
import subprocess
import traceback
from datetime import datetime, timezone
from pathlib import Path

from probe import DEMOS, assets, demo, pages, uptime


def commands(*commands_to_run):
    for command in commands_to_run:
        argv = command.split()
        argv[0] = shutil.which(argv[0]) or argv[0]
        print(f"\n> {command}", flush=True)
        subprocess.run(argv, check=True, timeout=300)
    return "Passed."


def toolchain():
    npm = shutil.which("npm") or "npm"
    expected_node = Path(".node-version").read_text().strip()
    expected_npm = json.loads(Path("package.json").read_text())["engines"]["npm"]
    for executable, expected in (("node", f"v{expected_node}"), (npm, expected_npm)):
        actual = subprocess.check_output([executable, "--version"], text=True, timeout=30).strip()
        assert actual == expected, f"Toolchain mismatch: expected {expected}, got {actual}"
    commands("npm ci --no-audit --no-fund")
    return f"Node {expected_node}, npm {expected_npm}, and lockfile installation passed."


def browser_check(width, theme):
    from playwright.sync_api import sync_playwright
    from browser import check

    with sync_playwright() as playwright, playwright.chromium.launch() as chromium:
        return check(chromium, width, theme)


def main():
    results, timings = [], {}

    def record(name, severity, impact, action, check):
        try:
            row = {"status": "pass", "detail": check()}
        except Exception as error:
            frame = traceback.extract_tb(error.__traceback__)[-1]
            location = f"{Path(frame.filename).name}:{frame.lineno}"
            row = {"status": "fail", "detail": " ".join(f"{location} {type(error).__name__}: {error}".split())[:500]}
        results.append(dict(row, name=name, severity=severity, impact=impact, action=action))
        print(f"{row['status'].upper()} {name}: {row['detail']}", flush=True)
        return row['status'] == 'pass'

    record("Production HTTPS", "critical", "Visitors may not reach the business website.", "Check DNS, TLS and Worker status.", uptime)
    record("Internal pages and sitemap", "critical", "Visitors or search engines may miss services, case studies or contact.", "Inspect affected routes and sitemap.", pages)
    record("Website assets and 404", "warning", "Brand images or link previews may be incomplete.", "Inspect the reported asset and response.", assets)
    browser_ready = os.getenv("BROWSER_SETUP") != "failure"
    for width, theme in ((390, "light"), (1440, "dark")):
        def interaction():
            if not browser_ready:
                raise RuntimeError("Not checked: Chromium setup failed on the runner")
            timings[str(width)] = browser_check(width, theme)
            return "Navigation, project links, grounded Assistant, mocked contact and offline analytics passed."

        record(f"Browser journey ({width}px {theme})", "critical" if browser_ready else "warning",
               "Visitors may be unable to explore work or start an enquiry." if browser_ready else "Visitor interactions were not verified.",
               "Inspect the browser/setup logs; never submit a synthetic enquiry to production.", interaction)

    def performance():
        assert timings, "No successful browser navigation to measure"
        assert max(timings.values()) <= 2500, f"Synthetic homepage response-start exceeded 2500 ms: {timings}"
        return f"Synthetic homepage response-start (ms): {timings}; budget 2500 ms."

    record("Basic performance", "warning", "Slow initial responses can discourage visitors.", "Retest and investigate sustained latency; this is not field Core Web Vitals.", performance)
    for name, url in DEMOS.items():
        record(f"External destination: {name}", "warning", "This external destination may be unavailable; it is not a BenKai website outage.", "Check the linked destination with its owner.", lambda: demo(name, url))

    def prerequisites_missing():
        raise RuntimeError("Skipped because pinned toolchain or locked install failed")

    ready = record("Pinned toolchain and locked install", "warning", "Repository integrity could not be validated.", "Check pinned Node/npm and npm registry access.", toolchain)
    for name, action, checks in (
        ("Full dependency security audit", "Review dependency advisories or registry errors.", ("npm audit --audit-level=low",)),
        ("Production dependency security audit", "Prioritize confirmed runtime advisories.", ("npm audit --omit=dev --audit-level=low",)),
        ("Repository lint and unit tests", "Review lint, RSC and Assistant regression logs.", ("npm run lint", "node --test scripts/normalize-rsc-export.test.mjs src/lib/chat/provider-response.test.mjs src/lib/chat/reliability.test.mjs")),
        ("Business build and typecheck", "Review the static production build and type errors before the next release.", ("npm run cf:business:build", "npm exec --no -- tsc --noEmit")),
    ):
        record(name, "warning", "The repository may not be ready for its next release; this is not evidence of a current outage.", action, lambda: commands(*checks) if ready else prerequisites_missing())

    failed = [r for r in results if r["status"] == "fail"]
    health = "Critical" if any(r["severity"] == "critical" for r in failed) else "Needs Attention" if failed else "Healthy"
    report = {
        "schema_version": 1, "checked_at_utc": datetime.now(timezone.utc).isoformat(),
        "repository_sha": os.getenv("GITHUB_SHA") or subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip(),
        "run_id": os.getenv("GITHUB_RUN_ID"), "health": health, "checks": results,
        "metrics": {"homepage_response_start_ms_by_width": timings},
    }
    lines = [f"# BenKai website health: {health}", "", "## What is working"]
    lines += [f"- {r['name']}: {r['detail']}" for r in results if r["status"] == "pass"] or ["- No checks passed."]
    lines += ["", "## What is failing"] + ([f"- {r['name']}: {r['detail']}" for r in failed] or ["- Nothing failed."])
    lines += ["", "## Business impact"] + ([f"- {r['name']}: {r['impact']}" for r in failed] or ["- No impact found by these checks."])
    lines += ["", "## Action required"] + ([f"- {r['name']}: {r['action']}" for r in failed] or ["- No action required."])
    lines += ["", "Contact and analytics delivery are intentionally not tested; Assistant provider calls are not made.", ""]
    out = Path(os.environ.get("HEALTH_REPORT_DIR", "maintenance-report"))
    out.mkdir(parents=True, exist_ok=True)
    (out / "health.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    (out / "health.md").write_text("\n".join(lines), encoding="utf-8")
    if summary := os.getenv("GITHUB_STEP_SUMMARY"):
        with open(summary, "a", encoding="utf-8") as stream:
            stream.write("\n".join(lines))
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())