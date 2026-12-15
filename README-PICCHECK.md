# PicCheck — Setup and Usage Guide

## 1. What is PicCheck?

PicCheck is a browser-based image inspection automation tool that uses Google Gemini through Playwright and an existing Chrome session.

It automates the following workflow:

1. Connects to Chrome through its local debugging endpoint (CDP).
2. Opens Google Gemini.
3. Uploads a local image.
4. Enters an inspection prompt.
5. Submits the prompt.
6. Waits for Gemini to generate its response.
7. Captures the response.
8. Saves the result as a text report.

PicCheck does not require a Gemini API key or a paid API subscription. It uses the Gemini website through the browser session.

## 2. Project files

| File | Purpose |
|---|---|
| `scripts/Start-PicCheck.ps1` | Starts the dedicated Chrome profile and enables CDP. |
| `scripts/piccheck.cjs` | Runs the image upload and Gemini inspection workflow. |
| `evidence/piccheck-latest-report.txt` | Stores the latest captured Gemini response. |

The Chrome profile is stored separately at:

`%LOCALAPPDATA%\PicCheckChrome`

This allows the PicCheck browser session to retain its own login state.

## 3. Prerequisites

Before running PicCheck, ensure that:

- Node.js is installed.
- Project dependencies are installed.
- Playwright is available in the project.
- Google Chrome is installed.
- You have access to Gemini.
- The image you want to inspect exists locally.

If project dependencies have not been installed, run:

```powershell
npm install
```

If Playwright is not already included in the project dependencies, install it with:

```powershell
npm install playwright
```

## 4. First-time setup

The first time PicCheck is used, its dedicated Chrome profile must be authenticated.

### Step 1 — Start the Chrome profile

From the project root:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\Start-PicCheck.ps1
```

This script:

- Checks whether the Chrome debugging endpoint is already running.
- Creates the dedicated Chrome profile if necessary.
- Starts Chrome with remote debugging enabled on port `9222`.
- Opens Gemini.
- Checks whether the debugging endpoint becomes available.

Expected successful output:

```text
Started dedicated PicCheck Chrome profile.
Sign in to Gemini in this Chrome window if needed.
Waiting for Chrome debugging endpoint...
Chrome connected:
Chrome/159.0.8154.58
```

The Chrome version may differ.

### Step 2 — Sign in to Gemini

In the dedicated Chrome window:

1. Open Gemini if it is not already open.
2. Sign in to your Google account.
3. Complete any authentication or verification steps.
4. Confirm that the Gemini chat interface loads.

This is a one-time setup unless the session expires or authentication is reset.

**Important:** Sign in using the dedicated PicCheck Chrome profile, not your ordinary Chrome profile.

## 5. Normal usage

### Step 1 — Open PowerShell

Navigate to the project directory:

```powershell
cd C:\Users\sulth\Desktop\MediClaim
```

### Step 2 — Start the browser session

Run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\Start-PicCheck.ps1
```

Run this when starting a new PicCheck session, such as after restarting Windows or closing the dedicated Chrome instance.

If the debugging endpoint is already running, the script should detect it rather than starting another instance.

### Step 3 — Run PicCheck

General command syntax:

```powershell
node .\scripts\piccheck.cjs "IMAGE_PATH" "INSPECTION_PROMPT"
```

The command accepts two arguments:

| Argument | Description |
|---|---|
| `IMAGE_PATH` | Path to the local image being inspected. |
| `INSPECTION_PROMPT` | Instructions describing what Gemini should inspect. |

The script joins all remaining command-line arguments into one prompt string.

## 6. Passing image paths

### Example A — Image inside the evidence folder

```powershell
node .\scripts\piccheck.cjs ".\evidence\attack-navigator-layer.png" "Describe this screenshot."
```

### Example B — Absolute image path

```powershell
node .\scripts\piccheck.cjs "C:\Users\sulth\Desktop\sample.png" "Inspect this image."
```

### Example C — Image in another directory

```powershell
node .\scripts\piccheck.cjs ".\screenshots\dashboard.jpg" "Identify all visible interface elements."
```

Always quote paths containing spaces.

## 7. Passing inspection prompts

The second argument is the inspection prompt.

It determines what Gemini should extract or verify.

### Example A — General image inspection

```powershell
node .\scripts\piccheck.cjs ".\evidence\attack-navigator-layer.png" "Describe everything visible in this screenshot. Identify text, colours, labels, and visible errors."
```

### Example B — MITRE ATT&CK inspection

```powershell
node .\scripts\piccheck.cjs ".\evidence\attack-navigator-layer.png" "Inspect this MITRE ATT&CK Navigator screenshot. Transcribe all visible technique IDs, technique names, tactic labels, colours, selected states, and any visible errors. Separate confirmed observations from uncertain details."
```

### Example C — Error inspection

