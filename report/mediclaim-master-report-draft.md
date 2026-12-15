# MediClaim Cybersecurity Lab Report

## Part A - Threat Modelling and MITRE ATT&CK Mapping


# Change Healthcare Cyberattack — Incident Narrative

**Project:** Detect, Harden, Recover
**Research date:** 2026-12-13

## Incident overview

In February 2024, Change Healthcare, a major healthcare claims-processing organization within UnitedHealth Group, suffered a ransomware and data-theft incident that disrupted healthcare administration across the United States.

UnitedHealth Group CEO Andrew Witty told the U.S. House Energy and Commerce Committee that compromised credentials were used to access a Change Healthcare Citrix remote-access portal on February 12, 2024. The portal did not have multi-factor authentication (MFA) enabled. Witty stated that the attacker moved laterally through the organization's systems and exfiltrated data. ALPHV/BlackCat ransomware was deployed on February 21, 2024. [1]

UnitedHealth Group disconnected affected environments to contain the incident. Its response included external security specialists, infrastructure rebuilding, device replacement, credential rotation, and service restoration. The incident disrupted claims processing and healthcare payments. Witty also described files containing protected health information (PHI) and personally identifiable information (PII). [1][3]

The U.S. Department of Health and Human Services Office for Civil Rights (HHS OCR) investigated the incident's HIPAA implications. HHS records that Change Healthcare notified OCR on July 31, 2025, that approximately 192.7 million individuals were impacted. This is the reported number of impacted individuals, not a claim that every individual's complete medical record was exposed. [2]

## Confirmed facts

The cited sources support the following points:

1. Compromised credentials were used to access the Citrix remote-access portal on February 12, 2024. [1]
2. The portal did not have MFA enabled, according to Witty. [1]
3. The attacker moved laterally and exfiltrated data. [1]
4. ALPHV/BlackCat ransomware was deployed on February 21, 2024. [1]
5. UnitedHealth Group disconnected affected environments as part of containment. [1]
6. HHS records a reported impact of approximately 192.7 million individuals. [2]

## Defensive analysis and inferences

The following are defensive conclusions, not independently established details of the original intrusion:

- Enforcing MFA on remote access could reduce the risk posed by stolen passwords.
- Least-privilege access and stronger identity controls could constrain compromised accounts.
- Network segmentation could restrict lateral movement.
- Centralized authentication and endpoint monitoring could improve detection.
- Isolated backups and tested restoration could improve recovery.
- Practised incident-response procedures could improve containment and coordination.

The public sources do not establish the complete initial credential-compromise mechanism, every step of the internal attack path, or every security control present or absent. This report does not assume those details.

## Relevance to the MediClaim simulation

MediClaim is a fictional healthcare claims-processing environment. The lab will test defensive lessons rather than reproduce the real intrusion:

1. Strong authentication for remote access.
2. Endpoint telemetry and centralized detection.
3. Monitoring of suspicious account and privilege activity.
4. Segmentation between remote-access, application, and database/backup zones.
5. Restricted backup access and verified restoration.
6. Incident response and evidence preservation.

All experiments will use synthetic data and isolated, authorized virtual machines.

## Sources

1. Witty, A. (2024, May 1). Testimony before the House Energy and Commerce Committee, Subcommittee on Oversight and Investigations. UnitedHealth Group. https://docs.house.gov/meetings/IF/IF02/20240501/117242/HHRG-118-IF02-Wstate-WittyS-20240501-U5.pdf

2. U.S. Department of Health and Human Services, Office for Civil Rights. Change Healthcare Cybersecurity Incident Frequently Asked Questions. https://www.hhs.gov/hipaa/for-professionals/special-topics/change-healthcare-cybersecurity-incident-frequently-asked-questions/index.html

3. U.S. Senate Committee on Finance. (2024, May 1). Hacking America's Health Care: Assessing the Change Healthcare Cyberattack and What's Next. U.S. Government Publishing Office. https://www.govinfo.gov/content/pkg/CHRG-118shrg63595/html/CHRG-118shrg63595.htm

**Access date:** December 13, 2026.

# MediClaim — MITRE ATT&CK Technique Mapping

**Project:** Detect, Harden, Recover
**Framework:** MITRE ATT&CK Enterprise
**Research date:** 2026-12-13
**Incident:** Change Healthcare cyberattack, 2024

