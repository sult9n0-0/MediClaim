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
