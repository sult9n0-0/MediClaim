const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const readline = require("readline/promises");

const ROOT = path.resolve(__dirname, "..");
const EVIDENCE = path.join(ROOT, "evidence");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = "https://mitre-attack.github.io/attack-navigator/v2/enterprise/";

async function main() {
    fs.mkdirSync(EVIDENCE, { recursive: true });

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

        console.log("Opening MITRE ATT&CK Navigator in Chrome...");

        await page.goto(URL, {
            waitUntil: "domcontentloaded",
            timeout: 90000
        });

        console.log("Waiting for Navigator application...");

        await page.waitForTimeout(10000);

        console.log("Navigator page loaded.");
        console.log("Browser title:", await page.title());

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        await rl.question(
            "\nLoad your MediClaim layer in Chrome. " +
            "Expand the legend if possible. " +
            "When the matrix is visible, press ENTER here..."
        );

        rl.close();

        console.log("\nExtracting rendered page...");

        const result = await page.evaluate(() => {
            const visible = el => {
                const r = el.getBoundingClientRect();
                const s = getComputedStyle(el);
                return r.width > 0 && r.height > 0 &&
                    s.display !== "none" &&
                    s.visibility !== "hidden";
            };

            const elements = [...document.querySelectorAll("body *")]
                .filter(visible);

            const text = document.body.innerText;

            const ids = [...new Set(
                text.match(/\bT\d{4}(?:\.\d{3})?\b/g) || []
            )];

            const tacticNames = [
                "Initial Access", "Execution", "Persistence",
                "Privilege Escalation", "Defense Evasion",
                "Credential Access", "Discovery", "Lateral Movement",
                "Collection", "Command And Control", "Exfiltration", "Impact"
            ];

            const tactics = elements
                .filter(el => tacticNames.includes(
                    (el.innerText || "").trim()
                ))
                .map(el => {
                    const r = el.getBoundingClientRect();
                    return {
                        text: el.innerText.trim(),
                        x: Math.round(r.x),
                        y: Math.round(r.y),
                        width: Math.round(r.width),
                        height: Math.round(r.height)
                    };
                });

            const controls = elements
                .filter(el => ["BUTTON", "A"].includes(el.tagName))
                .map(el => ({
                    tag: el.tagName,
                    text: (el.innerText || "").trim(),
                    ariaLabel: el.getAttribute("aria-label"),
                    title: el.getAttribute("title"),
                    expanded: el.getAttribute("aria-expanded")
                }))
                .filter(x => x.text || x.ariaLabel || x.title);

            const styles = elements.map(el => {
                const r = el.getBoundingClientRect();
                const s = getComputedStyle(el);
                return {
                    tag: el.tagName,
                    text: (el.innerText || "").trim().slice(0, 150),
                    className: String(el.className || ""),
                    backgroundColor: s.backgroundColor,
                    color: s.color,
                    x: Math.round(r.x),
                    y: Math.round(r.y),
                    width: Math.round(r.width),
                    height: Math.round(r.height)
                };
            }).filter(x =>
                x.backgroundColor !== "rgba(0, 0, 0, 0)" &&
                x.backgroundColor !== "transparent"
            );

            return {
                title: document.title,
                url: location.href,
                bodyText: text,
                techniqueIds: ids,
                tactics,
                controls,
                styles
            };
        });

        const output = path.join(
            EVIDENCE,
            "attack-navigator-rendered-audit.json"
        );

        const textOutput = path.join(
            EVIDENCE,
            "attack-navigator-rendered-text.txt"
        );

        fs.writeFileSync(output, JSON.stringify(result, null, 2), "utf8");

        fs.writeFileSync(textOutput, [
            "MITRE ATT&CK NAVIGATOR RENDERED AUDIT",
            "====================================",
            "Title: " + result.title,
            "URL: " + result.url,
            "",
            "TECHNIQUE IDS",
            ...result.techniqueIds,
            "",
            "TACTIC HEADERS",
            ...result.tactics.map(x => x.text),
            "",
            "VISIBLE CONTROLS",
            ...result.controls.map(x => x.tag + " | " + x.text),
            "",
            "FULL PAGE TEXT",
            result.bodyText
        ].join("\n"), "utf8");

        console.log("\n===== AUDIT RESULTS =====");
        console.log("Technique IDs:", result.techniqueIds.length);
        console.log("Tactic labels:", result.tactics.length);
        console.log("Visible controls:", result.controls.length);
        console.log("Text report:", textOutput);
        console.log("DOM report:", output);

    } finally {
        await browser.close();
    }
}

main().catch(error => {
    console.error("\nAUDIT FAILED:", error.message);
    process.exitCode = 1;
});
