"""Automated browser checks for the TSIS #01 site.

Usage: python tests/check_site.py URL
Example: python tests/check_site.py http://localhost:8000/
"""
import asyncio
import sys

from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000/"
SECTIONS = ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"]
results = []


def check(test_id, name, ok, detail=""):
    results.append((test_id, name, ok, detail))
    print(f"{test_id:6} {'PASS' if ok else 'FAIL'}  {name}  {detail}")


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(**({"executable_path": sys.argv[2]} if len(sys.argv) > 2 else {}))

        # ---------- desktop ----------
        page = await browser.new_page(viewport={"width": 1280, "height": 800})
        errors, bad_responses, http_requests = [], [], []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("response", lambda r: bad_responses.append(f"{r.status} {r.url}") if r.status >= 400 else None)
        page.on("request", lambda r: http_requests.append(r.url) if r.url.startswith("http://") and "localhost" not in r.url and "127.0.0.1" not in r.url else None)
        await page.goto(URL)
        await page.evaluate("try { localStorage.clear() } catch (e) {}")
        await page.reload()

        dicts = await page.evaluate("TRANSLATIONS")

        for code, test_id in [("ru", "A-01"), ("kk", "A-02"), ("en", "A-03")]:
            await page.click(f'[data-testid="lang-{code}"]')
            lang = await page.evaluate("document.documentElement.lang")
            texts = await page.evaluate(
                "[...document.querySelectorAll('[data-i18n]')].map(e => [e.dataset.i18n, e.textContent])"
            )
            wrong = [k for k, t in texts if dicts[code].get(k) != t]
            title_ok = (await page.title()) == dicts[code]["meta.title"]
            check(test_id, f"switch to {code}", lang == code and not wrong and title_ok,
                  f"lang={lang} wrong={wrong[:3]} title_ok={title_ok}")

        missing = [s for s in SECTIONS if await page.query_selector(f'[data-section="{s}"]') is None]
        check("A-04", "all data-section blocks exist", not missing, f"missing={missing}")

        charset = await page.query_selector('meta[charset="utf-8"]')
        viewport = await page.query_selector('meta[name="viewport"]')
        title = await page.title()
        check("A-05", "charset, viewport and title", bool(charset and viewport and len(title) > 10), title)

        # screenshots use loading="lazy": scroll them into view so the browser loads them
        for img in await page.query_selector_all("img"):
            await img.scroll_into_view_if_needed()
        await page.wait_for_load_state("networkidle")
        no_alt = await page.evaluate("[...document.images].filter(i => !i.alt || !i.alt.trim()).length")
        broken_img = await page.evaluate("[...document.images].filter(i => !i.complete || i.naturalWidth === 0).length")
        check("A-06", "images have alt and load", no_alt == 0 and broken_img == 0, f"no_alt={no_alt} broken={broken_img}")

        # language is remembered
        await page.click('[data-testid="lang-ru"]')
        await page.reload()
        check("A-07", "language remembered after reload",
              await page.evaluate("document.documentElement.lang") == "ru")

        html = await page.content()
        private = [w for w in ["+7", "@gmail", "@mail", "@kbtu", "GPA"] if w in html]
        check("A-08", "no private data in page", not private, f"found={private}")

        ext_links = await page.evaluate("[...document.querySelectorAll('a[href^=\"http\"]')].map(a => a.href)")
        insecure = [l for l in ext_links if l.startswith("http://")]
        check("A-09", "external links use https", not insecure, f"links={ext_links}")

        no_rel = await page.evaluate("[...document.querySelectorAll('a[target=_blank]')].filter(a => !(a.rel || '').includes('noopener')).length")
        check("A-13", "new-tab links have rel=noopener", no_rel == 0, f"missing={no_rel}")

        # ---------- mobile ----------
        mobile = await browser.new_page(viewport={"width": 375, "height": 740})
        await mobile.goto(URL)
        for code in ["kk", "ru", "en"]:
            await mobile.click(f'[data-testid="lang-{code}"]')
            width = await mobile.evaluate("document.documentElement.scrollWidth")
            check("A-10" + code, f"no horizontal scroll at 375 px ({code})", width <= 375, f"scrollWidth={width}")

        # tablet width: header must also fit
        tablet = await browser.new_page(viewport={"width": 768, "height": 1024})
        await tablet.goto(URL)
        widths = []
        for code in ["kk", "ru", "en"]:
            await tablet.click(f'[data-testid="lang-{code}"]')
            widths.append(await tablet.evaluate("document.documentElement.scrollWidth"))
        check("A-14", "no horizontal scroll at 768 px (kk/ru/en)", max(widths) <= 768, f"scrollWidth={widths}")

        await mobile.click('[data-testid="menu"]')
        await mobile.click('#nav a[href="#projects"]')
        await mobile.wait_for_timeout(800)
        top = await mobile.evaluate("document.getElementById('projects').getBoundingClientRect().top")
        menu_closed = await mobile.evaluate("!document.getElementById('nav').classList.contains('nav--open')")
        check("A-11", "mobile menu goes to Projects and closes", abs(top) < 120 and menu_closed,
              f"top={top:.0f} closed={menu_closed}")

        check("A-12", "no console errors, no 4xx/5xx, no http requests",
              not errors and not bad_responses and not http_requests,
              f"errors={errors} bad={bad_responses} http={http_requests}")

        await browser.close()

    failed = [r for r in results if not r[2]]
    print(f"\n{len(results) - len(failed)} passed, {len(failed)} failed")
    sys.exit(1 if failed else 0)


asyncio.run(main())
