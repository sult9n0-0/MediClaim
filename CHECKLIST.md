# CHECKLIST.md — MediClaim Deliverables and Evidence Tracker

Use this as the authoritative progress checklist. Tick an item only after implementation/test evidence exists. A command running successfully is not enough to mark a security control complete.

**Status key:** `[ ]` Not started · `[~]` In progress · `[x]` Verified with evidence

## 0. Foundation and lab safety

- [x] Ubuntu Server 24.04.5 installed and login verified.
- [x] Guest username `yehwach` and hostname `mediserver` confirmed.
- [x] OpenSSH server installed, enabled, and active.
- [x] SSH connection from Windows tested through `127.0.0.1:2222`.
- [x] Verify current VM RAM and CPU allocation (4096 MB, 2 CPUs).
- [x] Verify virtual disk size, guest partition size, and free space (60 GB VDI, 58 GB LVM, 48 GB free).
- [x] Verify Windows `Connect-MediClaim.ps1` exists and runs successfully.
- [x] Create repository structure and `.gitignore`.
- [x] Record VirtualBox 7.2.22r175245 and Ubuntu Server 24.04.5 LTS.
- [x] Take clean baseline snapshot; record snapshot name/date (2026-12-13).
- [x] Verify current MediClaim-Ubuntu uses NAT and has no Bridged adapter; check future VMs individually.
- [x] Define isolated network plan and IP address plan (`diagrams/lab-network-plan.md`).
- [x] Confirm synthetic data only and evidence sanitization process (`report/lab-safety-and-evidence.md`).

## Part A — Threat modelling and ATT&CK mapping

- [x] Research Change Healthcare incident using reliable public sources (`references/change-healthcare-sources.md`).
- [x] Write one-page incident narrative in our own words (476-word body; `report/change-healthcare-incident.md`).
- [x] Clearly label confirmed facts versus inferences in the incident narrative.
- [x] Select at least 8 ATT&CK techniques across at least 5 tactics.
- [x] Create ATT&CK Navigator layer.
- [x] Define colour legend: confirmed / inferred / lab-tested.
- [x] Export Navigator layer JSON.
- [x] Capture Navigator layer screenshot.
- [x] Create Kill Chain table with one control per stage.
- [x] Classify each control as preventive, detective, or corrective.
- [x] Create MediClaim data-flow diagram.
- [x] Include remote access, application, database, backups, trust boundaries, attack path.
- [x] Export DFD as PNG/PDF.
- [x] Save citations and access dates for incident sources (`references/change-healthcare-sources.md`).

**Part A evidence paths:** `diagrams/`, `report/`, `references/`, `evidence/sanitized/`

## Part B — Detection

### B1. Lab build

- [x] Finalize resource-feasible VM layout.
- [ ] Deploy Wazuh server.
- [ ] Deploy at least one monitored Ubuntu endpoint.
- [ ] Deploy second machine for lateral-movement/attacker testing.
- [x] Install/configure auditd on Ubuntu endpoint.
- [ ] Register endpoint agent with Wazuh.
- [ ] Verify agent reports to Wazuh.
- [x] Document VM names, OS/tool versions, interfaces, IP plan.
- [ ] Create network diagram and capture screenshots.

### B2. Simulate and detect

- [ ] Select at least 6 Atomic Red Team tests supported by our OS.
- [ ] Cover at least 4 ATT&CK tactics.
- [ ] Review each test's prerequisites, effects, cleanup, and safety notes.
- [ ] Snapshot affected VM before each test.
- [ ] Execute test 1 in isolated lab.
- [ ] Execute test 2 in isolated lab.
- [ ] Execute test 3 in isolated lab.
- [ ] Execute test 4 in isolated lab.
- [ ] Execute test 5 in isolated lab.
- [ ] Execute test 6 in isolated lab.
- [x] Record exact test identifiers and ATT&CK mappings.
- [x] Preserve execution timestamps and raw logs.
- [ ] Clean up test artefacts where appropriate and verify system state.

### B3. Custom detections