```powershell
node .\scripts\piccheck.cjs ".\evidence\error-screenshot.png" "Identify the visible error message, affected component, and any diagnostic information. Do not invent missing details."
```

### Example D — UI verification

```powershell
node .\scripts\piccheck.cjs ".\evidence\dashboard.png" "Inspect the dashboard layout. Identify visible sections, buttons, status indicators, labels, and any apparent UI inconsistencies."
```

## 8. Supported image formats

PicCheck currently accepts:

- PNG (`.png`)
- JPEG (`.jpg`)
- JPEG (`.jpeg`)
- WebP (`.webp`)

Other formats are rejected by the script.

## 9. Output and evidence

After a successful inspection, the Gemini response is printed in the PowerShell terminal.

It is also saved automatically to:

```text
evidence/piccheck-latest-report.txt
```

To read the report:

```powershell
Get-Content .\evidence\piccheck-latest-report.txt
```

To verify its existence and metadata:

```powershell
Get-Item .\evidence\piccheck-latest-report.txt |
    Format-Table Name, Length, LastWriteTime -AutoSize
```

**Important:** The report uses a fixed filename. Each successful run overwrites the previous report.

Copy or rename an existing report before another run if you need to preserve it.

For example:

```powershell
Copy-Item .\evidence\piccheck-latest-report.txt `
    .\evidence\piccheck-attack-navigator-report.txt
```

## 10. When should each script be run?

| Situation | Action |
|---|---|
| First-time PicCheck setup | Run `Start-PicCheck.ps1`, then sign in to Gemini. |
| Starting a new Windows session | Run `Start-PicCheck.ps1`. |
| Dedicated Chrome is already running | Run the startup script to verify the endpoint. |
| Inspecting an image | Run `piccheck.cjs` with an image path and prompt. |
| Inspecting another image | Run `piccheck.cjs` again with the new arguments. |
| Chrome has been closed | Run `Start-PicCheck.ps1` again. |
| Gemini authentication has expired | Sign in again using the dedicated profile. |

The startup script and inspection script have different responsibilities.

**Startup script:** prepares the browser environment.

**PicCheck script:** performs the actual inspection.

## 11. Troubleshooting

### Error: Image file not found

Example:

```text
PICCHECK ERROR: Usage: node scripts/piccheck.cjs "image-path" "prompt"
```

Check that:

- The image path is correct.
- The image exists.
- The path is quoted correctly.
- Both arguments have been provided.

Check file existence:

```powershell
Test-Path ".\evidence\attack-navigator-layer.png"
```

### Error: Unsupported image format

Use one of the supported formats:

`.png`, `.jpg`, `.jpeg`, `.webp`

### Error: Chrome debugging endpoint unavailable

Run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\Start-PicCheck.ps1
```

If necessary, check port `9222`:

```powershell
Get-NetTCPConnection -LocalPort 9222 -State Listen -ErrorAction SilentlyContinue
```

### Error: Chrome context not found

Check that the dedicated Chrome instance is running and that the debugging endpoint is available.

### Error: Gemini prompt editor not found

Check that:

- Gemini has finished loading.
- You are signed in.
- The Gemini chat interface is accessible.
- The browser is connected to the correct session.

### Error: Gemini response timeout

The script currently waits up to 180 seconds for an initial response.

Slow generation, connectivity problems, or a Gemini interface change may cause a timeout.

### Image uploads but no response appears

Check that the Gemini interface is ready and that the prompt has been submitted.

The current implementation targets the actual prompt editor:

```javascript
'[contenteditable="true"][role="textbox"][aria-label="Enter a prompt for Gemini"]'
```

This avoids selecting Gemini's separate Quill clipboard editor.

## 12. Important operational notes

- Do not expose Chrome's remote debugging port to an external network.
- The configured endpoint is `127.0.0.1:9222`.
- The dedicated Chrome profile is separate from your regular Chrome profile.
- The script depends on Gemini's current web interface and may need selector updates if Google changes its UI.
- Gemini's visual analysis is not guaranteed to be accurate.
- Low-resolution screenshots may produce incomplete or uncertain OCR.
- Always independently validate critical technical information.
- Do not treat AI-generated observations as authoritative evidence without verification.

## 13. Quick reference — Everyday workflow

For normal use, these are the only two commands needed.

**1. Start or verify the browser:**

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\Start-PicCheck.ps1
```

**2. Inspect an image:**

```powershell
node .\scripts\piccheck.cjs ".\evidence\attack-navigator-layer.png" "Inspect this image and report all visible technical details."
```

**3. Read the result:**

```powershell
Get-Content .\evidence\piccheck-latest-report.txt
```

---

**PicCheck — Browser-based Gemini image inspection**

Project: MediClaim

Scripts:
- `scripts/Start-PicCheck.ps1`
- `scripts/piccheck.cjs`

Output:
- `evidence/piccheck-latest-report.txt`
