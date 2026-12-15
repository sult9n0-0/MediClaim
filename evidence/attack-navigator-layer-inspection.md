# ATT&CK Navigator Layer Inspection

Generated: 2026-12-13 08:48:32

## Layer metadata

- Name: MediClaim - Change Healthcare Incident Mapping
- Domain: enterprise-attack
- Layer format: 4.5
- ATT&CK version: 18
- Navigator version: 5.2.0
- Technique count: 8

## Technique mappings

### T1078 - Valid Accounts

- Tactic: initial-access
- Colour: #2E8B57
- Enabled: True
- Comment: CONFIRMED: Compromised credentials were used to access the Citrix remote-access portal. See incident narrative and source [1].

### T1133 - External Remote Services

- Tactic: initial-access
- Colour: #2E8B57
- Enabled: True
- Comment: CONFIRMED: Initial access involved the externally accessible Citrix remote-access portal. See incident narrative and source [1].

### T1018 - Remote System Discovery

- Tactic: discovery
- Colour: #F4B942
- Enabled: True
- Comment: INFERRED: Internal system discovery is plausible, but the cited sources do not establish this specific technique.

### T1021 - Remote Services

- Tactic: lateral-movement
- Colour: #F4B942
- Enabled: True
- Comment: INFERRED: Lateral movement was reported, but the specific remote-service mechanism was not identified.

### T1005 - Data from Local System

- Tactic: collection
- Colour: #F4B942
- Enabled: True
- Comment: INFERRED: Local data collection is plausible, but the exact collection method is not established.

### T1041 - Exfiltration Over C2 Channel

- Tactic: exfiltration
- Colour: #F4B942
- Enabled: True
- Comment: INFERRED: Data exfiltration was reported, but the transfer channel is not established.

### T1059 - Command and Scripting Interpreter

- Tactic: execution
- Colour: #F4B942
- Enabled: True
- Comment: INFERRED: Command or scripting execution is plausible, but its use in this incident is not established by the cited sources.

### T1486 - Data Encrypted for Impact

- Tactic: impact
- Colour: #2E8B57
- Enabled: True
- Comment: CONFIRMED: ALPHV/BlackCat ransomware encrypted Change Healthcare systems. See incident narrative and source [1].

## Legend

- Confirmed - supported by public incident evidence: #2E8B57
- Inferred - plausible, not established by incident evidence: #F4B942
- Lab-tested - reproduced and verified in MediClaim lab: #2878B5

## Raw technique IDs

T1078, T1133, T1018, T1021, T1005, T1041, T1059, T1486
