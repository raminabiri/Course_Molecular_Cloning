"""Smoke-test the built offline reader in an isolated Chrome profile."""
import json
from pathlib import Path

from playwright.sync_api import sync_playwright


def check_reader():
    html = Path(__file__).resolve().parents[1] / "portable" / "Molecular-Cloning.html"
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        page = browser.new_page(offline=True)
        page.set_default_timeout(6000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(html.as_uri())
        phases = page.locator(".phase-number")
        assert phases.count() == 15
        total = 0
        for index in range(phases.count()):
            phases.nth(index).click()
            images = page.locator(".lesson .reading img")
            assert images.count() >= 1
            for image in images.all():
                image.evaluate("img => img.decode()")
            total += page.locator(".lesson-list input").count()
            headings = page.locator(".lesson .reading h2")
            assert headings.count() == page.locator(".reader-bar option").count() - 1
        assert total == 86
        page.locator(".figure-preview").first.click()
        page.locator("dialog[open] img").evaluate("img => img.decode()")
        page.keyboard.press("Escape")
        page.locator(".lesson-list summary").click()
        page.locator(".lesson-list input").first.check()
        page.locator(".reader-bar select").select_option("1")
        page.get_by_label("بزرگ‌تر").click()
        assert page.locator(".lesson .reading").evaluate("el => el.style.fontSize") == "110%"
        note = "یادداشت آزمایشی"
        page.locator("#page-note").fill(note)
        page.get_by_text("ثبت مطالعه", exact=True).first.click()
        page.reload()
        page.get_by_text("ادامهٔ مطالعه", exact=True).first.click()
        assert page.locator("#page-note").input_value() == note
        page.locator(".nav-item").filter(has_text="نشان‌ها و یادداشت‌ها").click()
        with page.expect_download() as download:
            page.get_by_text("دریافت پشتیبان JSON").click()
        backup = download.value.path()
        data = json.loads(backup.read_text(encoding="utf-8"))
        assert note in data["notes"].values()
        assert data["read"]
        assert data["lessons"] == ["۱۴٫۱"]
        page.evaluate("localStorage.clear()")
        page.reload()
        page.locator(".nav-item").filter(has_text="نشان‌ها و یادداشت‌ها").click()
        page.on("dialog", lambda dialog: dialog.accept())
        page.locator('input[type="file"]').set_input_files({
            "name": "backup.json", "mimeType": "application/json", "buffer": backup.read_bytes()
        })
        page.get_by_text(note, exact=True).first.wait_for()
        assert not errors, errors
        browser.close()


if __name__ == "__main__":
    check_reader()
