# AGENTS.md — MediClaim Project Instructions

## Project identity

**Project:** Detect, Harden, Recover  
**System under test:** MediClaim Services (fictional healthcare claims processor)  
**Course:** Cyber Security, Amity University Dubai  
**Environment:** Free/open-source tools; isolated VirtualBox lab  
**Primary implementation path:** Linux-only, explicitly permitted by the assignment.

This file is the working instruction set for anyone (human or coding agent) editing this repository. Read it before making changes.

## Mission

Build and demonstrate a small working prototype that can:

1. **Detect** ransomware-related activity through endpoint telemetry, log collection, custom detections and alerts.
2. **Harden** remote access using MFA and reduce lateral movement using network segmentation.
3. **Recover** synthetic data from a protected backup after a safe ransomware-impact simulation.

Every claim in the report must be supported by reproducible test results and retained evidence.

## Non-negotiable safety rules

- Run all attack simulations only inside the isolated lab VMs.
- Never run attack simulations on the Windows host, university network, public networks, or systems not owned/authorized by the team.
- Use VirtualBox Host-only or Internal networking for simulation VMs. Disable Bridged networking during tests.
- Take a VM snapshot before each simulation or risky configuration change.
- Use synthetic data only. Never use real patient, health, personal, credential, or payment data.
- Do not create, modify, distribute, or execute real malware. Use only suitable benign Atomic Red Team tests or a narrowly scoped script that touches only the synthetic test directory.
- Do not expose SSH, Wazuh, dashboards, or test services to the public internet.
- Keep secrets out of Git and evidence: passwords, TOTP seeds, private keys, recovery keys, tokens, and unredacted sensitive logs.
- Cite every external script, rule, configuration, dataset generator, or substantial reused code. Record source URL, author/project, version/commit, access date, and modifications.
- Never claim a test passed unless the corresponding output/log/alert has been inspected and saved.
- Do not hide missed detections. Document misses, reasons, and remediation honestly.

## Assignment acceptance criteria

### Part A — Threat modelling and ATT&CK mapping
- One-page Change Healthcare attack narrative, separating confirmed facts from inferences.
- ATT&CK Navigator layer with at least 8 techniques across at least 5 tactics.
- Distinguish confirmed, inferred, and lab-tested techniques using a documented colour legend.
- Kill Chain table: one control per stage, classified preventive, detective, or corrective.
- MediClaim data-flow diagram showing remote access, application servers, database, backups, trust boundaries, and attack path.
- Deliver narrative, Navigator JSON and screenshot, Kill Chain table, DFD PNG/PDF.

### Part B — Detection
- Wazuh server and at least one monitored endpoint; add a second machine for lateral-movement/attacker testing.
- Linux-only path: Ubuntu endpoints monitored with auditd or Sysmon for Linux, plus Linux Atomic tests. This path is expressly accepted with the same marking.
- Document network diagram, IP plan, versions, and agent reporting evidence.
- Run at least 6 suitable Atomic Red Team tests across at least 4 ATT&CK tactics.
- Write at least 5 custom Wazuh rules (or justified Sigma conversions).
- Every rule must include ATT&CK ID, log source, plain-English logic, expected false positives, and severity.
- For every rule/test: preserve triggering test, alert screenshot, and raw log.
- Report detected and missed tests honestly, with explanations.
- Measure execution-to-alert time for each test.

### Part C — Hardening
- Protect SSH with TOTP using Linux PAM and Google Authenticator, or a small web application with Keycloak MFA.
- Prove password + valid second factor succeeds and correct password without valid second factor fails.
- Show corresponding Wazuh logs and create a repeated-MFA-failure alert.
- Explain TOTP phishing limitations and FIDO2/passkeys.
- Establish at least 3 network zones (e.g. Remote Access/DMZ, Application, Database/Backup).
- Capture Nmap results on the flat network before segmentation.
- Apply least-privilege firewall rules with default deny.
- Repeat the same Nmap scan after segmentation and compare reachable hosts/ports.
- Re-run one lateral-movement test and show it is blocked or logged.
- Record residual risk.