## 1. Evidence classification

| Classification | Meaning |
|---|---|
| Confirmed | Supported by the cited public incident evidence. |
| Inferred | A plausible technique for investigation; not established by the available incident evidence. |
| Lab-tested | Reproduced and verified in the isolated MediClaim lab with retained evidence. |

No technique is classified as lab-tested at this stage.

## 2. Technique mapping

| ATT&CK ID | Technique | Tactic | Classification | Incident evidence and rationale |
|---|---|---|---|---|
| T1078 | Valid Accounts | Initial Access | Confirmed | Witty stated that compromised credentials were used to access the Citrix remote-access portal. The specific account type is not established. |
| T1133 | External Remote Services | Initial Access | Confirmed | The reported initial access involved an externally accessible Citrix remote-access portal. |
| T1018 | Remote System Discovery | Discovery | Inferred | Discovery of internal systems could support lateral movement, but the cited testimony does not establish that this specific technique occurred. |
| T1021 | Remote Services | Lateral Movement | Inferred | Lateral movement was reported, but the remote-service protocol or mechanism was not identified. |
| T1005 | Data from Local System | Collection | Inferred | Local data collection is one possible way to gather information before exfiltration. The exact collection method is not established. |
| T1041 | Exfiltration Over C2 Channel | Exfiltration | Inferred | Data exfiltration was reported, but the transfer channel is not identified. This technique is a hypothesis only. |
| T1059 | Command and Scripting Interpreter | Execution | Inferred | Command or script execution is a possible behaviour during an intrusion, but the available sources do not establish its use in this incident. |
| T1486 | Data Encrypted for Impact | Impact | Confirmed | Witty reported that ALPHV/BlackCat ransomware encrypted Change Healthcare systems. |

## 3. Tactic coverage

| Tactic | Technique IDs |
|---|---|
| Initial Access | T1078, T1133 |
| Discovery | T1018 |
| Lateral Movement | T1021 |
| Collection | T1005 |
| Exfiltration | T1041 |
| Execution | T1059 |
| Impact | T1486 |

Seven tactics are represented, exceeding the assignment requirement of five.

## 4. Defensive relevance to MediClaim

| Technique | Proposed defensive control | Planned telemetry or validation |
|---|---|---|
| T1078 | MFA, strong account controls, least privilege | Authentication logs and MFA failure events |
| T1133 | Restrict remote access and require MFA | SSH or remote-access authentication logs |
| T1018 | Restrict network discovery and monitor unusual scans | Firewall logs and Nmap validation |
| T1021 | Segment networks and restrict remote administration | Firewall logs and controlled lateral-movement tests |
| T1005 | Restrict access to sensitive files and monitor access | auditd file-access events |
| T1041 | Monitor unusual outbound transfers and restrict egress | Firewall logs and synthetic transfer tests |
| T1059 | Audit command execution and monitor suspicious processes | auditd execution events |
| T1486 | Isolated backups, least privilege and tested restoration | Backup manifests, checksums and recovery evidence |

These are proposed controls for the fictional MediClaim environment, not claims about controls that would necessarily have prevented the original incident.

## 5. Evidence limitations

The public testimony supports compromised credential use, Citrix remote access, lateral movement, data exfiltration and ransomware encryption. It does not establish the exact internal discovery, collection, execution, lateral-movement protocol or exfiltration channel.

Accordingly, inferred techniques must remain visibly distinct from confirmed techniques in the ATT&CK Navigator layer. A technique may be changed to lab-tested only after an authorized lab experiment, successful validation and evidence capture.

## 6. MITRE ATT&CK references

1. MITRE ATT&CK. Valid Accounts (T1078). https://attack.mitre.org/techniques/T1078/
2. MITRE ATT&CK. External Remote Services (T1133). https://attack.mitre.org/techniques/T1133/
3. MITRE ATT&CK. Remote System Discovery (T1018). https://attack.mitre.org/techniques/T1018/
4. MITRE ATT&CK. Remote Services (T1021). https://attack.mitre.org/techniques/T1021/
5. MITRE ATT&CK. Data from Local System (T1005). https://attack.mitre.org/techniques/T1005/
6. MITRE ATT&CK. Exfiltration Over C2 Channel (T1041). https://attack.mitre.org/techniques/T1041/
7. MITRE ATT&CK. Command and Scripting Interpreter (T1059). https://attack.mitre.org/techniques/T1059/
8. MITRE ATT&CK. Data Encrypted for Impact (T1486). https://attack.mitre.org/techniques/T1486/

