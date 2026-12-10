"""Track availability incidents on GitHub without credentials beyond GITHUB_TOKEN."""

import argparse
import json
import os
import subprocess

from probe import uptime

BOT = "github-actions[bot]"


def api(path, method="GET", *, fields=None, paginate=False):
    command = ["gh", "api", "--method", method, path]
    if paginate:
        command += ["--paginate", "--slurp"]
    if fields is not None:
        command += ["--input", "-"]
    return json.loads(subprocess.check_output(command, text=True,
                                               input=json.dumps(fields) if fields is not None else None))


def update(call, mark, title, healthy, run_url):
    issues = call("?state=open&per_page=100", paginate=True)
    incident = next((issue for page in issues for issue in page
                     if issue["user"]["login"] == BOT and (issue.get("body") or "").startswith(mark)), None)
    if not healthy and not incident:
        created = call("", "POST", fields={"title": title, "body": (
            f"{mark}\n\nThe homepage failed two HTTPS probes from GitHub Actions. "
            f"If this is not a drill, independently verify the site and inspect DNS, TLS and Cloudflare.\n\n{run_url}"
        )})
        print(f"Failure alert: {created['html_url']}")
    elif healthy and incident:
        path = f"/{incident['number']}"
        note = call(path + "/comments", "POST", fields={"body": f"Recovery: the homepage returned expected HTTPS HTML.\n\n{run_url}"})
        call(path, "PATCH", fields={"state": "closed", "state_reason": "completed"})
        print(f"Recovery alert: {note['html_url']}")
    else:
        print("No change to alert state.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["check", "monitor", "drill"], default="check")
    mode = parser.parse_args().mode
    healthy = True
    try:
        print(uptime(), flush=True)
    except Exception as error:
        print(f"HTTPS probe failed: {error}", flush=True)
        healthy = False
    if mode != "check":
        repo = os.environ["GITHUB_REPOSITORY"]
        run_url = f"{os.environ['GITHUB_SERVER_URL']}/{repo}/actions/runs/{os.environ['GITHUB_RUN_ID']}"

        def call(suffix, *args, **kwargs):
            return api(f"repos/{repo}/issues{suffix}", *args, **kwargs)

        if mode == "drill":
            title = "[TEST ONLY] BenKai uptime notification drill"
            marker = f"<!-- benkai-uptime-test-{os.environ['GITHUB_RUN_ID']} -->"
            update(call, marker, title, False, run_url)
            update(call, marker, title, True, run_url)
        else:
            update(call, "<!-- benkai-production-uptime-v1 -->", "BenKai website HTTPS availability incident", healthy, run_url)
    return 0 if healthy else 1


if __name__ == "__main__":
    raise SystemExit(main())