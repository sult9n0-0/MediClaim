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
