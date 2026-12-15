const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const OUTPUT = path.resolve(
    __dirname, "..", "evidence", "attack-navigator-style-audit.json"
);

const NAMES = [
    "Valid Accounts",
    "External Remote Services",
    "Remote System Discovery",
    "Remote Services",
    "Data from Local System",
    "Exfiltration Over C2 Channel",
    "Command and Scripting Interpreter",
    "Data Encrypted for Impact"
];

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

        console.log(
            "Load the MediClaim layer, then press ENTER in this terminal."
        );

        await new Promise(resolve => {
            process.stdin.once("data", resolve);
        });

        const result = await page.evaluate(names => {
            return names.map(name => {
                const matches = [...document.querySelectorAll(
                    ".cell.link.noselect.full"
                )].filter(el =>
                    (el.innerText || "").trim() === name
                );

                return {
                    name,
                    matchCount: matches.length,
                    matches: matches.map(cell => {
                        const elements = [
                            cell,
                            ...cell.querySelectorAll("*")
                        ];

                        return {
                            html: cell.outerHTML,
                            elements: elements.map(el => {
                                const s = getComputedStyle(el);

                                return {
                                    tag: el.tagName,
                                    text: (el.innerText || "").trim(),
                                    className: String(el.className || ""),
                                    inlineStyle: el.getAttribute("style"),
                                    backgroundColor: s.backgroundColor,
                                    backgroundImage: s.backgroundImage,
                                    color: s.color,
                                    borderColor: s.borderColor,
                                    outlineColor: s.outlineColor,
                                    boxShadow: s.boxShadow
                                };
                            })
                        };
                    })
                };
            });
        }, NAMES);

        fs.writeFileSync(
            OUTPUT,
            JSON.stringify(result, null, 2),
            "utf8"
        );

        console.log("\nStyle audit saved:", OUTPUT);

        for (const item of result) {
            console.log(
                item.name,
                "| matches:",
                item.matchCount
            );
        }
    } finally {
        await browser.close();
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
