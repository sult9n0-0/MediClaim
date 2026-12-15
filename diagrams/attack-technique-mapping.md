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