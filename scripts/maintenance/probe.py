"""HTTP-only checks: no scripts, cookies, form submissions or analytics beacons."""

import http.client
import time
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree

SITE = "https://benkaisystems.co.ke"
HISTORICAL = "/projects/pair-and-place-website-operations"
DEMOS = {
    "Slim T": "https://slimt.benkaisystems.co.ke/",
    "GymBolt": "https://gymbolt-demo.pages.dev",
    "QuoteFlows": "https://quotes.benkaisystems.co.ke/",
}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *_args, **_kwargs):
        return None


def request(url, method="GET", origin=SITE):
    opener = build_opener(NoRedirect)
    for _ in range(5):
        target = urlsplit(url)
        if target.scheme != "https" or target.username or target.password:
            raise ValueError("Refusing a non-HTTPS or credentialed destination")
        if origin and f"{target.scheme}://{target.netloc}" != origin:
            raise ValueError("Refusing a redirect outside the production origin")
        try:
            response = opener.open(Request(url, method=method, headers={
                "User-Agent": "BenKai-Website-Maintenance/1.0",
            }), timeout=8)
        except HTTPError as error:
            response = error
        with response:
            if response.status in (301, 302, 303, 307, 308):
                url = urljoin(url, response.headers["Location"])
                continue
            return response.status, response.headers.get("Content-Type", ""), response.read(2_000_000)
    raise ValueError("Too many redirects")


def uptime():
    """Require two bad observations before opening an uptime incident."""
    for attempt in range(2):
        try:
            status, mime, body = request(SITE + "/")
            assert status == 200 and "text/html" in mime and b"benkai" in body.lower(), (
                f"Homepage did not return expected HTTPS HTML (HTTP {status})"
            )
            return "Homepage returned expected HTML over verified HTTPS."
        except (AssertionError, OSError, ValueError, http.client.HTTPException):
            if attempt:
                raise
            time.sleep(4)


def pages():
    status, _, body = request(SITE + "/sitemap.xml")
    assert status == 200, f"Sitemap HTTP {status}"
    urls = {node.text for node in ElementTree.fromstring(body).findall(".//{*}loc")}
    required = {SITE + path for path in ("/about", "/services", "/projects", "/contact")}
    assert required <= {url.rstrip("/") for url in urls}, "Main pages missing from the sitemap"
    assert SITE + HISTORICAL not in {url.rstrip("/") for url in urls}, "Historical project is indexed"
    projects = {url for url in urls if url.startswith(SITE + "/projects/")}
    assert projects, "No project pages found in the sitemap"
    for url in sorted(required | projects | {SITE + HISTORICAL}):
        status, mime, body = request(url)
        assert status == 200 and "text/html" in mime and b"<main" in body, f"Invalid page: {url} (HTTP {status})"
        if url.endswith(HISTORICAL):
            assert b"Pair and Place" in body, "Historical project content is missing"
    return f"About, services, projects, contact, {len(projects)} case studies and the historical URL passed."


def assets():
    for path, code, mime in (
        ("/opengraph-image", 200, "image/png"), ("/brand/benkai-mark.png", 200, "image/png"),
        ("/manifest.webmanifest", 200, "json"), ("/robots.txt", 200, "text/plain"),
        ("/not-an-existing-page", 404, "text/html"),
    ):
        status, content_type, body = request(SITE + path)
        assert status == code and mime in content_type, f"Unexpected HTTP {status} / {content_type} at {path}"
        if mime == "image/png":
            assert body.startswith(b"\x89PNG\r\n\x1a\n"), f"Invalid PNG at {path}"
            status, content_type, body = request(SITE + path, "HEAD")
            assert status == code and mime in content_type and not body, f"Invalid HEAD response at {path}"
    return "PNG GET/HEAD, manifest, robots and custom 404 passed."


def demo(name, url):
    status, _, _ = request(url, origin=None)
    assert status == 200, f"{name} returned HTTP {status} ({url})"
    return f"{name} returned HTTP {status} without loading scripts."