**Incident evidence sources:** See `references/change-healthcare-sources.md`.

**Research access date:** December 13, 2026.

# MediClaim — Cyber Kill Chain & Defensive Controls

**Project:** Detect, Harden, Recover  
**Date:** 2026-12-15  
**Scope:** Threat-modelling control mapping aligned to the Change Healthcare case study and MediClaim prototype.

## Kill Chain Control Table

| Kill Chain Stage | Attack Activity in Scenario | Proposed MediClaim Control | Control Classification |
|---|---|---|---|
| Reconnaissance | Identifying external remote-access endpoints and exposed organizational services | Minimize external attack surface and audit exposed remote-access portals | Preventive |
| Weaponization & Delivery | Preparing credential-access lures or execution tooling targeting exposed entry points | Restrict unapproved script/tool execution and enforce endpoint/email filtering | Preventive |
| Exploitation | Accessing an externally exposed remote-access portal (analogous to Citrix remote access) | Enforce MFA and strong access controls on remote-access entry points | Preventive |
| Installation | Establishing persistence or staging tooling on an accessed system | Monitor privileged configuration, account, and service changes via `auditd`/Wazuh | Detective |
| Command & Control (C2) | Maintaining remote control or outbound communication channels from compromised hosts | Monitor anomalous outbound connections and restrict egress traffic at the firewall | Detective |
| Actions on Objectives | Lateral movement, staging/exfiltrating synthetic claims data, and encrypting files | Enforce network segmentation, least privilege, and isolated/immutable backups for recovery | Corrective |

## Notes on Classification

- **Preventive:** Controls intended to block or reduce the likelihood of a stage succeeding before impact.
- **Detective:** Controls intended to identify anomalous or unauthorized stage activity and generate alerts/telemetry.
- **Corrective:** Controls intended to limit damage, contain spread, and restore operations after an intrusion or impact event.



## Part B - Detection


# Part B3 - Custom Detection Rule Specifications

- Rule 1 (Privilege Escalation / Sudo Execution): ATT&CK T1548.003 | Source: Linux auditd (execve/sudo) | Logic: Detect sudo invocations or privilege elevation commands | False positives: Authorized admin maintenance | Severity: Medium
- Rule 2 (Identity & Account File Modification): ATT&CK T1098 / T1136 | Source: Linux auditd (-w /etc/passwd, /etc/shadow, /etc/group, /etc/gshadow -p wa -k identity) | Logic: Alert on write or attribute changes to identity files | False positives: Package manager user/group hooks or planned admin changes | Severity: High
- Rule 3 (Sudoers / Privilege Config Tampering): ATT&CK T1548.003 | Source: Linux auditd (-w /etc/sudoers -p wa -k privilege-config) | Logic: Alert on changes to sudoers or sudoers.d rules | False positives: Configuration management runs | Severity: High
- Rule 4 (Bulk File Modification / Ransomware Staging): ATT&CK T1486 | Source: Linux auditd / file integrity monitoring | Logic: Detect rapid file overwrites, renames, or deletions in monitored data paths | False positives: Legitimate batch jobs or backup/restore runs | Severity: Critical
- Rule 5 (Repeated Authentication / MFA Failures): ATT&CK T1110 | Source: Linux auth log / PAM / SSH / Wazuh auth decoder | Logic: Trigger when multiple authentication or MFA failures occur from a source within a short window | False positives: Typos or misconfigured client/TOTP clock skew | Severity: Medium



## Part C - Hardening


# Part C1 - TOTP MFA Limitations and FIDO2 / Passkey Comparison

## 1. Why PAM TOTP MFA Was Selected for the MediClaim Prototype
For the Ubuntu Server prototype (`mediserver`), SSH + PAM TOTP (`libpam-google-authenticator`) provides an immediate, self-contained second authentication factor without requiring external identity provider infrastructure or hardware security keys. Adding a time-based one-time password prevents simple credential-replay attacks using a stolen password alone, directly addressing the single-factor remote-access gap seen in the Change Healthcare incident.

