const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.log('PAGE ERROR LOG:', msg.text());
        } else {
            console.log('PAGE LOG:', msg.text());
        }
    });
    page.on('pageerror', error => console.log('PAGE EXCEPTION:', error.message));

    const routes = [
        '/employee/manager',
        '/employee/manager/shifts',
        '/employee/manager/performance',
        '/employee/manager/incidents',
        '/employee/manager/map',
        '/employee/manager/inventory',
        '/employee/manager/compliance',
        '/employee/manager/broadcast'
    ];

    for (const route of routes) {
        try {
            await page.goto(`http://localhost:5174${route}`, { waitUntil: 'networkidle2', timeout: 5000 });
            console.log(`Navigated to ${route}`);
            await new Promise(r => setTimeout(r, 500));
        } catch(err) {
            console.log(`Navigation error on ${route}:`, err.message);
        }
    }
    
    await browser.close();
})();