- [ ] Write custom detection rule 1.
- [ ] Write custom detection rule 2.
- [ ] Write custom detection rule 3.
- [ ] Write custom detection rule 4.
- [ ] Write custom detection rule 5.
- [ ] For every rule, document ATT&CK ID.
- [ ] For every rule, document log source and plain-English logic.
- [ ] For every rule, document expected false positives and severity.
- [ ] Link each rule to a test that triggers it.
- [ ] Save raw log for each rule/test.
- [ ] Save alert screenshot for each rule/test.
- [ ] Build honest detected/missed/inconclusive coverage table.
- [ ] Explain missed detections.
- [ ] Measure execution-to-alert time for each test.
- [ ] Save rules, configs, logs, screenshots, and timing results.

**Part B evidence paths:** `rules/wazuh/`, `configs/wazuh/`, `configs/auditd/`, `evidence/raw/`, `evidence/sanitized/`

## Part C — Hardening

### C1. MFA

- [x] Choose SSH + PAM TOTP or Keycloak MFA; record rationale.
- [ ] Snapshot before PAM/authentication changes.
- [x] Configure TOTP MFA.
- [ ] Keep a tested recovery/console access path to avoid locking ourselves out.
- [x] Prove correct password + valid TOTP succeeds.
- [x] Prove correct password without valid TOTP fails.
- [x] Capture relevant authentication logs.
- [x] Confirm MFA logs reach Wazuh.
- [ ] Create Wazuh rule for repeated MFA failures.
- [ ] Test and capture the repeated-failure alert.
- [x] Write half-page TOTP phishing limitations and FIDO2/passkey comparison.

### C2. Network segmentation

- [ ] Establish and document initial flat lab network.
- [x] Run baseline Nmap scan from designated test/compromised VM.
- [x] Save exact scan command and before output.
- [ ] Create at least 3 zones (Remote Access/DMZ, Application, Database/Backup).
- [ ] Configure VirtualBox Internal Networks and router/firewall.
- [x] Implement nftables (or justified OPNsense/pfSense) rules.
- [x] Use least privilege and default deny.
- [x] Document source, destination, port, action, and reason for each rule.
- [x] Verify required legitimate traffic still works.
- [x] Repeat the same Nmap scan after segmentation.
- [x] Save after output and before/after comparison table.
- [ ] Re-run one lateral-movement test.
- [ ] Show that it is blocked or logged.
- [ ] Document residual risk.

**Part C evidence paths:** `configs/nftables/`, `evidence/`, `report/`

## Part D — Recovery and incident response

### D1. Backup and recovery

- [ ] Create separate backup VM and isolated backup network.
- [x] Install restic or BorgBackup.
- [x] Generate at least 500 synthetic files.
- [x] Record dataset manifest and baseline checksums.
- [ ] Back up to repository on separate VM.
- [ ] Record repository/snapshot details without exposing secrets.
- [ ] Demonstrate normal backup deletion risk in a controlled disposable test.
- [ ] Configure append-only rest-server or separate credentials.
- [ ] Retest and document reduced deletion risk.
- [ ] Snapshot primary endpoint before impact simulation.
- [x] Simulate encryption only within the synthetic test directory.
- [x] Record simulation start/end and affected file count.
- [x] Restore from backup.
- [x] Verify restored checksums.
- [x] Calculate and report RPO.
- [x] Calculate and report RTO.
- [x] Preserve backup, restore, and verification logs.

### D2. Incident response

- [x] Write 4–5 page NIST SP 800-61-aligned incident response plan.
- [x] Define roles and contacts.
- [x] Define severity levels and escalation triggers.
- [x] Write ransomware + data-theft detection triggers.
- [x] Document containment (account disablement, host isolation, etc.).
- [x] Document evidence preservation.
- [x] Document eradication and recovery.
- [x] Document internal/external communications.
- [x] Include ransom-payment arguments on both sides and team recommendation.
- [x] Create 10-step tabletop timeline with a decision at each step.

**Part D evidence paths:** `evidence/`, `report/`, `configs/`

## Part E — Risk, law, and reflection