## 2. Phishing and Session-Hijacking Limitations of TOTP
Although TOTP significantly improves upon password-only authentication, it is **not phishing-resistant**:
- **Real-Time Adversary-in-the-Middle (AiTM) Phishing:** An attacker operating a reverse-proxy phishing portal can capture both the user password and the 6-digit TOTP code in real time and replay them within the 30-second validity window before the code expires.
- **Shared-Secret Exposure:** TOTP relies on a symmetric shared secret (seed) stored on both the server (`~/.google_authenticator`) and the user authenticator device. If either endpoint or backup is compromised, future codes can be generated offline.
- **No Origin Binding:** A 6-digit code entered manually by a user is not cryptographically bound to the legitimate server domain or SSH host key, meaning the user can be tricked into submitting it to an imposter endpoint.

## 3. Why FIDO2 / WebAuthn Passkeys Are Stronger in Production
In a production healthcare clearinghouse or claims portal, **FIDO2 / WebAuthn passkeys** (or hardware security keys) provide phishing-resistant MFA:
- **Cryptographic Origin Binding:** Authentication uses public-key cryptography bound to the exact relying-party origin/domain; a rogue proxy domain cannot replay the assertion.
- **No Reusable Shared Secret on Server:** The server stores only the public key, eliminating symmetric seed theft risk.
- **Hardware-Backed User Verification:** Private keys remain inside a TPM, Secure Enclave, or FIDO2 authenticator and require local biometric or PIN verification.

## 4. References
- National Institute of Standards and Technology (NIST), *SP 800-63B: Digital Identity Guidelines - Authentication and Lifecycle Management*, Sections 5.1.4 and 5.1.9. Available: https://pages.nist.gov/800-63-3/sp800-63b.html (accessed Dec. 15, 2026).
- Cybersecurity and Infrastructure Security Agency (CISA), *Implementing Phishing-Resistant MFA*, Fact Sheet. Available: https://www.cisa.gov/resources-tools/resources/implementing-phishing-resistant-mfa (accessed Dec. 15, 2026).



# MediClaim Isolated Lab Network Plan

**Date:** 2026-12-13
**Status:** Proposed design; not yet implemented.

## Objectives

Build an isolated healthcare claims-processing security lab with separate remote-access, application, and database/backup zones.

No Bridged networking is permitted for simulation VMs.

## Proposed network allocation

| Zone | VirtualBox Internal Network | Subnet | Gateway |
|---|---|---|---|
| Remote Access / DMZ | MC-DMZ | 10.10.10.0/24 | 10.10.10.1 |
| Application | MC-APP | 10.10.20.0/24 | 10.10.20.1 |
| Database / Backup | MC-DATA | 10.10.30.0/24 | 10.10.30.1 |
| Monitoring (optional) | MC-MON | 10.10.40.0/24 | 10.10.40.1 |

## Proposed VM inventory

| Role | Address | Purpose |
|---|---|---|
| Firewall/router | .1 in each subnet | Routing and filtering |
| Test machine | 10.10.10.10 | Controlled security testing |
| MediClaim Ubuntu endpoint | 10.10.20.10 | Application and endpoint telemetry |
| Database/backup VM | 10.10.30.10 | Synthetic data and protected backups |
| Wazuh manager | 10.10.40.10 | Central monitoring |

These addresses are proposals, not configured assignments.

## Initial traffic policy

Default deny between zones.

- DMZ to application: allow only required application services.
- DMZ to database: deny direct access.
- Application to database: allow only required database services.
- Application to backup: allow only required backup services.
- Monitoring to endpoints: allow required agent and logging traffic.
- Unspecified inter-zone traffic: deny and log.

Exact ports must be documented before firewall implementation.

## Current management configuration

MediClaim-Ubuntu currently uses VirtualBox NAT.

SSH forwarding is configured from host 127.0.0.1:2222 to guest TCP 22.

The current VM has no Bridged adapter. This does not mean the proposed three-zone network is implemented.

## Resource constraints

The host has approximately 8 GB physical RAM. The current Ubuntu VM has 4096 MB RAM and 2 vCPUs.

Deploy services in stages. Assess host memory before starting additional VMs. Avoid running all resource-intensive VMs simultaneously.

