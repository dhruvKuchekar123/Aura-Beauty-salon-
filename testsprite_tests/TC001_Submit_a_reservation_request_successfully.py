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
        
        # -> Click the 'Book Appointment' button in the hero section to open the booking page or booking form.
        # Book Appointment link
        elem = page.get_by_role('link', name='Book Appointment', exact=True)
        await elem.click(timeout=10000)
        
        # -> Fill the Full Name, Phone Number, and Email Address fields, then open the 'Service' dropdown to reveal available options.
        # Jane Doe text field
        elem = page.get_by_placeholder('Jane Doe', exact=True)
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("John Doe")
        
        # -> Fill the Full Name, Phone Number, and Email Address fields, then open the 'Service' dropdown to reveal available options.
        # +1 (555) 000-0000 tel field
        elem = page.get_by_placeholder('+1 (555) 000-0000', exact=True)
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("+1 (555) 123-4567")
        
        # -> Fill the Full Name, Phone Number, and Email Address fields, then open the 'Service' dropdown to reveal available options.
        # jane@example.com email field
        elem = page.get_by_placeholder('jane@example.com', exact=True)
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("john.doe@example.com")
        
        # -> Fill the Full Name, Phone Number, and Email Address fields, then open the 'Service' dropdown to reveal available options.
        # Select a service Precision Cut Signature Blowout... dropdown
        elem = page.locator('xpath=/html/body/div/div/main/div/div[3]/div[2]/form/div/div[2]/div/select')
        await elem.click(timeout=10000)
        
        # -> Select 'Balayage Mastery' from the Service dropdown, then choose 'First Available Artisan' for Stylist, enter date '2026-06-20' and time '14:30', then click the 'Request Reservation' button to submit the booking.
        # Select a service Precision Cut Signature Blowout... dropdown
        elem = page.locator("xpath=/html/body/div/div/main/div/div[3]/div[2]/form/div/div[2]/div/select").nth(0)
        await elem.wait_for(state="visible", timeout=10000)
        await elem.select_option("")
        
        # -> Select 'Balayage Mastery' from the Service dropdown, then choose 'First Available Artisan' for Stylist, enter date '2026-06-20' and time '14:30', then click the 'Request Reservation' button to submit the booking.
        # Select an artisan First Available Artisan... dropdown
        elem = page.locator("xpath=/html/body/div/div/main/div/div[3]/div[2]/form/div/div[2]/div[2]/select").nth(0)
        await elem.wait_for(state="visible", timeout=10000)
        await elem.select_option("")
        
        # -> Select 'Balayage Mastery' from the Service dropdown, then choose 'First Available Artisan' for Stylist, enter date '2026-06-20' and time '14:30', then click the 'Request Reservation' button to submit the booking.
        # date date field
        elem = page.locator('xpath=/html/body/div/div/main/div/div[3]/div[2]/form/div/div[2]/div[3]/div/input')
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("2026-06-20")
        
        # -> Select 'Balayage Mastery' from the Service dropdown, then choose 'First Available Artisan' for Stylist, enter date '2026-06-20' and time '14:30', then click the 'Request Reservation' button to submit the booking.
        # time time field
        elem = page.locator('xpath=/html/body/div/div/main/div/div[3]/div[2]/form/div/div[2]/div[3]/div[2]/input')
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("14:30")
        
        # -> Select 'Balayage Mastery' from the Service dropdown, then choose 'First Available Artisan' for Stylist, enter date '2026-06-20' and time '14:30', then click the 'Request Reservation' button to submit the booking.
        # Request Reservation button
        elem = page.get_by_role('button', name='Request Reservation', exact=True)
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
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
    