# MediClaim — Detect, Harden, Recover

**Cyber Security assignment | Amity University Dubai | B.Tech CSE 2023–27**

Rebuilding defences against a Change Healthcare-style ransomware attack using free and open-source tools.

> **Project status:** Foundation in progress. Ubuntu Server and SSH access are working. Detection, hardening, segmentation, backup/recovery, and evidence collection remain to be implemented and tested.

## 1. Project objective

MediClaim Services is a fictional mid-size healthcare claims processor. This project builds a small, isolated prototype demonstrating:

- **Detect:** collect endpoint telemetry, detect suspicious behaviour, and alert on activity mapped to MITRE ATT&CK.
- **Harden:** protect remote access with MFA and reduce lateral movement through network segmentation.
- **Recover:** restore synthetic claims data from a protected backup after a safe ransomware-impact simulation.

This is a lab prototype, not a production healthcare system. All tests must be authorized, isolated, and supported by evidence.

## 2. Assignment scope

### Part A — Threat modelling
- One-page incident narrative; separate confirmed facts from inferences.
- ATT&CK Navigator layer: at least 8 techniques across at least 5 tactics; colour-code confirmed, inferred, and lab-tested.
- Kill Chain table with preventive, detective, or corrective controls.
- Data-flow diagram with remote access, application servers, database, backups, trust boundaries, and attack path.

### Part B — Detection
- Wazuh server plus at least one monitored endpoint and a second machine for lateral-movement/attacker testing.
- Linux-only implementation is explicitly accepted with the same marking; use Ubuntu endpoint telemetry with auditd or Sysmon for Linux and Linux Atomic tests.
- Network diagram, IP plan, software versions, and agent-reporting evidence.
- At least 6 suitable Atomic Red Team tests across at least 4 tactics.
- At least 5 custom Wazuh detection rules (or justified Sigma conversions).
- Each rule: ATT&CK ID, log source, plain-English logic, false positives, severity, triggering test, alert screenshot, raw log.
- Honest coverage table and execution-to-alert time for every test.

### Part C — Hardening
- SSH + TOTP using Linux PAM and Google Authenticator, or Keycloak MFA for a small web app.
- Prove valid second factor succeeds and missing/invalid second factor fails.
- Show MFA logs in Wazuh and alert on repeated failures.
- Explain TOTP phishing risk and FIDO2/passkeys.
- At least 3 network zones; baseline Nmap scan before segmentation; least-privilege firewall table with default deny; repeat scan after segmentation; retest lateral movement; discuss residual risk.

### Part D — Recovery and incident response
- At least 500 synthetic files; restic/Borg backup to a separate VM.
- Safe ransomware simulation limited to the synthetic folder.
- Restore and verify checksums; report RPO and RTO.
- Demonstrate normal backup deletion weakness; mitigate with append-only rest-server or separated credentials and retest.
- 4–5 page NIST SP 800-61-aligned incident response plan and a 10-step tabletop exercise.

### Part E — Risk, law, reflection
- Risk register of at least 8 risks, likelihood × impact (1–5), before/after controls; prioritize top 5.
- 1–1.5 page legal/ethical note covering at least two regimes and verified official notification rules/timeframes.
- Prototype limitations.

### Submission package
- 10–12 page main report, Parts A–E in order, then conclusion and references; evidence appendix additional.
- Evidence ZIP with Navigator JSON, rules, configs, sanitized logs, screenshots, Nmap outputs, backup logs.
- 10-minute presentation + 5-minute Q&A; live demo or recorded 3-minute demo.
- One-page signed contribution statement with member tasks and effort percentages.
- IEEE or APA references with links and access dates.
- No secrets or real personal data.

## 3. Current environment

### Windows host
- Project directory: `C:\Users\sulth\Desktop\MediClaim`
- Virtualization: Oracle VirtualBox 7.2.22
- Host memory: approximately 8 GB.

### Existing VM
| Property | Current known value | Confidence / note |
|---|---|---|
| VM name | `MediClaim-Ubuntu` | Created |
| OS | Ubuntu Server 24.04.5 LTS | Installed and login confirmed |
| Guest username | `yehwach` | Confirmed |
| Hostname | `mediserver` | Confirmed |
| SSH | OpenSSH server installed/enabled/active | Confirmed |
| Guest SSH port | TCP 22 | Confirmed |
| NAT guest address | `10.0.2.15` | Observed; DHCP may change |
| Host forwarding | `127.0.0.1:2222` → guest TCP 22 | Manually configured and connection tested |
| RAM | Last directly confirmed: 3072 MB | 4096 MB was suggested; verify before relying on it |
| Virtual disk | 60 GB dynamically allocated VDI | Guest root filesystem previously showed ~28.37 GB; inspect capacity/partitions |

Successful SSH connection from Windows:

```powershell
ssh -p 2222 yehwach@127.0.0.1
```

A guest-side `setup-ssh.sh` was created and executed successfully. It verified that SSH is active. The Windows `Connect-MediClaim.ps1` script was drafted in the conversation; verify whether the file has actually been created and tested.

## 4. Architecture — proposed, not yet deployed