## Implementation sequence

1. Snapshot existing VMs.
2. Deploy firewall/router.
3. Create VirtualBox Internal Networks.
4. Assign static addresses.
5. Verify gateway and routing.
6. Implement default-deny firewall rules.
7. Test legitimate application traffic.
8. Test blocked cross-zone traffic.
9. Capture baseline and post-segmentation Nmap results.
10. Preserve configurations, logs, and screenshots.

## Safety

Use synthetic data only, authorized lab machines, and isolated VirtualBox networks. Never use Bridged networking for attacker/test VMs.

## Status

This document describes the proposed architecture. Network segmentation and firewall enforcement remain unimplemented.


## Part D - Recovery and Incident Response


# Part D2 - Incident Response Plan (NIST SP 800-61 Aligned)

## 1. Roles, Contacts, Severity and Escalation
- Incident Commander (IC), Security/Detection Lead, Systems/Recovery Lead, Comms/Legal Liaison.
- Severity S1 (Critical: ransomware/data exfiltration/core outage) to S4 (Low: isolated low-impact event); escalate immediately on confirmed encryption, unauthorized access, or data theft.

## 2. Detection Triggers (Ransomware and Data Theft)
- Ransomware triggers: bulk file modification/renaming, suspicious encryption/deletion bursts, checksum failures, or ransom notes.
- Data-theft triggers: anomalous large outbound transfers, unusual archive/staging activity, or unauthorized access to sensitive claim stores.

## 3. Containment, Evidence Preservation, Eradication and Recovery
- Containment: disable compromised accounts/sessions, isolate affected hosts/segments, and block malicious indicators.
- Evidence preservation: snapshot affected VMs/disks where safe, preserve immutable raw logs and checksums, and keep sanitized copies separate.
- Eradication and recovery: remove persistence/malicious artifacts, patch entry vectors, restore from verified restic snapshots, and verify SHA-256 checksums.

## 4. Communications and Ransom-Payment Position
- Communications: notify internal leadership/responders promptly and coordinate external/regulatory/partner notices per legal guidance and verified facts.
- Ransom policy: paying does not guarantee decryption or data deletion, funds threat actors, and carries legal/compliance risk; verified backups and containment support a default non-payment stance unless extraordinary executive/legal circumstances dictate otherwise.

## 5. 10-Step Tabletop Timeline and Decisions
- Step 1 (T+00m): Suspicious login/audit alert -> Decision: Open incident ticket and assign IC.
- Step 2 (T+15m): High-volume file changes detected -> Decision: Classify as S1 ransomware/impact event.
- Step 3 (T+30m): Suspected active session/pivot -> Decision: Isolate affected host/zone and revoke active credentials.
- Step 4 (T+45m): Outbound transfer anomaly seen -> Decision: Block suspicious egress and open data-theft investigation.
- Step 5 (T+60m): Forensics & baseline check -> Decision: Capture volatile/log evidence and verify backup integrity.
- Step 6 (T+90m): Root cause & scope narrowed -> Decision: Define eradication checklist and snapshot pre-recovery state.
- Step 7 (T+2h): Ransom demand/note surfaced -> Decision: Maintain default non-payment posture and escalate to leadership/legal.
- Step 8 (T+3h): Eradication complete -> Decision: Approve clean rebuild/hardening gate before restoring data.
- Step 9 (T+4h): Restic restore executed -> Decision: Run SHA-256 verification and validate service health before reconnecting.
- Step 10 (T+24h): Post-incident review -> Decision: Log RPO/RTO metrics, update detection/hardening rules, and close lessons learned.



## Part E - Risk, Law, and Reflection


# Part E - Risk, Law, and Reflection

## 1. Risk Register (1-5 Likelihood x Impact)

