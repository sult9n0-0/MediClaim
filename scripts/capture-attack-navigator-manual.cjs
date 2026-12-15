const { chromium } = require("playwright");
const readline = require("readline/promises");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT = path.join(ROOT, "evidence", "attack-navigator-layer.png");
const LAYER = path.join(ROOT, "diagrams", "mediclaim-attack-navigator.json");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = "https://mitre-attack.github.io/attack-navigator/v2/enterprise/";

async function main() {
    if (!fs.existsSync(LAYER)) {
        throw new Error("MediClaim Navigator JSON not found.");
    }

    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });

    const browser = await chromium.launch({
        headless: false,
        executablePath: CHROME,
        args: ["--start-maximized"]
    });

    try {
        const context = await browser.newContext({
            viewport: { width: 1920, height: 1080 },
            deviceScaleFactor: 1
        });

        const page = await context.newPage();

        console.log("Opening MITRE ATT&CK Navigator...");
        await page.goto(URL, { waitUntil: "domcontentloaded" });

        console.log("\nBROWSER INSTRUCTIONS:");
        console.log("1. Open the Layer menu.");
        console.log("2. Select Open Existing Layer.");
        console.log("3. Select this file:");
        console.log(LAYER);
        console.log("4. Confirm the MediClaim layer appears.");
        console.log("5. Arrange the matrix for your screenshot.");

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        await rl.question(
            "\nWhen the MediClaim layer is loaded and ready, press ENTER here..."
        );

        rl.close();

        console.log("\nCapturing Navigator screenshot...");

        await page.screenshot({
            path: OUTPUT,
            fullPage: true,
            animations: "disabled"
        });

        console.log("\nSCREENSHOT SAVED:");
        console.log(OUTPUT);

        console.log("File size:", fs.statSync(OUTPUT).size, "bytes");
    } finally {
        await browser.close();
    }
}

main().catch(error => {
    console.error("\nAUTOMATION FAILED:", error);
    process.exitCode = 1;
});