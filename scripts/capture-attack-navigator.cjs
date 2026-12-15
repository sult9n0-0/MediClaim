const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = process.cwd();
const LAYER = path.join(ROOT, "diagrams", "mediclaim-attack-navigator.json");
const EVIDENCE = path.join(ROOT, "evidence");
const SCREENSHOT = path.join(EVIDENCE, "attack-navigator-layer.png");
const NAVIGATOR = "https://mitre-attack.github.io/attack-navigator/v2/enterprise/";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function main() {
    if (!fs.existsSync(LAYER)) throw new Error("Navigator JSON not found.");
    if (!fs.existsSync(CHROME)) throw new Error("Chrome not found.");

    const layer = JSON.parse(fs.readFileSync(LAYER, "utf8").replace(/^\uFEFF/, ""));
    fs.mkdirSync(EVIDENCE, { recursive: true });

    const server = http.createServer((req, res) => {
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
        res.setHeader("Cache-Control", "no-store");

        if (req.method === "OPTIONS") {
            res.writeHead(204);
            return res.end();
        }

        if (req.url === "/layer.json") {
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify(layer));
        }

        res.writeHead(404);
        res.end("Not found");
    });

    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));

    const port = server.address().port;
    const layerUrl = `http://127.0.0.1:${port}/layer.json`;
    const browser = await chromium.launch({
        headless: false,
        executablePath: CHROME,
        args: ["--start-maximized"]
    });

    try {
        const page = await browser.newPage({
            viewport: { width: 2560, height: 1600 },
            deviceScaleFactor: 1
        });

        page.on("pageerror", error => {
            console.error("Browser page error:", error.message);
        });

        const target = NAVIGATOR + "#layerURL=" + encodeURIComponent(layerUrl);

        console.log("Opening MITRE ATT&CK Navigator...");
        await page.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });

        console.log("Waiting for MediClaim layer to load...");

        await page.waitForFunction(
            name => document.body.innerText.includes(name),
            layer.name,
            { timeout: 120000 }
        );

        await page.waitForTimeout(5000);

        const bodyText = await page.locator("body").innerText();

        if (!bodyText.includes("MITRE ATT&CK")) {
            console.log("Warning: Navigator heading not detected.");
        }

        await page.screenshot({
            path: SCREENSHOT,
            fullPage: true,
            animations: "disabled"
        });

        const stat = fs.statSync(SCREENSHOT);

        console.log("\n===== AUTOMATION RESULT =====");
        console.log("Layer:", layer.name);
        console.log("Techniques:", layer.techniques.length);
        console.log("Screenshot:", SCREENSHOT);
        console.log("Screenshot bytes:", stat.size);

        if (stat.size === 0) throw new Error("Screenshot is empty.");

        console.log("\nSUCCESS: Layer detected and screenshot captured.");
    } finally {
        await browser.close();
        await new Promise(resolve => server.close(resolve));
    }
}

main().catch(error => {
    console.error("\nAUTOMATION FAILED:", error);
    process.exitCode = 1;
});