- R-01 Remote access compromise: Inherent 4x5=20, Residual 2x5=10 (Top #1)
- R-02 Ransomware / claims encryption: Inherent 4x5=20, Residual 2x4=8 (Top #2)
- R-03 Health/claims data exfiltration: Inherent 3x5=15, Residual 2x4=8 (Top #3)
- R-04 Lateral movement across zones: Inherent 3x4=12, Residual 2x3=6 (Top #4)
- R-05 Delayed endpoint detection: Inherent 4x3=12, Residual 2x3=6 (Top #5)
- R-06 Backup deletion/tampering: Inherent 3x4=12, Residual 1x4=4
- R-07 Admin lockout during hardening: Inherent 3x3=9, Residual 1x2=2
- R-08 Secret or raw-log exposure: Inherent 2x4=8, Residual 1x2=2

## 2. Legal and Ethical Note

- HIPAA (45 CFR Part 164 Subpart D): Breach notification of unsecured PHI without unreasonable delay and within 60 calendar days of discovery (individual, media/HHS for 500+, annual HHS for <500; business associates within 60 days). Official sources accessed 2026-12-15.
- EU GDPR (Articles 33 and 34): Supervisory authority notification within 72 hours of awareness where risk exists, and high-risk data-subject notification without undue delay. Official source accessed 2026-12-15.
- Health-data protection principles: Data minimization, encryption and integrity controls, purpose limitation, and auditability using synthetic lab data only.

## 3. Prototype Limitations

Single-VM Ubuntu 24.04 lab (mediserver, 4096 MB RAM on ~7.79 GB host) with local restic repo; lacks enterprise scale, 24x7 monitoring, and vendor support.

## Official Source Links (Accessed 2026-12-15)
- HIPAA Breach Notification Rule: https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html
- EU GDPR (Reg. 2016/679): https://eur-lex.europa.eu/eli/reg/2016/679/oj
- NIST SP 800-61 Rev. 2: https://csrc.nist.gov/pubs/sp/800/61/r2/final



## Verified Lab Telemetry Summary

- **Host and Prototype Spec:** Single-VM Ubuntu 24.04.5 LTS prototype (mediserver; 4096 MB RAM, 2 vCPUs, 60 GB disk) on an ~7.79 GB RAM host.
- **Part B (auditd Telemetry):** Five rule keys (identity, ssh-config, privilege-config, sudo-execution, security-tools) with captured logs in evidence/detection-tests/ (sudo-test-recent.txt, sshd-read-recent.txt, multi-tactic-recent.txt, recent-interpreted.txt, sudo-l-window.txt).
- **Part D (Backup, Restore, and Impact Simulation):** restic snapshot f122eb59 (550 files, 243.676 KiB added, 115.547 KiB stored, 0:57 duration) with SHA-256 restore verification, plus a reversible 100-file synthetic encryption simulation (2026-12-15T13:31:56.673044+00:00 to 2026-12-15T13:31:56.688257+00:00, ~15.2 ms elapsed).

## Conclusion and References

### Conclusion
The MediClaim prototype demonstrates how healthcare claims environments can mitigate core failure modes seen in the Change Healthcare breach through layered host auditing, phishing-aware authentication design, segmented network architecture, encrypted backup recovery, and structured incident response. Empirical testing on the Ubuntu Server 24.04.5 LTS prototype (mediserver) verified active auditd telemetry across five rule groups (identity, ssh-config, privilege-config, sudo-execution, and security-tools), repeatable encrypted restic backup and SHA-256-verified restoration across 550 synthetic claim files (snapshot f122eb59, 115.547 KiB stored in 57 seconds), and rapid ransomware impact modeling across 100 synthetic files in 15.2 ms. Remaining multi-VM controls (external SIEM correlation, hardware FIDO2/WebAuthn passkeys, live 3-zone nftables enforcement, and append-only remote backup storage) are documented as clear production requirements.

### References

## Evidence Appendix
- U.S. Department of Health and Human Services (HHS), HIPAA Breach Notification Rule (45 CFR 164.400-414). Available: https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html (accessed Dec. 15, 2026).
- European Union, Regulation (EU) 2016/679 (General Data Protection Regulation), Articles 9, 33, and 34. Available: https://eur-lex.europa.eu/eli/reg/2016/679/oj (accessed Dec. 15, 2026).
- National Institute of Standards and Technology (NIST), SP 800-61 Rev. 2: Computer Security Incident Handling Guide. Available: https://csrc.nist.gov/pubs/sp/800/61/r2/final (accessed Dec. 15, 2026).
- National Institute of Standards and Technology (NIST), SP 800-63B: Digital Identity Guidelines - Authentication and Lifecycle Management. Available: https://pages.nist.gov/800-63-3/sp800-63b.html (accessed Dec. 15, 2026).
- Cybersecurity and Infrastructure Security Agency (CISA), Implementing Phishing-Resistant MFA. Available: https://www.cisa.gov/resources-tools/resources/implementing-phishing-resistant-mfa (accessed Dec. 15, 2026).
- MITRE Corporation, MITRE ATT&CK Enterprise Matrix. Available: https://attack.mitre.org/ (accessed Dec. 15, 2026).
- restic Project, restic Backup Documentation. Available: https://restic.readthedocs.io/en/stable/ (accessed Dec. 15, 2026).

## Evidence Appendix


# MediClaim Lab Safety and Evidence Handling

**Date:** 2026-12-13
**Status:** Project procedure.

## 1. Purpose

Define safe testing boundaries and evidence-handling requirements for the MediClaim academic security simulation.

## 2. Synthetic data policy

Use fictional healthcare data exclusively.

Permitted:
- Fictional patient names and identifiers.
- Artificial insurance and claims numbers.
- Synthetic medical claim records.
- Generated database entries and documents.
- Artificial files for backup and recovery tests.

Prohibited:
- Real patient records or protected health information.
- Real insurance claims or payment records.
- Real passwords, private keys, API keys, tokens, or TOTP seeds.
- Confidential employer, university, or third-party data.

Synthetic identities must not be derived from identifiable real people.

## 3. Network and testing boundaries

- Use VirtualBox Internal Networks for isolated simulation traffic.
- NAT may be used for controlled administration.
- Never use Bridged networking for simulation machines.
- Do not scan public IP addresses or unauthorized networks.
- Do not execute real ransomware or destructive malware.
- Use approved Atomic Red Team tests only after reviewing prerequisites, effects, and cleanup.
- Limit encryption simulations to a dedicated synthetic test directory.
- Take VM snapshots before risky configuration changes and experiments.

## 4. Evidence collection

Permitted evidence includes:
- auditd logs.
- Wazuh alerts.
- Sanitized screenshots.
- Firewall configurations.
- Authorized lab Nmap outputs.
- Backup and restore logs.
- Checksums and dataset manifests.
- VM and software version records.

Record for every experiment:
- Experiment identifier.
- Date and time.
- VM name and operating system.
- Tool and version.
- Exact command or test identifier.
- Expected and actual result.
- Raw evidence path.
- Screenshot path.
- Cleanup and rollback result.

## 5. Evidence sanitization

Before submission:

1. Inspect logs and screenshots for unnecessary identifying information.
2. Remove passwords, private keys, tokens, and TOTP seeds.
3. Remove real personal information if accidentally captured.
4. Replace unnecessary identifiers with consistent fictional labels.
5. Preserve timestamps, event IDs, rule IDs, and relevant technical fields.
6. Never alter evidence in a way that changes the meaning of a result.
7. Keep raw evidence distinct from sanitized submission copies.
8. Inspect the final evidence ZIP before submission.

Never commit secrets to Git or include them in reports or slides.

## 6. Project evidence directories

| Directory | Purpose |
|---|---|
| evidence/auditd/ | Existing auditd evidence |
| evidence/raw/ | Original experiment logs |
| evidence/sanitized/ | Reviewed submission evidence |
| evidence/screenshots/ | Verified screenshots |
| diagrams/ | Network and data-flow diagrams |
| report/ | Written deliverables |
| references/ | Research citations |

## 7. Stop conditions

Stop testing immediately if:
- Traffic leaves the isolated lab.
- An unintended system is affected.
- Real credentials or personal records are discovered.
- A VM becomes unstable or inaccessible.
- A test behaves differently from its documented expected effect.

Record the incident, isolate the affected VM, and restore a known-good snapshot where necessary.

## 8. Academic and ethical requirements

This is an authorized academic simulation using a fictional healthcare organization.

Cite reused scripts, tools, rules, configurations, and reference material.

Do not represent the prototype as a production-ready healthcare security deployment.

## 9. Existing evidence limitations

Six auditd evidence files currently exist under evidence/auditd/.

They demonstrate endpoint audit configuration and sudo execution telemetry. They do not demonstrate Wazuh detection, Atomic Red Team coverage, MFA enforcement, network segmentation, or backup recovery.