The assignment permits a Linux-only route. The following is a proposed logical architecture; exact VM count, RAM, interfaces, and IPs must be validated against the 8 GB host before deployment.

| Component | Role | Candidate tools |
|---|---|---|
| MediClaim endpoint | Application/test data, endpoint telemetry, MFA | Ubuntu Server, auditd, PAM TOTP |
| SOC | Central log collection and detections | Wazuh manager, indexer, dashboard |
| Test endpoint | Second machine for discovery/lateral-movement tests | Ubuntu Server, Atomic Red Team |
| Backup VM | Separate backup repository | Ubuntu Server, restic; optional append-only rest-server |
| Router/firewall | Three or more network zones and default-deny policy | Linux router + nftables |

Do not assume all VMs can run simultaneously. Plan staged execution and monitor Windows host memory. Wazuh resource requirements must be checked before installation.

### Proposed zones
1. Remote Access / DMZ
2. Application
3. Database / Backup

VirtualBox Internal Networks can provide isolated network segments. A router/firewall VM or Linux router using nftables will enforce least-privilege flows. NAT may be used temporarily for updates, but simulations must use isolated networking and no Bridged mode.

## 5. Project workflow

1. **Foundation:** verify VM resources, create repository structure, snapshots, and documented network plan.
2. **Threat model:** narrative, ATT&CK Navigator, Kill Chain, DFD.
3. **Detection:** Wazuh, endpoint telemetry, six Atomic tests, five custom rules, raw logs, alerts, coverage and timing.
4. **Hardening:** SSH TOTP, MFA failure alert, three zones, firewall, before/after Nmap, lateral-movement retest.
5. **Recovery:** synthetic dataset, separate-VM restic repository, deletion-risk demonstration, protection, restore, checksums, RPO/RTO.
6. **Incident response and risk:** NIST-aligned plan, tabletop, risk register, legal/ethical note, limitations.
7. **Submission:** report, evidence ZIP, diagrams, demo, presentation, contribution statement, references.

## 6. Repository layout

Target structure (create directories as work begins; do not imply unimplemented files already exist):

```text
MediClaim/
├── AGENTS.md
├── README.md
├── CHECKLIST.md
├── .gitignore
├── scripts/
│   ├── windows/
│   │   ├── Connect-MediClaim.ps1
│   │   └── Run-MediClaimCommand.ps1
│   └── linux/
│       ├── setup-ssh.sh
│       ├── setup-auditd.sh
│       ├── setup-wazuh-agent.sh
│       ├── setup-mfa.sh
│       ├── setup-firewall.sh
│       └── setup-backup.sh
├── configs/
│   ├── wazuh/
│   ├── auditd/
│   └── nftables/
├── rules/
│   └── wazuh/
├── diagrams/
├── evidence/
│   ├── raw/
│   └── sanitized/
├── reports/
├── references/
└── lab/
    └── iso/
```

Keep secrets, VM disks, ISO files, and raw sensitive logs out of version control. Preserve sanitized evidence and required project artefacts.

## 7. Evidence and measurement policy

For every test, record:
- Test ID/name and ATT&CK technique/tactic.
- VM and network zone used.
- Snapshot identifier and test timestamp.
- Exact command or Atomic test identifier (not secret values).
- Execution start/end timestamps.
- Raw relevant log and Wazuh alert.
- Detection result: detected, missed, or inconclusive.
- Alert timestamp and time-to-detect calculation.
- False positives/limitations and remediation.
- Evidence file paths.

For recovery, record dataset manifest and checksums, backup snapshot ID, simulated impact time, restore start/end, checksum verification, RPO, and RTO.

Keep raw evidence immutable. Create redacted/sanitized copies for the report. Never include passwords, TOTP seeds, keys, tokens, or real personal data.

## 8. Safety and source citation

- All simulations stay inside isolated lab VMs.
- Disable Bridged networking during simulations.
- Snapshot before each simulation and risky change.
- Use synthetic data only.
- Use benign Atomic Red Team tests appropriate to the OS.
- Cite all reused scripts, rules, configs, and external material.
- Verify legal claims using official government/regulator sources and record access dates.
- Do not present inferred incident details as confirmed facts.

## 9. Immediate next action

Before installing additional security tools:
1. Verify VM state, RAM, CPU, disk size/partitioning, and network interfaces.
2. Verify whether the Windows PowerShell connection script exists and works.
3. Create the repository folders and `.gitignore`.
4. Take and label a clean VirtualBox snapshot.
5. Decide the resource-feasible VM/network plan.

**Do not install Wazuh or configure MFA/firewall segmentation until the baseline and resource plan are recorded.**

## 10. Change log

| Date | Change |
|---|---|
| 2026-12-13 | Ubuntu Server 24.04.5 installed; user `yehwach`, hostname `mediserver`. |
| 2026-12-13 | OpenSSH installed/enabled and verified active. |
| 2026-12-13 | VirtualBox NAT SSH forwarding on host `127.0.0.1:2222` tested successfully. |
| 2026-12-13 | Initial project documentation established; remaining implementation is planned, not complete. |
