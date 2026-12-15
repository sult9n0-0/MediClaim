const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    path.join(process.env.LOCALAPPDATA || "", "Google\\Chrome\\Application\\chrome.exe"),
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

(async () => {
  const mmdPath = path.resolve("diagrams/mediclaim-dfd.mmd");
  const outPng = path.resolve("diagrams/mediclaim-dfd.png");
  const mmdCode = fs.readFileSync(mmdPath, "utf8");
  const executablePath = findBrowserExecutable();

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
  <style>
    body { margin: 24px; background: #ffffff; font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <pre class="mermaid">${mmdCode.replace(/</g, "<")}</pre>
  <script>
    mermaid.initialize({ startOnLoad: true, theme: "default" });
  </script>
</body>
</html>`;

  const launchOpts = { headless: true };
  if (executablePath) {
    launchOpts.executablePath = executablePath;
    console.log("Using browser executable:", executablePath);
  } else {
    console.log("System Chrome/Edge not found at standard paths; trying Playwright default.");
  }

  const browser = await chromium.launch(launchOpts);
  const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.waitForSelector(".mermaid svg", { timeout: 15000 });
  const svgBox = await page.locator(".mermaid svg").boundingBox();
  if (svgBox) {
    await page.locator(".mermaid svg").screenshot({ path: outPng });
  } else {
    await page.screenshot({ path: outPng, fullPage: true });
  }
  await browser.close();
  console.log("Saved DFD PNG:", outPng);
})();