### Part D — Recovery and incident response
- Generate at least 500 synthetic files.
- Back up using restic or BorgBackup to a repository on a separate VM.
- Simulate ransomware impact only against the synthetic folder.
- Restore and verify integrity with checksums.
- Report RPO and RTO.
- Demonstrate ordinary-backup deletion weakness, then mitigate with append-only rest-server or separated credentials and retest.
- Write a 4–5 page incident response plan aligned to NIST SP 800-61 phases.
- Include roles/contacts, severity, escalation, ransomware/data-theft playbook, containment, evidence preservation, eradication, recovery, communications, and ransom-payment decision.
- Include a 10-step tabletop timeline and decisions.

### Part E — Risk, law, reflection
- Risk register with at least 8 risks; likelihood × impact on a 1–5 scale; before/after controls.
- Prioritize and justify the top 5.
- Legal/ethical note (1–1.5 pages) covering at least two regimes (e.g. HIPAA, GDPR, UAE PDPL, India's DPDP Act).
- Verify legal requirements and timeframes against official sources; cite them.
- Explain prototype limitations (scale, 24×7 monitoring, vendor support, etc.).

### Submission
- Main report: 10–12 pages, Parts A–E in order, then Conclusion and References; evidence appendix additional.
- Evidence ZIP: Navigator JSON, rules, configs, sanitized logs, screenshots, Nmap outputs, backup logs.
- Presentation: 10 minutes + 5 minutes Q&A; live demo or recorded 3-minute demo.
- One-page signed contribution statement with member tasks and effort percentages.
- IEEE or APA references with links and access dates.
- No secrets or real personal data in submission.

## Technical working rules

- Prefer reproducible scripts over undocumented manual steps.
- Use PowerShell for Windows-host orchestration and Bash for Ubuntu configuration.
- Keep host-side scripts in `scripts/windows/` and guest-side scripts in `scripts/linux/`.
- Scripts should be idempotent where practical, fail clearly (`set -euo pipefail` in Bash), and print what they change.
- Do not silently overwrite user data, VM disks, snapshots, or evidence.
- Before changing VirtualBox hardware/network settings, inspect VM state and current configuration.
- Preserve the existing `MediClaim-Ubuntu` VM and its disk. Do not recreate or delete it without explicit approval.
- Use descriptive filenames and timestamps for evidence. Keep raw evidence immutable; create sanitized copies for reports.
- Record tool versions and configuration changes in `README.md` or a change log.
- Separate verified facts from proposed design. Mark untested items as **planned**, not **complete**.

## Current known environment (verify before relying on it)

- Windows project directory: `C:\Users\sulth\Desktop\MediClaim`
- VirtualBox VM: `MediClaim-Ubuntu`
- Ubuntu: 24.04.5 LTS
- Ubuntu user: `yehwach`
- Hostname: `mediserver`
- OpenSSH server: installed, enabled, and observed active.
- SSH service listens on guest TCP port 22.
- A VirtualBox NAT port-forward was manually added:
  - Host bind: `127.0.0.1`
  - Host port: `2222`
  - Guest port: `22`
- Successful connection command: `ssh -p 2222 yehwach@127.0.0.1`
- Guest NAT address observed: `10.0.2.15`
- `setup-ssh.sh` was created in the guest home directory and completed successfully.
- VM RAM: last directly confirmed value was 3072 MB; 4096 MB was proposed but must be verified.
- VM disk: a 60 GB dynamically allocated VDI was created, but the guest root filesystem previously reported about 28.37 GB. Inspect partitioning before assuming all virtual capacity is available.
- Windows PowerShell connection script was provided in chat, but its creation and successful execution have not yet been confirmed.
- No Wazuh, auditd, MFA, firewall segmentation, Atomic tests, or restic deployment has yet been verified.

## Git and evidence hygiene

Suggested `.gitignore` entries (review before applying):
- `*.iso`
- `lab/iso/SHA256SUMS`
- `*.vdi`
- `*.vbox`
- `*.vbox-prev`
- `*.vbox-tmp`
- `evidence/raw/**` if raw logs contain sensitive machine details; keep sanitized evidence separately.
- secrets, private keys, TOTP seed files, tokens, and password files.

Do not ignore the actual scripts, rule files, diagrams, sanitized logs, reports, or evidence required for submission.

Never use `git add .` blindly. Review `git status` and stage only intended project files.

## Definition of done

A task is complete only when:
1. The configuration or implementation exists.
2. The relevant test has been executed in the isolated lab.
3. The result has been inspected.
4. Evidence has been saved.
5. The README/checklist has been updated.
6. Reused sources have been cited.
