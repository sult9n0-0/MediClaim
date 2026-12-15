const { chromium } = require("playwright");

async function main() {
    const browser = await chromium.connectOverCDP(
        "http://127.0.0.1:9222"
    );

    const context = browser.contexts()[0];

    if (!context) {
        throw new Error("Dedicated Chrome context not found.");
    }

    const page = await context.newPage();

    console.log("Opening Navigator in dedicated Chrome...");

    await page.goto(
        "https://mitre-attack.github.io/attack-navigator/v2/enterprise/",
        { waitUntil: "domcontentloaded", timeout: 90000 }
    );

    await page.waitForTimeout(5000);

    console.log("Navigator title:", await page.title());
    console.log("Navigator URL:", page.url());

    console.log("Navigator tab is ready. Keep this Chrome window open.");

    await new Promise(resolve => {
        process.stdin.once("data", resolve);
    });

    await browser.close();
}

main().catch(error => {
    console.error("ERROR:", error.message);
    process.exitCode = 1;
});
