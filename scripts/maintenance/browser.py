"""Adapted from the PR #10 hosted acceptance and local social/contact smoke tests."""

import re
from urllib.parse import urljoin, urlsplit

from playwright.sync_api import expect

from probe import DEMOS, HISTORICAL, SITE

GA_ID = "G-QFVSKC0BD3"
SLIM = "/projects/slim-t-artist-website"
GYM = "/projects/gymbolt-gym-management-system"
PROMPT = "Show me your projects"
BEACON = re.compile(r'<script\b(?=[^>]*\bsrc\s*=\s*[\'"]https://static\.cloudflareinsights\.com/beacon\.min\.js)[^>]*>\s*</script>', re.I)


def check(browser, width, theme):
    mobile = width < 500
    with browser.new_context(viewport={"width": width, "height": 900}, is_mobile=mobile,
                             has_touch=mobile, reduced_motion="reduce", service_workers="block") as context:
        errors, broken, rsc, posts, chat = [], [], [], [], []
        success = False

        def intercept(route):
            req = route.request
            url = req.url
            if url == f"https://www.googletagmanager.com/gtag/js?id={GA_ID}":
                route.fulfill(body="/* intercepted GA4 */", content_type="application/javascript")
            elif url.rstrip("/") in {link.rstrip("/") for link in DEMOS.values()} and req.method == "GET":
                route.fulfill(body="Intercepted project destination", content_type="text/plain")
            elif url == "https://api.web3forms.com/submit" and req.method == "POST":
                posts.append(req.post_data_json)
                route.fulfill(json={"success": success}, headers={"Access-Control-Allow-Origin": SITE})
            elif url == SITE + "/api/chat/analytics":
                route.fulfill(status=204)
            elif url == SITE + "/api/chat" and req.method == "POST":
                # Never forward browser metadata, history or arbitrary prompts. In this Worker,
                # no session ID means no analytics and a full budget counter blocks provider fallback.
                payload = req.post_data_json
                if payload.get("messages", [])[-1:] != [{"role": "user", "content": PROMPT}]:
                    route.abort()
                    return
                chat.append(PROMPT)
                response = route.fetch(post_data={"messages": [{"role": "user", "content": PROMPT}],
                                                  "metadata": {"geminiTurns": 4}}, max_redirects=0, timeout=8000)
                if 300 <= response.status < 400:
                    route.abort()
                else:
                    route.fulfill(response=response)
            elif url.startswith(SITE + "/") and req.method in ("GET", "HEAD"):
                response = route.fetch(max_redirects=0, timeout=10000)
                location = response.headers.get("location")
                if location and not urljoin(url, location).startswith(SITE + "/"):
                    route.abort()
                elif req.resource_type == "document" and "text/html" in response.headers.get("content-type", ""):
                    route.fulfill(response=response, body=BEACON.sub("", response.text()))
                else:
                    route.fulfill(response=response)
            else:
                # Deny all other outbound requests, including pixels and beacons.
                route.abort()

        context.route("**/*", intercept)
        context.add_init_script(f"localStorage.setItem('benkai-site-theme', '{theme}')")
        page = context.new_page()
        page.set_default_timeout(8000)
        page.on("pageerror", lambda error: errors.append(type(error).__name__))

        def on_response(response):
            if response.url.startswith(SITE + "/") and response.status >= 400:
                broken.append((urlsplit(response.url).path, response.status))
            if response.request.headers.get("rsc") == "1":
                rsc.append((urlsplit(response.url).path, response.status, response.headers.get("content-type", "")))

        page.on("response", on_response)

        def analytics_config():
            page.wait_for_function("typeof window.gtag === 'function'")
            expect(page.locator('script[src*="googletagmanager.com/gtag/js"]')).to_have_count(1)
            assert page.evaluate("id => dataLayer.filter(e => e[0] === 'config' && e[1] === id).length", GA_ID) == 1

        def events(name):
            return page.evaluate("n => dataLayer.filter(e => e[0] === 'event' && e[1] === n).map(e => e[2])", name)

        def open_demo(locator, name):
            with page.expect_popup() as popup:
                locator.click()
            tab = popup.value
            tab.wait_for_load_state()
            assert tab.url.rstrip("/") == DEMOS[name].rstrip("/")
            tab.close()

        assert page.goto(SITE).ok, "Homepage could not load in Chromium"
        response_start = round(page.evaluate("performance.getEntriesByType('navigation')[0].responseStart"))
        analytics_config()
        page.evaluate("window.__healthNav = true")

        def navigate(path):
            if mobile:
                page.get_by_role("button", name="Open menu").click()
            name = "Mobile navigation" if mobile else "Primary navigation"
            page.get_by_role("navigation", name=name).locator(f'a[href="{path}"]').click()
            expect(page).to_have_url(SITE + path)
            assert page.evaluate("window.__healthNav === true"), "Navigation performed a full reload"
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Horizontal overflow"

        navigate("/projects")
        page.wait_for_function("theme => (document.documentElement.dataset.theme || 'dark') === theme", arg=theme)
        cards = page.locator('article:has(a[href^="/projects/"])')
        expect(cards.first).to_be_visible()
        expect(cards.locator(f'a[href="{HISTORICAL}"]')).to_have_count(0)
        expect(cards.get_by_role("link", name=re.compile("Open QuoteFlows"))).to_have_attribute("href", DEMOS["QuoteFlows"])
        open_demo(cards.locator(f'a[href="{DEMOS["Slim T"]}"]'), "Slim T")
        assert not events("project_demo_click"), "Slim T website click was classified as a demo"
        cards.locator(f'a[href="{SLIM}"]').click()
        expect(page).to_have_url(SITE + SLIM)
        expect(page.locator("main")).to_contain_text("Slim T")
        page.go_back()
        expect(page).to_have_url(SITE + "/projects")
        open_demo(cards.locator(f'a[href^="{DEMOS["GymBolt"]}"]'), "GymBolt")
        page.wait_for_function("slug => window.dataLayer.some(e => e[0] === 'event' && e[1] === 'project_demo_click' && e[2]?.project_slug === slug)", arg=GYM.rsplit("/", 1)[-1])
        cards.locator(f'a[href="{GYM}"]').click()
        expect(page).to_have_url(SITE + GYM)
        expect(page.locator("main")).to_contain_text("GymBolt")

        page.get_by_role("button", name="Open Benkai Assistant").click()
        page.locator("#benkai-assistant-input").fill(PROMPT)
        with page.expect_response(lambda response: response.url == SITE + "/api/chat") as result:
            page.get_by_role("button", name="Send message").click()
        assert result.value.ok and result.value.json().get("source") == "local_grounded" and chat == [PROMPT], "Assistant did not return one grounded answer"
        message = result.value.json()["message"]
        assert "Slim T" in message
        expect(page.get_by_text("The selected work includes:", exact=False).last).to_be_visible()
        page.get_by_role("button", name="Close Benkai Assistant", exact=True).click()

        navigate("/contact")
        analytics_config()
        submit = page.locator('form button[type="submit"]')
        submit.click()
        expect(page.get_by_text("Name is required")).to_be_visible()
        assert not posts
        page.locator("#form-name").fill("Portfolio QA")
        page.locator("#form-contact").fill("qa@example.test")
        page.locator("#form-service").select_option(index=1)
        page.locator("#form-process").fill("Fixture only; no real submission.")
        submit.click()
        expect(page.get_by_text(re.compile("Unable to send your message"))).to_be_visible()
        assert not events("generate_lead")
        success = True
        submit.click()
        expect(page.get_by_text(re.compile("Your message has been sent"))).to_be_visible()
        page.wait_for_function("window.dataLayer.filter(e => e[0] === 'event' && e[1] === 'generate_lead').length === 1")
        leads = events("generate_lead")
        assert len(posts) == 2 and len(leads) == 1 and "qa@example.test" not in str(leads), "Expected two intercepted contact attempts and one anonymous lead event"
        assert not errors and not broken, f"Browser errors: {errors}; HTTP errors: {broken}"
        assert any(path.startswith("/projects") and status == 200 and "text/html" not in mime
                   for path, status, mime in rsc), "Project prefetch/client navigation response missing"

        # Routing disables cache, so this is a generous synthetic signal, not field Core Web Vitals.
        return response_start