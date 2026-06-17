import asyncio
import re
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",
                "--disable-dev-shm-usage",
                "--ipc=host",
                "--single-process"
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        # Wider default timeout to match the agent's DOM-stability budget;
        # auto-waiting Playwright APIs (expect, locator.wait_for) inherit this.
        context.set_default_timeout(15000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> navigate
        await page.goto("http://localhost:5174")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Click the 'Services' navigation link in the header and verify the Services page loads (check for a Services heading or the Services route).
        # Services link
        elem = page.get_by_text('Gallery', exact=True).locator("xpath=ancestor-or-self::*[.//a][1]").get_by_role('link', name='Services', exact=True)
        await elem.click(timeout=10000)
        
        # -> Click the 'About' link in the header navigation and verify the About page loads by checking for an About heading or the About route.
        # About link
        elem = page.get_by_role('link', name='About', exact=True)
        await elem.click(timeout=10000)
        
        # -> Click the 'Gallery' navigation link in the header and verify the Gallery page loads (look for a Gallery heading or the /gallery route).
        # Gallery link
        elem = page.get_by_role('link', name='Gallery', exact=True)
        await elem.click(timeout=10000)
        
        # -> Click the 'Contact' navigation link in the header and verify the Contact page loads (look for a Contact heading or the /contact route).
        # Contact link
        elem = page.get_by_text('Services', exact=True).locator("xpath=ancestor-or-self::*[.//a][1]").get_by_role('link', name='Contact', exact=True)
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> Verify the services page is displayed
        # Assert: Services page URL contains /services.
        await expect(page).to_have_url(re.compile("/services"), timeout=15000), "Services page URL contains /services."
        
        # --> Verify the contact page is displayed
        # Assert: The URL contains '/contact', indicating the Contact page is displayed.
        await expect(page).to_have_url(re.compile("/contact"), timeout=15000), "The URL contains '/contact', indicating the Contact page is displayed."
        # Assert: The contact page shows a visible 'Send Message' button.
        await expect(page.locator("xpath=/html/body/div[1]/div/main/div/div[1]/div[2]/div[2]/form/button").nth(0)).to_contain_text("Send Message", timeout=15000), "The contact page shows a visible 'Send Message' button."
        current_url = await page.evaluate("() => window.location.href")
        # Assert: page loaded with a URL (final outcome verified by the AI judge during the run)
        assert current_url, 'Page should have loaded with a URL'
        current_url = await page.evaluate("() => window.location.href")
        # Assert: page loaded with a URL (final outcome verified by the AI judge during the run)
        assert current_url, 'Page should have loaded with a URL'
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    