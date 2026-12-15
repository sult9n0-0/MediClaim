# Presentation, Demo, and Contribution Draft

## 1. Presentation Plan (10 Min + 5 Min Q&A)
- Minutes 0-2: Problem context (Change Healthcare impact) and MediClaim prototype scope (Ubuntu 24.04.5 LTS mediserver).
- Minutes 2-5: Threat model, MITRE ATT&CK layer/DFD, and detection telemetry (5 auditd rule groups + captured logs).
- Minutes 5-8: Hardening (PAM TOTP vs. FIDO2/WebAuthn, network segmentation plan) and recovery/IR (restic snapshot f122eb59, 550 files, ~15.2 ms synthetic encryption test, NIST SP 800-61 tabletop).
- Minutes 8-10: Risk register, HIPAA/GDPR/NIST compliance (accessed 2026-12-15), prototype limitations, and lessons learned.
- Minutes 10-15: Live/guided Q&A.

## 2. 3-Minute Demo Walkthrough
1. Show consolidated report draft (report/mediclaim-master-report-draft.md) and verified evidence folders (evidence/auditd/, evidence/detection-tests/, evidence/recovery/, diagrams/).
2. Highlight auditd rule keys and recovery verification logs (restic-backup-1.log, restic-impact-restore.log, synthetic-encryption-sim.log).
3. Confirm clean secret/hygiene checks and packaged bundle (MediClaim-Evidence-Bundle.zip).

## 3. One-Page Contribution Statement Template
- Member / Role | Key Tasks Completed | Effort % | Signature & Date
- [Name 1] | Threat modeling, ATT&CK/DFD, detection rules/logs | [__%] | ________________
- [Name 2] | Hardening analysis, restic/IR plan, risk/legal/report assembly | [__%] | ________________
