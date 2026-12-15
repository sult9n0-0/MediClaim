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