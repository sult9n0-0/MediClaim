# Presentation, Demo, and Contribution Statement

## 1. Presentation Plan (10 Min + 5 Min Q&A)
- **00:00-02:00 (Context & Scope):** Change Healthcare incident failure modes and MediClaim single-VM prototype (Ubuntu 24.04.5 LTS mediserver, 4096 MB RAM, 2 vCPUs, 60 GB disk).
- **02:00-05:00 (Threat Model & Detection):** MITRE ATT&CK layer/DFD and 5 auditd rule groups (identity, ssh-config, privilege-config, sudo-execution, security-tools) with captured logs.
- **05:00-08:00 (Hardening & Recovery):** PAM TOTP vs. FIDO2/WebAuthn passkeys, network segmentation design, restic snapshot f122eb59 (550 files, 550/550 SHA-256 restore check), ~15.2 ms synthetic encryption test, and NIST SP 800-61 10-step tabletop.
- **08:00-10:00 (Risk, Law & Limitations):** 1-5 risk register, HIPAA/GDPR/NIST references (accessed 2026-12-15), and single-VM prototype limitations.
- **10:00-15:00 (Q&A):** Structured responses on detection gaps, MFA trade-offs, backup isolation, and production scaling.

## 2. 3-Minute Demo Walkthrough (Rehearsed & Verified Paths)
1. **00:00-01:00 - Master Report & Diagrams:** Open report/mediclaim-master-report-draft.md (503 lines / 4,101 words), diagrams/mediclaim-dfd.png, and evidence/attack-navigator-layer.png.
2. **01:00-02:00 - Detection & Recovery Logs:** Inspect evidence/auditd/ (50-mediclaim.rules, sudo-test-raw.log, sudo-test-interpreted.txt), evidence/detection-tests/, and evidence/recovery/ (restic-backup-1.log, restic-impact-restore.log, synthetic-encryption-sim.log).
3. **02:00-03:00 - Hygiene & Evidence Bundle:** Confirm zero leaked keys/seeds/PHI and show MediClaim-Evidence-Bundle.zip (412,985 bytes, 33 verified files).

## 3. One-Page Contribution Statement
| Member / Role | Assigned Tasks | Effort % | Signature & Date |
| :--- | :--- | :---: | :--- |
| Sulthan (Solo Lead / Lab, Detections, Recovery & Report Assembly) | Single-VM setup (mediserver), auditd/nftables/restic/MFA testing, ATT&CK/DFD/IR/risk/report & bundle assembly | 100% | Signed: Sulthan (2026-12-15) |

## 4. Rehearsal & Evidence Path Verification
- Verified paths on disk (2026-12-15): report/mediclaim-master-report-draft.md (30,505 B), report/presentation-demo-and-contribution.md (2,242 B), rules/part-b3-detection-rule-specs.md (3,631 B), diagrams/mediclaim-dfd.png (87,085 B), evidence/attack-navigator-layer.png (296,277 B), and MediClaim-Evidence-Bundle.zip (412,985 B).