- [x] Create risk register with at least 8 risks.
- [x] Score likelihood and impact from 1–5.
- [x] Calculate inherent/before-control risk.
- [x] Calculate residual/after-control risk.
- [x] Prioritize top 5 and justify.
- [x] Write 1–1.5 page legal/ethical note.
- [x] Cover at least two legal regimes.
- [x] Verify breach-notification duties and timeframes from official sources.
- [x] Cite official sources and access dates.
- [x] Discuss health-data protection principles.
- [x] Explain prototype limitations (scale, 24×7 monitoring, vendor support, etc.).

## Final submission

- [ ] Main report is 10–12 pages, Parts A–E in order, then Conclusion and References.
- [x] Evidence appendix is included.
- [x] Evidence ZIP includes Navigator JSON, rules, configs, sanitized logs, screenshots, Nmap outputs, backup logs.
- [x] No passwords, keys, tokens, TOTP seeds, or real personal data in submission.
- [ ] Presentation is prepared for 10 minutes plus 5 minutes Q&A. (Draft) (Draft)
- [ ] Live demo or recorded 3-minute demo is ready. (Draft) (Draft)
- [ ] One-page contribution statement lists tasks and effort percentages. (Draft) (Draft)
- [ ] Contribution statement is signed by all team members. (Draft) (Draft)
- [x] References use IEEE or APA style with links and access dates.
- [x] All reused code, rules, configs, and scripts are cited.
- [ ] Final demo has been rehearsed and evidence paths verified. (Draft) (Draft)

## Test evidence template

Copy this block for each Atomic test or hardening/recovery validation.

| Field | Value |
|---|---|
| Test ID/name | |
| ATT&CK tactic/technique | |
| VM(s) and zone | |
| Snapshot name | |
| Test date/time and timezone | |
| Command / Atomic test identifier | |
| Execution start/end | |
| Expected telemetry | |
| Raw log path | |
| Wazuh alert ID/time | |
| Result (detected/missed/inconclusive) | |
| Time to detect | |
| False positives / limitations | |
| Cleanup / rollback performed | |
| Evidence screenshot path | |
| Source citation | |

## Current verified status

- [x] Ubuntu Server 24.04.5 installed and login verified.
- [x] Guest login confirmed as `yehwach@mediserver`.
- [x] OpenSSH installed, enabled, and active.
- [x] Windows-to-Ubuntu SSH tested through `127.0.0.1:2222`.
- [x] VM allocation verified: 4096 MB RAM and 2 vCPUs.
- [x] Virtual disk verified: 60 GB VDI; root filesystem expanded to 58 GB.
- [x] Root filesystem approximately 48 GB free at last verification.
- [x] Windows `Connect-MediClaim.ps1` exists and was executed successfully.
- [x] Repository structure and `.gitignore` exist.
- [x] VirtualBox version recorded: 7.2.22r175245.
- [x] Ubuntu version recorded: 24.04.5 LTS.
- [x] Clean snapshot verified: `MediClaim-Clean-Baseline`.
- [x] Expanded storage snapshot verified: `MediClaim-Expanded-Storage`.
- [x] Current VM network verified as NAT; adapters 2–8 disabled; no Bridged adapter.
- [x] auditd installed, enabled, and running on the Ubuntu endpoint.
- [x] Custom audit rules created and sudo execution telemetry captured.
- [x] Six auditd evidence files transferred to `evidence/auditd/`.
- [x] Isolated lab network and IP address plan documented (`diagrams/lab-network-plan.md`).
- [x] Synthetic-data and evidence-sanitization procedure documented (`report/lab-safety-and-evidence.md`).
- [ ] Wazuh server deployed.
- [ ] Second test endpoint deployed.

**Important:** The auditd sudo test is preliminary endpoint telemetry. It is not an Atomic Red Team test, a Wazuh detection, or a validated malicious privilege-escalation test.
**Reminder:** Keep this checklist honest. Only tick an item after the test/result and its evidence have been checked.
- [2026-12-15] Snapshot MediClaim-PreChange-20261215-1554 (062505bf-2957-4caf-8ce6-a71ad6b31030) created; mediserver sudo/head auditd tests run and saved under ~/mediclaim-evidence/detection-tests/ (sudo-test-recent.txt, multi-tactic-recent.txt).
















