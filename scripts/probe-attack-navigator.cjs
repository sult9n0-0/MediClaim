const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const readline = require("readline/promises");

const ROOT = path.resolve(__dirname, "..");
const LAYER = path.join(ROOT, "diagrams", "mediclaim-attack-navigator.json");
const OUTPUT = path.join(ROOT, "evidence", "attack-navigator-dom-probe.json");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const EXPECTED = [
    { id: "T1078", name: "Valid Accounts" },
    { id: "T1133", name: "External Remote Services" },
    { id: "T1018", name: "Remote System Discovery" },
    { id: "T1021", name: "Remote Services" },
    { id: "T1005", name: "Data from Local System" },
    { id: "T1041", name: "Exfiltration Over C2 Channel" },
    { id: "T1059", name: "Command and Scripting Interpreter" },
    { id: "T1486", name: "Data Encrypted for Impact" }
];

async function main() {
    if (!fs.existsSync(LAYER)) throw new Error("Layer JSON missing.");

    const browser = await chromium.launch({
        headless: false,
        executablePath: CHROME,
        args: ["--start-maximized"]
    });

    try {
        const page = await browser.newPage({
            viewport: { width: 1920, height: 1080 }
        });

        await page.goto(
            "https://mitre-attack.github.io/attack-navigator/v2/enterprise/",
            { waitUntil: "domcontentloaded", timeout: 90000 }
        );

        await page.waitForTimeout(8000);

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        await rl.question(
            "\nLoad the MediClaim layer in Navigator. " +
            "Wait until all techniques appear, then press ENTER here..."
        );

        rl.close();

        console.log("Inspecting technique elements...");

        const result = await page.evaluate(expected => {
            const all = [...document.querySelectorAll("body *")];

            function describe(el) {
                const s = getComputedStyle(el);
                const r = el.getBoundingClientRect();

                return {
                    tag: el.tagName,
                    text: (el.innerText || el.textContent || "")
                        .trim().slice(0, 300),
                    className: String(el.className || ""),
                    attributes: [...el.attributes].reduce((o, a) => {
                        o[a.name] = a.value;
                        return o;
                    }, {}),
                    background: s.backgroundColor,
                    color: s.color,
                    border: s.borderColor,
                    bounds: {
                        x: Math.round(r.x),
                        y: Math.round(r.y),
                        width: Math.round(r.width),
                        height: Math.round(r.height)
                    },
                    outerHTML: el.outerHTML.slice(0, 1500)
                };
            }

            return expected.map(item => {
                const matches = all.filter(el =>
                    (el.innerText || el.textContent || "")
                        .trim() === item.name
                );

                const smallest = matches.sort((a, b) => {
                    const ra = a.getBoundingClientRect();
                    const rb = b.getBoundingClientRect();
                    return ra.width * ra.height - rb.width * rb.height;
                });

                const target = smallest[0];

                if (!target) {
                    return {
                        id: item.id,
                        name: item.name,
                        found: false,
                        matches: []
                    };
                }

                const ancestors = [];
                let current = target;

                for (let i = 0; i < 7 && current; i++) {
                    ancestors.push(describe(current));
                    current = current.parentElement;
                }

                return {
                    id: item.id,
                    name: item.name,
                    found: true,
                    matchCount: matches.length,
                    ancestors
                };
            });
        }, EXPECTED);

        fs.writeFileSync(
            OUTPUT,
            JSON.stringify(result, null, 2),
            "utf8"
        );

        console.log("\n===== TECHNIQUE PROBE =====");

        for (const item of result) {
            console.log(
                item.id,
                "|",
                item.name,
                "| Found:",
                item.found
            );
        }

        console.log("\nSaved:", OUTPUT);

    } finally {
        await browser.close();
    }
}

main().catch(error => {
    console.error("\nPROBE FAILED:", error.message);
    process.exitCode = 1;
});
