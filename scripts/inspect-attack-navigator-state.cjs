const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const readline = require("readline/promises");

async function main() {
    const browser = await chromium.launch({
        headless: false,
        executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
    });

    try {
        const page = await browser.newPage();

        await page.goto(
            "https://mitre-attack.github.io/attack-navigator/v2/enterprise/",
            { waitUntil: "domcontentloaded" }
        );

        await page.waitForTimeout(7000);

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        await rl.question(
            "Load the MediClaim layer and press ENTER here..."
        );
        rl.close();

        const result = await page.evaluate(() => {
            const elements = [...document.querySelectorAll(
                "technique-cell, .cell, [class*=technique]"
            )];

            return {
                url: location.href,
                title: document.title,
                techniqueElements: elements.map(el => ({
                    tag: el.tagName,
                    className: String(el.className || ""),
                    text: (el.innerText || "").trim().slice(0, 200),
                    attributes: [...el.attributes].reduce((obj, a) => {
                        obj[a.name] = a.value;
                        return obj;
                    }, {}),
                    html: el.outerHTML.slice(0, 2000)
                })),
                storageKeys: Object.keys(localStorage),
                bodyText: document.body.innerText.slice(0, 5000)
            };
        });

        const output = path.resolve(
            __dirname, "..", "evidence",
            "attack-navigator-layer-state.json"
        );

        fs.writeFileSync(
            output,
            JSON.stringify(result, null, 2),
            "utf8"
        );

        console.log("Saved:", output);
        console.log("Technique elements:", result.techniqueElements.length);
        console.log("Storage keys:", result.storageKeys);

    } finally {
        await browser.close();
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
